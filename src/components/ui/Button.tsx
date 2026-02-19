import React from 'react';
import { clsx } from 'clsx';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'subtle';
    size?: 'full' | 'fit';
    isLoading?: boolean;
}

export default function Button({
    children,
    variant = 'primary',
    size = 'full',
    className,
    isLoading,
    ...props
}: ButtonProps) {
    const baseStyles = "inline-flex items-center justify-center rounded-xl font-semibold text-base transition-all duration-200 px-5 py-3.5 disabled:opacity-40 disabled:cursor-not-allowed active:scale-96 active:disabled:scale-100";

    const variants = {
        primary: "bg-blue-500 text-white hover:bg-blue-600", // Using blue-500 which is close to Toss Blue, or could use bg-primary if connected
        secondary: "bg-gray-100 text-gray-700 hover:bg-gray-200",
        subtle: "bg-transparent text-gray-600 hover:bg-black/5",
    };

    const sizes = {
        full: "w-full",
        fit: "w-auto min-w-[80px]",
    };

    return (
        <button
            className={clsx(
                baseStyles,
                variants[variant],
                sizes[size],
                className
            )}
            disabled={isLoading || props.disabled}
            {...props}
        >
            {isLoading ? '로딩 중...' : children}
        </button>
    );
}
