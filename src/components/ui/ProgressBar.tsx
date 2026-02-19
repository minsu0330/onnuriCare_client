import React from 'react';

interface ProgressBarProps {
    currentStep: number;
    totalSteps: number;
}

export default function ProgressBar({ currentStep, totalSteps }: ProgressBarProps) {
    const width = Math.min(100, Math.max(0, (currentStep / totalSteps) * 100));

    return (
        <div className="w-full h-1 bg-gray-200 sticky top-0 z-10">
            <div
                className="h-full bg-blue-500 transition-all duration-300 ease-in-out"
                style={{ width: `${width}%` }}
            />
        </div>
    );
}
