import React from "react";
import Router from "./Router";
import Navbar from "./components/Navbar";

const App: React.FC = () => {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <Navbar />
            <main className="flex-1 p-4">
                <Router />
            </main>
        </div>
    );
};

export default App;