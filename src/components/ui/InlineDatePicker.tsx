import React, { forwardRef } from 'react';
import Input from './Input';

interface InlineDatePickerProps extends React.InputHTMLAttributes<HTMLInputElement> {
    error?: string;
}

const InlineDatePicker = forwardRef<HTMLInputElement, InlineDatePickerProps>(({ error, ...props }, ref) => {
    return (
        <div className="datepicker-container relative w-full">
            <Input
                {...props}
                ref={ref}
                error={error}
                type="date"
                className="w-full text-left appearance-none"
            />

            {/* Custom Arrow - positioned relative to the input itself, not considering a label */}
            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </div>

            <style jsx global>{`
                input[type="date"] {
                    -webkit-appearance: none !important;
                    -moz-appearance: none !important;
                    appearance: none !important;
                    width: 100% !important;
                    max-width: 100% !important;
                    box-sizing: border-box !important;
                    margin: 0 !important;
                    display: block !important;
                }

                input[type="date"]::-webkit-date-and-time-value {
                    margin: 0 !important;
                    padding: 0 !important;
                    text-align: left !important;
                    line-height: inherit !important;
                    min-height: 1.2em; 
                }

                input[type="date"]::-webkit-calendar-picker-indicator {
                    position: absolute !important;
                    inset: 0 !important;
                    width: 100% !important;
                    height: 100% !important;
                    margin: 0 !important;
                    padding: 0 !important;
                    opacity: 0 !important;
                    cursor: pointer !important;
                }
            `}</style>
        </div>
    );
});

InlineDatePicker.displayName = 'InlineDatePicker';
export default InlineDatePicker;
