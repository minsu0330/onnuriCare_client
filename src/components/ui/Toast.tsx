import React from 'react';

interface ToastProps {
    message: string;
    isVisible: boolean;
    onClose?: () => void;
}

export default function Toast({ message, isVisible }: ToastProps) {
    if (!isVisible) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
            <div className="absolute inset-0 bg-black/40 animate-fadeIn" />
            <div className="relative bg-white rounded-2xl p-8 flex flex-col items-center gap-4 shadow-2xl animate-slideUp transform transition-all min-w-[280px]">
                <div className="w-16 h-16 rounded-full bg-blue-500 flex items-center justify-center mb-2 animate-bounce">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900">{message}</h3>
                <p className="text-gray-500 text-sm">잠시 후 홈으로 이동합니다...</p>
            </div>
        </div>
    );
}
