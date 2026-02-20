import React, { forwardRef } from 'react';
import { clsx } from 'clsx';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    filterType?: 'noNumbers' | 'onlyNumbers';
}

const Input = forwardRef<HTMLInputElement, InputProps>(({ label, error, className, filterType, onChange, ...props }, ref) => {
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (filterType === 'noNumbers') {
            e.target.value = e.target.value.replace(/[0-9]/g, '');
        } else if (filterType === 'onlyNumbers') {
            e.target.value = e.target.value.replace(/[^0-9]/g, '');
        }
        if (onChange) onChange(e);
    };

    return (
        <div className={clsx("relative w-full max-w-full flex flex-col gap-1.5 min-w-0", className)}>
            {label && <label className="text-sm font-medium text-gray-700 ml-1">{label}</label>}
            <input
                ref={ref}
                className={clsx(
                    "w-full max-w-full min-w-0 box-border p-4 rounded-xl border border-gray-300 bg-gray-50 text-base text-gray-900 transition-all outline-none",
                    "focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-500",
                    "disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed",
                    error && "border-red-500 bg-red-50 focus:ring-red-500 shadow-sm"
                )}
                onChange={handleChange}
                {...props}
            />
            {error && <span className="text-xs text-red-500 ml-1 mt-0.5">{error}</span>}
        </div>
    );
});

Input.displayName = 'Input';
export default Input;
