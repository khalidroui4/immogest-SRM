import React from 'react';

export default function SrmLogo({ className = 'h-10 w-auto', collapsed = false, light = false }) {
    return (
        <div className={`inline-flex items-center justify-center select-none w-full ${light ? 'bg-white rounded-lg px-3 py-1.5' : ''}`}>
            <img
                src="/logo.png"
                alt="SRM Souss-Massa"
                className={`${collapsed ? 'h-9 w-9' : className} object-contain`}
            />
        </div>
    );
}
