// src/components/Card.tsx
import React from "react";

interface CardProps {
    title: string;
    value: string | number;
    icon?: React.ReactNode;
    className?: string;
}

const Card: React.FC<CardProps> = ({ title, value, icon, className }) => (
    <div
        className={`bg-white shadow rounded-xl p-6 flex items-center justify-between ${className}`}
    >
        <div>
            <h3 className="text-gray-500 font-medium">{title}</h3>
            <p className="text-2xl font-bold mt-2">{value}</p>
        </div>
        {icon && <div className="text-blue-600">{icon}</div>}
    </div>
);

export default Card;
