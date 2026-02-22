import React, { forwardRef } from 'react';
import { clsx } from 'clsx';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    subLabel?: string;
    error?: string;
    filterType?: 'noNumbers' | 'onlyNumbers';
    children?: React.ReactNode;
}

const Input = forwardRef<HTMLInputElement, InputProps>(({ label, subLabel, error, className, filterType, onChange, children, ...props }, ref) => {
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (filterType === 'noNumbers') {
            e.target.value = e.target.value.replace(/[0-9]/g, '');
        } else if (filterType === 'onlyNumbers') {
            e.target.value = e.target.value.replace(/[^0-9]/g, '');
        }
        if (onChange) onChange(e);
    };

    return (
        <div className={clsx("w-full max-w-full flex flex-col gap-1.5 min-w-0", className)}>
            {label && (
                <div className="flex flex-col gap-0.5 ml-1">
                    <label className="text-base font-semibold text-gray-900">{label}</label>
                    {subLabel && <span className="text-sm font-normal text-gray-500">{subLabel}</span>}
                </div>
            )}
            <div className="relative w-full">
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
                {children}
            </div>
            {error && <span className="text-xs text-red-500 ml-1 mt-0.5">{error}</span>}
        </div>
    );
});

Input.displayName = 'Input';
export default Input;
