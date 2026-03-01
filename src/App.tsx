import React from "react";
import Router from "./Router";

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-4 space-y-4">
      <Router />
    </div>
  );
};

export default App;