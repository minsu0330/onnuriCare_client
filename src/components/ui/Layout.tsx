import React from 'react';

interface LayoutProps {
    children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
    return (
        <div className="max-w-[480px] min-h-screen mx-auto bg-white shadow-[0_0_20px_rgba(0,0,0,0.05)] relative overflow-x-hidden">
            <main className="px-5 pb-10">
                {children}
            </main>
        </div>
    );
}
