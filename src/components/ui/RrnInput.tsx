import React, { useRef, useEffect, useState } from 'react';
import { clsx } from 'clsx';

interface RrnInputProps {
    label?: string;
    value: string;
    onChange: (value: string) => void;
    error?: string;
    variant?: 'full' | 'gender-check'; // full: 13 digits (6-7), gender-check: 7 digits (6-1)
}

export default function RrnInput({
    label,
    value,
    onChange,
    error,
    variant = 'full'
}: RrnInputProps) {
    const [front, setFront] = useState('');
    const [back, setBack] = useState('');

    const frontRef = useRef<HTMLInputElement>(null);
    const backRef = useRef<HTMLInputElement>(null);

    // Sync internal state with external value prop if needed (e.g. initial load)
    useEffect(() => {
        if (value) {
            if (value.includes('-')) {
                const [f, b] = value.split('-');
                setFront(f || '');
                setBack(b || '');
            } else if (value.length >= 6) {
                setFront(value.slice(0, 6));
                setBack(value.slice(6));
            } else {
                setFront(value);
                setBack('');
            }
        } else {
            setFront('');
            setBack('');
        }
    }, [value]); // Be careful with dependency loop, ideally handle only initial valid value

    const handleFrontChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value.replace(/[^0-9]/g, '');
        if (val.length > 6) return;

        setFront(val);
        updateParent(val, back);

        if (val.length === 6) {
            backRef.current?.focus();
        }
    };

    const handleBackChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value.replace(/[^0-9]/g, '');
        const maxLength = variant === 'full' ? 7 : 1;

        if (val.length > maxLength) return;

        setBack(val);
        updateParent(front, val);
    };

    const updateParent = (f: string, b: string) => {
        if (f && b) {
            onChange(`${f}-${b}`);
        } else if (f) {
            // Partially filled, maybe store raw or wait? 
            // Current logic: send what we have if useful, but standard RRN format demands hyphen
            // Let's send raw combined for now, or maintain hyphen if that's the convention
            // If we don't send anything until full, validation might not trigger 'required' correctly
            // Let's send raw characters and let schema handle format or send formatted
            onChange(`${f}-${b}`);
        } else {
            onChange('');
        }
    };

    return (
        <div className="flex flex-col gap-1.5 w-full">
            {label && <label className="text-sm font-medium text-gray-700 ml-1">{label}</label>}
            <div className="flex items-center gap-2">
                <input
                    ref={frontRef}
                    value={front}
                    onChange={handleFrontChange}
                    placeholder="800101"
                    className={clsx(
                        "w-full p-4 rounded-xl border border-gray-300 bg-gray-50 text-base text-gray-900 transition-all outline-none text-center tracking-widest",
                        "focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-500",
                        error && "border-red-500 bg-red-50 focus:ring-red-500"
                    )}
                    maxLength={6}
                    type="tel" // numeric keyboard
                />
                <span className="text-gray-400">-</span>
                <div className="relative w-full">
                    <input
                        ref={backRef}
                        value={back}
                        onChange={handleBackChange}
                        placeholder={variant === 'full' ? "1******" : "1"}
                        className={clsx(
                            "w-full p-4 rounded-xl border border-gray-300 bg-gray-50 text-base text-gray-900 transition-all outline-none text-center tracking-widest",
                            "focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-500",
                            error && "border-red-500 bg-red-50 focus:ring-red-500"
                        )}
                        maxLength={variant === 'full' ? 7 : 1}
                        type={variant === 'full' ? "password" : "tel"} // Mask back part if full RRN
                    />
                </div>
            </div>
            {error && <span className="text-xs text-red-500 ml-1">{error}</span>}
        </div>
    );
}
