import React, { forwardRef } from 'react';
import { clsx } from 'clsx';
import Input from './Input';

interface DatePickerProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    subLabel?: string;
    error?: string;
}

const DatePicker = forwardRef<HTMLInputElement, DatePickerProps>(({ label, subLabel, error, ...props }, ref) => {
    return (
        <div className="datepicker-container w-full">
            <Input
                {...props}
                ref={ref}
                label={label}
                subLabel={subLabel}
                error={error}
                type="date"
                /* 웹에서 깨지지 않도록 불필요한 패딩은 모두 제거하고, 
                   오직 브라우저 기본 UI만 투명하게 죽입니다.
                */
                className="w-full text-left appearance-none"
            >
                {/* 커스텀 화살표 - 이제 Input 내부의 relative 컨테이너를 기준으로 정렬됨 */}
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 transition-all">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </div>
            </Input>

            <style jsx global>{`
                input[type="date"] {
                    /* 1. 브라우저 기본 스타일 엔진을 완전히 끕니다 */
                    -webkit-appearance: none !important;
                    -moz-appearance: none !important;
                    appearance: none !important;

                    /* 2. 패딩을 넣어도 너비가 100%를 넘지 않도록 강제합니다 */
                    width: 100% !important;
                    max-width: 100% !important;
                    box-sizing: border-box !important;

                    /* 3. 모바일에서 추가되는 내부 여백과 높이 정렬 초기화 */
                    margin: 0 !important;
                    display: block !important;
                }

                /* iOS 전용: 인풋 안의 텍스트가 담기는 영역을 리셋 */
                input[type="date"]::-webkit-date-and-time-value {
                    /* 여기서 패딩이나 마진이 추가되면 모바일만 튀어나옵니다. 
                    이 영역의 스타일을 0으로 밀어버려야 합니다. */
                    margin: 0 !important;
                    padding: 0 !important;
                    text-align: left !important;
                    line-height: 1.5em !important;
                    /* 높이를 지정해야 한다면 여기서 조절하세요 */
                    min-height: 1.2em; 
                }

                /* 웹/모바일 공통: 기본 아이콘이 공간을 차지하지 않게 처리 */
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

DatePicker.displayName = 'DatePicker';
export default DatePicker;