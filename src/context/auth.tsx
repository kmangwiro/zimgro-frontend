import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
  ReactNode,
} from "react";
import keycloak from "../keycloak";

interface AuthContextType {
  token: string | null;
  roles: string[];
  authenticated: boolean;
  username: string | null;
  login: () => void;
  logout: () => void;
  loading: boolean;
  hasRole: (role: string) => boolean;
  hasAnyRole: (roles: string[]) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [token, setToken] = useState<string | null>(null);
  const [roles, setRoles] = useState<string[]>([]);
  const [username, setUsername] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const initialized = useRef(false);

  const authenticated = !!token;

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    keycloak
      .init({
        onLoad: "login-required",
        pkceMethod: "S256",
        checkLoginIframe: false,
      })
      .then((auth) => {
        if (auth) {
          setToken(keycloak.token || null);

          const tokenRoles =
            keycloak.tokenParsed?.realm_access?.roles || [];

          setRoles(tokenRoles);

          setUsername(
            keycloak.tokenParsed?.preferred_username || null
          );

          // 🔥 Token Auto Refresh
          keycloak.onTokenExpired = () => {
            keycloak
              .updateToken(30)
              .then((refreshed) => {
                if (refreshed) {
                  setToken(keycloak.token || null);

                  const refreshedRoles =
                    keycloak.tokenParsed?.realm_access?.roles || [];

                  setRoles(refreshedRoles);

                  setUsername(
                    keycloak.tokenParsed?.preferred_username || null
                  );
                } else {
                  keycloak.login();
                }
              })
              .catch(() => {
                keycloak.login();
              });
          };
        }

        setLoading(false);
      })
      .catch((err) => {
        console.error("Keycloak init error:", err);
        setLoading(false);
      });
  }, []);

  const login = () => {
    keycloak.login({ prompt: "login" }); // forces account selection
  };

  const logout = () => {
    keycloak.logout({
      redirectUri: window.location.origin,
    });
    setToken(null);
    setRoles([]);
    setUsername(null);
  };

  // 🔐 Role Helpers
  const hasRole = (role: string) => roles.includes(role);

  const hasAnyRole = (allowedRoles: string[]) =>
    allowedRoles.some((role) => roles.includes(role));

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <AuthContext.Provider
      value={{
        token,
        roles,
        authenticated,
        username,
        login,
        logout,
        loading,
        hasRole,
        hasAnyRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return ctx;
};