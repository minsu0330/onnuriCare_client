'use client';

import React, { useState } from 'react';
import Tabs from '@/components/ui/Tabs';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import RrnInput from '@/components/ui/RrnInput'; // New import
import Link from 'next/link'; // For Back Button
import { clsx } from 'clsx';
import DatePicker from '@/components/ui/DatePicker';
import InlineDatePicker from '@/components/ui/InlineDatePicker';

export default function DocumentPage() {
    const [searchResult, setSearchResult] = useState<any>(null); // Mock result
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    // Form State
    const [name, setName] = useState('');
    const [rrn, setRrn] = useState(''); // Stores combined RRN (e.g., "800101-1")
    const [phone, setPhone] = useState('');

    // Survey State
    const [showSurvey, setShowSurvey] = useState(false);
    const [admissionStartDate, setAdmissionStartDate] = useState<string | null>(null);
    const [admissionEndDate, setAdmissionEndDate] = useState<string | null>(null);
    const [dailyCare, setDailyCare] = useState<string | null>(null);
    const [careHours, setCareHours] = useState<string | null>(null);

    // Care Log State
    const [showCareLog, setShowCareLog] = useState(false);
    const [dailyLogs, setDailyLogs] = useState<{ [key: string]: string }>({});
    const [selectedDateKey, setSelectedDateKey] = useState<string | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Helper to get all dates in admission range
    const getDatesInRange = () => {
        if (!admissionStartDate || !admissionEndDate) return [];
        const start = new Date(admissionStartDate);
        const end = new Date(admissionEndDate);
        const dates = [];
        const curr = new Date(start);

        while (curr <= end) {
            const year = curr.getFullYear();
            const month = (curr.getMonth() + 1).toString().padStart(2, '0');
            const day = curr.getDate().toString().padStart(2, '0');
            dates.push(`${year}-${month}-${day}`);
            curr.setDate(curr.getDate() + 1);
        }
        return dates;
    };

    const handleSearch = (e: React.FormEvent) => {
        setSearchResult(null); // Reset search result
        e.preventDefault();
        setIsLoading(true);

        // Mock Search Simulation
        setTimeout(() => {
            setIsLoading(false);
            // Simulate success
            setSearchResult({
                name: name,
                info: '환자',
                id: '12345'
            });
        }, 1000);
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setSelectedFile(file);
            setPreviewUrl(URL.createObjectURL(file));
        }
    };

    const handleUpload = () => {
        if (!selectedFile) return;
        setShowSurvey(true);
    };

    const handleSurveyComplete = () => {
        if (!dailyCare || !careHours) {
            alert('모든 설문 항목에 답변해주세요.');
            return;
        }

        // Branching logic:
        // If "Daily Care" is "Yes" AND "Care Hours" is consistent, complete registration.
        // Otherwise, move to detailed care log.
        if (dailyCare === '네' && (careHours === '8시간 이상' || careHours === '24시간')) {
            finalizeProcess();
        } else {
            setShowCareLog(true);
            setShowSurvey(false);
        }
    };


    const finalizeProcess = () => {
        alert('입퇴원 확인증 등록 및 간병 일지 확인이 완료되었습니다!');
        // Reset everything
        setSearchResult(null);
        setSelectedFile(null);
        setPreviewUrl(null);
        setName('');
        setRrn('');
        setPhone('');
        setShowSurvey(false);
        setShowCareLog(false);
        setDailyCare(null);
        setCareHours(null);
        setDailyLogs({});
        setAdmissionStartDate(null);
        setAdmissionEndDate(null);
    };

    return (
        <div className="flex flex-col min-h-screen bg-white">
            {/* Header with Back Button */}
            <header className="fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] bg-white z-20 px-6">
                <div className="relative flex items-center justify-center py-4 border-b border-gray-100">
                    <Link href="/" className="absolute left-0 p-2 text-gray-800 hover:bg-gray-100 rounded-full transition-colors">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M15 19L8 12L15 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </Link>
                    <h1 className="text-lg font-bold text-gray-900">입퇴원 서류 등록</h1>
                </div>
            </header>

            <div className="flex flex-col pt-[110px] py-5 pb-32 gap-6 flex-1">
                {/* Stage 1: Search Form */}
                {!searchResult ? (
                    <form onSubmit={handleSearch} className="flex flex-col gap-4 flex-1">
                        <h2 className="text-xl font-bold text-gray-900 mb-2">환자 정보를 입력해주세요</h2>

                        <Input
                            label="이름"
                            placeholder="이름 입력"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />

                        <Input
                            label="생년월일"
                            placeholder="6자리 입력 (예: 800101)"
                            maxLength={6}
                            value={rrn}
                            onChange={(e) => {
                                const val = e.target.value.replace(/[^0-9]/g, '');
                                if (val.length <= 6) setRrn(val);
                            }}
                            required
                        />

                        <Input
                            label="연락처"
                            placeholder="'-' 없이 숫자만 입력"
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            required
                        />

                        <div className="mt-8">
                            <Button type="submit" isLoading={isLoading} disabled={!name || rrn.length !== 6 || !phone}>
                                대상자 조회
                            </Button>
                        </div>
                    </form>
                ) : showSurvey ? (
                    /* Stage 3: Survey */
                    <div className="flex flex-col gap-8 animate-fadeIn h-full">
                        <div className="flex flex-col gap-6">
                            <h2 className="text-xl font-bold text-gray-900 leading-tight">간병 일지 확인</h2>
                            <p className="text-gray-500 text-sm -mt-4 text-balance">하루 8시간 이상의 간병 기록이 확인되어야 보험 혜택을 받으실 수 있습니다. <br />의료 기록과 일치하지 않을 경우 보장이 어려울 수 있으니, 사실대로 꼼꼼히 작성해 주세요.</p>
                        </div>

                        <div className="flex flex-col gap-8">
                            {/* Question 1: Admission Period */}
                            <section className="flex flex-col gap-4">
                                <label className="text-base font-semibold text-gray-900">1. 입원기간을 입력해주세요</label>
                                <div className="flex items-center gap-2">
                                    <div className="flex-1">
                                        <InlineDatePicker
                                            value={admissionStartDate || ''}
                                            onChange={(e) => setAdmissionStartDate(e.target.value)}
                                            placeholder="시작일"
                                        />
                                    </div>
                                    <span className="text-gray-400 font-bold">-</span>
                                    <div className="flex-1">
                                        <InlineDatePicker
                                            value={admissionEndDate || ''}
                                            onChange={(e) => setAdmissionEndDate(e.target.value)}
                                            placeholder="종료일"
                                        />
                                    </div>
                                </div>
                            </section>

                            {/* Question 2 */}
                            <section className="flex flex-col gap-4">
                                <label className="text-base font-semibold text-gray-900">2. 입원기간동안 매일 간병을 하셨나요?</label>
                                <div className="grid grid-cols-2 gap-3">
                                    {['네', '아니요'].map((option) => (
                                        <label
                                            key={option}
                                            className={clsx(
                                                "flex-1 p-3 rounded-xl border text-center cursor-pointer transition-all",
                                                dailyCare === option
                                                    ? "bg-blue-50 border-blue-500 text-blue-600 font-bold"
                                                    : "bg-white border-gray-300 text-gray-600 hover:bg-gray-50"
                                            )}
                                        >
                                            <input
                                                type="radio"
                                                name="dailyCare"
                                                value={option}
                                                className="hidden"
                                                onChange={() => setDailyCare(option)}
                                                checked={dailyCare === option}
                                            />
                                            {option}
                                        </label>
                                    ))}
                                </div>
                            </section>

                            {/* Question 3 */}
                            <section className="flex flex-col gap-4">
                                <label className="text-base font-semibold text-gray-900">3. 하루 몇시간씩 간병하셨나요?</label>
                                <div className="flex flex-col gap-2.5">
                                    {['8시간 이상', '24시간', '날짜마다 다름'].map((option) => (
                                        <label
                                            key={option}
                                            className={clsx(
                                                "flex-1 p-3 rounded-xl border cursor-pointer transition-all",
                                                careHours === option
                                                    ? "bg-blue-50 border-blue-500 text-blue-600 font-bold"
                                                    : "bg-white border-gray-300 text-gray-600 hover:bg-gray-50"
                                            )}
                                        >
                                            <input
                                                type="radio"
                                                name="careHours"
                                                value={option}
                                                className="hidden"
                                                onChange={() => setCareHours(option)}
                                                checked={careHours === option}
                                            />
                                            {option}
                                        </label>
                                    ))}
                                </div>
                            </section>
                        </div>

                        <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] px-6 py-5 bg-white border-t border-gray-100 z-30">
                            <Button
                                onClick={handleSurveyComplete}
                                disabled={!admissionStartDate || !admissionEndDate || !dailyCare || !careHours}
                            >
                                확인
                            </Button>
                        </div>
                    </div>
                ) : showCareLog ? (
                    /* Stage 4: Detailed Care Log (List-style) */
                    <div className="flex flex-col gap-6 animate-fadeIn h-full pb-20">
                        <div className="flex flex-col gap-2">
                            <h2 className="text-xl font-bold text-gray-900">간병일지 상세 작성</h2>
                            {(() => {
                                const dates = getDatesInRange();
                                const completedCount = dates.filter(d => dailyLogs[d]).length;
                                return (
                                    <p className="text-sm font-medium text-blue-600">
                                        간병일지 작성 ({dates.length}일 중 {completedCount}일 완료)
                                    </p>
                                );
                            })()}
                        </div>

                        <div className="flex flex-col">
                            {getDatesInRange().map((dateKey) => {
                                const [year, month, day] = dateKey.split('-');
                                const log = dailyLogs[dateKey];
                                const isCompleted = !!log;

                                return (
                                    <button
                                        key={dateKey}
                                        onClick={() => {
                                            setSelectedDateKey(dateKey);
                                            setIsModalOpen(true);
                                        }}
                                        className={clsx(
                                            "flex items-center justify-between pb-5 pt-5 rounded-2xl border transition-all",
                                            isCompleted
                                                ? "border-blue-200"
                                                : "bg-white border-gray-200 hover:border-gray-300"
                                        )}
                                    >
                                        <div className="flex items-center gap-4">
                                            <span className={clsx(
                                                "text-base font-bold",
                                                isCompleted ? "text-gray-900" : "text-gray-700"
                                            )}>
                                                {parseInt(month)}월 {parseInt(day)}일
                                            </span>
                                        </div>

                                        <div className="flex items-center gap-1">
                                            {isCompleted ? (
                                                <span className="text-sm font-bold text-blue-600">
                                                    {log === '8시간 이상' ? '8시간' : log === '24시간' ? '24시간' : '8시간 미만'}
                                                </span>
                                            ) : (
                                                <span className="text-sm text-gray-400 font-medium">
                                                    + 시간 입력
                                                </span>
                                            )}
                                            <svg className="text-gray-400" width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </div>
                                    </button>
                                );
                            })}
                        </div>

                        <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] px-6 py-5 bg-white border-t border-gray-100 z-30">
                            <Button onClick={finalizeProcess}>
                                완료
                            </Button>
                        </div>

                        {/* Care Duration Modal */}
                        {isModalOpen && (
                            <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm animate-fadeIn">
                                <div className="bg-white w-full max-w-[480px] rounded-t-[32px] sm:rounded-[32px] p-8 shadow-2xl animate-slideUp">
                                    <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mb-8 sm:hidden" />

                                    <div className="mb-8">
                                        <p className="text-sm text-blue-600 font-bold mb-1">상세 기록</p>
                                        <h3 className="text-2xl font-bold text-gray-900">
                                            {(() => {
                                                if (!selectedDateKey) return '';
                                                const [y, m, d] = selectedDateKey.split('-');
                                                return `${parseInt(m)}월 ${parseInt(d)}일`;
                                            })()}
                                        </h3>
                                        <p className="text-gray-500 mt-2">이날 진행한 간병 시간을 선택해주세요.</p>
                                    </div>

                                    <div className="flex flex-col gap-3">
                                        {['8시간 이상', '24시간', '8시간 미만'].map((option) => {
                                            const isSelected = dailyLogs[selectedDateKey!] === option;

                                            return (
                                                <label
                                                    key={option}
                                                    className={clsx(
                                                        "p-4 rounded-2xl border flex items-center justify-between cursor-pointer transition-all",
                                                        isSelected
                                                            ? "bg-blue-50 border-blue-500 ring-1 ring-blue-500"
                                                            : "bg-white border-gray-200 hover:bg-gray-50"
                                                    )}
                                                >
                                                    <div className="flex flex-col">
                                                        <span className={clsx(
                                                            "text-base font-bold",
                                                            isSelected ? "text-blue-600" : "text-gray-900"
                                                        )}>
                                                            {option}
                                                        </span>
                                                        <span className="text-xs text-gray-500 mt-0.5">
                                                            {option === '8시간 이상' ? '최소 8시간 이상 간병' : option === '24시간' ? '전일 밀착 간병' : '8시간 미만 혹은 간병을 진행하지 않음'}
                                                        </span>
                                                    </div>
                                                    <input
                                                        type="radio"
                                                        name="duration"
                                                        className="hidden"
                                                        onChange={() => {
                                                            if (selectedDateKey) {
                                                                setDailyLogs(prev => ({ ...prev, [selectedDateKey]: option }));
                                                                setIsModalOpen(false);
                                                            }
                                                        }}
                                                        checked={isSelected}
                                                    />
                                                    <div className={clsx(
                                                        "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all",
                                                        isSelected ? "border-blue-500 bg-blue-500" : "border-gray-300"
                                                    )}>
                                                        {isSelected && <div className="w-2.5 h-2.5 bg-white rounded-full" />}
                                                    </div>
                                                </label>
                                            );
                                        })}

                                        <button
                                            onClick={() => {
                                                if (selectedDateKey) {
                                                    const newLogs = { ...dailyLogs };
                                                    delete newLogs[selectedDateKey];
                                                    setDailyLogs(newLogs);
                                                    setIsModalOpen(false);
                                                }
                                            }}
                                            className="mt-2 py-3 text-sm text-gray-400 font-medium hover:text-gray-600 transition-colors"
                                        >
                                            기록 삭제하기
                                        </button>
                                    </div>

                                    <div className="mt-8">
                                        <Button variant="secondary" onClick={() => setIsModalOpen(false)} className="bg-gray-100 border-none hover:bg-gray-200 text-gray-700">
                                            닫기
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                ) : (
                    /* Stage 2: Document Upload */
                    <div className="flex flex-col gap-6 animate-fadeIn h-full">
                        <h2 className="text-xl font-bold text-gray-900 mb-2">병원에서 받은 서류를 사진으로 <br />올려주세요</h2>
                        <div className="flex flex-col gap-3">
                            <label className="block text-center p-8 border border-dashed border-gray-300 rounded-2xl text-gray-500 cursor-pointer hover:bg-gray-50 hover:border-blue-500 hover:text-blue-500 transition-all">
                                <div className="flex flex-col items-center gap-2">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M12 16V12M12 12V8M12 12H16M12 12H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
                                    </svg>
                                    <span>입퇴원 확인증 업로드</span>
                                </div>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleFileChange}
                                    className="hidden"
                                />
                            </label>

                            {previewUrl ? (
                                <div className="mt-3 rounded-2xl overflow-hidden border border-gray-200 shadow-sm">
                                    <img src={previewUrl} alt="Preview" className="w-full h-auto block" />
                                    <p className="p-3 text-xs text-gray-500 bg-gray-50 border-t border-gray-100">{selectedFile?.name}</p>
                                </div>
                            ) : (
                                <div className="h-[200px] bg-gray-50 rounded-2xl flex items-center justify-center text-gray-400 text-sm border border-gray-100">
                                    이미지를 선택해주세요
                                </div>
                            )}
                        </div>

                        <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] px-6 py-5 bg-white border-t border-gray-100 flex gap-3 z-30">
                            <Button variant="secondary" onClick={() => setSearchResult(null)} className="flex-[0_0_35%]">
                                재조회
                            </Button>
                            <Button onClick={handleUpload} disabled={!selectedFile}>
                                등록하기
                            </Button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
