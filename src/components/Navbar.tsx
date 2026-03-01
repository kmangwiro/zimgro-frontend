// src/components/Navbar.tsx
import React from "react";

const Navbar: React.FC = () => (
    <header className="h-16 bg-white shadow flex items-center justify-between px-6">
        <h1 className="text-xl font-semibold text-gray-800">Dashboard</h1>
        <div className="flex items-center gap-4">
            <div className="text-gray-700 font-medium">Student Name</div>
            <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center">
                <span className="text-gray-600 font-bold">S</span>
            </div>
        </div>
    </header>

);

export default Navbar;
