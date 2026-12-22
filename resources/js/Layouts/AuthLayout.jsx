import React from 'react';

export default function AuthLayout({ children }) {
    return (
        <div className="min-h-screen flex flex-col justify-center items-center bg-[#F5F7FA] px-4 py-10 text-slate-800">
            <div className="w-full max-w-md">
                <div className="text-center mb-6">
                    <img
                        src="/logo.png"
                        alt="SRM Souss-Massa"
                        className="h-24 w-auto mx-auto mb-3 object-contain"
                    />
                    <h1 className="text-xl font-bold text-[#11508F]">Gestion des immobilisations</h1>
                    <p className="mt-1 text-sm text-slate-600">SRM Souss-Massa</p>
                </div>

                <div className="bg-white rounded-lg border border-slate-200 p-6 sm:p-8 shadow-xs">
                    {children}
                </div>
            </div>
        </div>
    );
}
