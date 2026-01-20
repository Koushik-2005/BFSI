
import React from 'react';

export const Button = ({ children, onClick, variant = 'primary', className = '', disabled = false, icon: Icon = null, type = "button" }: any) => {
    const baseStyle = "flex items-center justify-center px-6 py-2.5 rounded font-bold transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed tracking-wide";
    const variants: any = {
        primary: "bg-brand-600 hover:bg-red-700 text-white shadow-md hover:shadow-lg transform hover:scale-105",
        secondary: "bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-gray-300 dark:hover:bg-gray-600",
        danger: "bg-red-900 hover:bg-red-800 text-white border border-red-700",
        ghost: "bg-transparent hover:bg-gray-100 dark:hover:bg-white/10 text-brand-600 dark:text-brand-500"
    };
    return (
        <button type={type} onClick={onClick} className={`${baseStyle} ${variants[variant]} ${className}`} disabled={disabled}>
            {Icon && <Icon className="w-5 h-5 mr-2" />}
            {children}
        </button>
    );
};

export const Card = ({ children, className = "", hover = true }: any) => (
    <div className={`
        relative
        bg-white dark:bg-netflix-card
        rounded-lg
        border border-gray-100 dark:border-transparent
        shadow-sm
        p-6
        transition-all duration-500 ease-out
        ${hover ? 'hover:z-10 hover:scale-[1.03] hover:shadow-xl' : ''}
        dark:shadow-[0_4px_20px_-4px_rgba(0,0,0,0.5)]
        dark:hover:shadow-[0_0_30px_rgba(229,9,20,0.6)]
        dark:hover:border-brand-600/30 dark:border-2
        ${className}
    `}>
        {children}
    </div>
);

export const StatusBadge = ({ status }: { status: string }) => {
    const isFraud = status.toLowerCase() === 'fraud';
    return (
        <span className={`px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wider shadow-sm ${
            isFraud 
            ? 'bg-red-600 text-white shadow-red-500/50' 
            : 'bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
        }`}>
            {status}
        </span>
    );
};

export const InputField = ({ label, type = "text", placeholder, value, onChange }: any) => (
    <div className="mb-4 group">
        <label className="block text-sm font-bold text-gray-600 dark:text-gray-400 mb-2 uppercase tracking-wider">{label}</label>
        <input 
            type={type} 
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            className="w-full px-4 py-3 bg-gray-50 dark:bg-[#333] border-0 border-b-2 border-gray-200 dark:border-gray-600 focus:border-brand-600 dark:focus:border-brand-600 focus:ring-0 rounded-t text-gray-900 dark:text-white transition-all placeholder-gray-400 dark:placeholder-gray-500"
        />
    </div>
);
