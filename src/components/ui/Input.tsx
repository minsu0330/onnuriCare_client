import React, { forwardRef } from 'react';
import { clsx } from 'clsx';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(({ label, error, className, ...props }, ref) => {
    return (
        <div className={clsx("flex flex-col gap-1.5 w-full", className)}>
            {label && <label className="text-sm font-medium text-gray-700 ml-1">{label}</label>}
            <input
                ref={ref}
                className={clsx(
                    "w-full p-4 rounded-xl border border-gray-300 bg-gray-50 text-base text-gray-900 transition-all outline-none",
                    "focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-500",
                    "disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed",
                    error && "border-red-500 bg-red-50 focus:ring-red-500"
                )}
                {...props}
            />
            {error && <span className="text-xs text-red-500 ml-1">{error}</span>}
        </div>
    );
});

Input.displayName = 'Input';
export default Input;
