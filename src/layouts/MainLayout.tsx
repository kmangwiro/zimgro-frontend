import { ReactNode } from "react";
import Sidebar from "../components/Sidebar";

export default function MainLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1 p-8 overflow-y-auto">
        {children}
      </div>
    </div>
  );
}