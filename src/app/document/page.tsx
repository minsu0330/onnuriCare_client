'use client';

import React, { useState } from 'react';
import Tabs from '@/components/ui/Tabs';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import RrnInput from '@/components/ui/RrnInput'; // New import
import Link from 'next/link'; // For Back Button
import { clsx } from 'clsx';

type SearchMode = 'caregiver' | 'patient';

export default function DocumentPage() {
    const [mode, setMode] = useState<SearchMode>('caregiver');
    const [searchResult, setSearchResult] = useState<any>(null); // Mock result
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    // Form State
    const [name, setName] = useState('');
    const [rrn, setRrn] = useState(''); // Stores combined RRN (e.g., "800101-1234567" or "800101-1")
    const [phone, setPhone] = useState('');

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        // Mock Search Simulation
        setTimeout(() => {
            setIsLoading(false);
            // Simulate success
            setSearchResult({
                name: name,
                info: mode === 'caregiver' ? '간병인' : '환자',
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
        alert('입퇴원 확인증이 등록되었습니다!');
        // Reset
        setSearchResult(null);
        setSelectedFile(null);
        setPreviewUrl(null);
        setName('');
        setRrn('');
        setPhone('');
    };

    const handleModeChange = (id: string) => {
        setMode(id as SearchMode);
        setSearchResult(null);
        setName('');
        setRrn('');
        setPhone('');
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

            <div className="flex flex-col pt-[60px] py-5 pb-32 gap-6 flex-1">
                <Tabs
                    items={[
                        { id: 'caregiver', label: '간병인 기준' },
                        { id: 'patient', label: '환자 기준' }
                    ]}
                    activeId={mode}
                    onChange={handleModeChange}
                />

                {!searchResult ? (
                    <form onSubmit={handleSearch} className="flex flex-col gap-4 flex-1">
                        <div className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg mb-2">
                            {mode === 'caregiver'
                                ? '간병인의 이름과 주민등록번호를 입력해주세요.'
                                : '환자의 이름과 주민번호 앞자리(성별 확인)를 입력해주세요.'}
                        </div>

                        <Input
                            label="이름"
                            placeholder="이름 입력"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />

                        {mode === 'caregiver' ? (
                            <RrnInput
                                label="주민등록번호 (13자리)"
                                value={rrn}
                                onChange={setRrn}
                                variant="full"
                            />
                        ) : (
                            <>
                                <RrnInput
                                    label="주민등록번호 (생년월일-성별코드)"
                                    value={rrn}
                                    onChange={setRrn}
                                    variant="gender-check" // Front 6 + Back 1
                                />
                                <Input
                                    label="연락처"
                                    placeholder="'-' 없이 숫자만 입력"
                                    type="tel"
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    required
                                />
                            </>
                        )}

                        <div className="mt-auto">
                            <Button type="button" disabled>조회하기 (Mock)</Button>
                            <Button type="submit" isLoading={isLoading} className="mt-2.5" disabled={!name || !rrn || (mode === 'patient' && !phone)}>
                                대상자 조회
                            </Button>
                        </div>
                    </form>
                ) : (
                    <div className="flex flex-col gap-6 animate-fadeIn h-full">
                        <div className="bg-blue-50 p-5 rounded-2xl text-center">
                            <p className="text-sm text-blue-700 mb-1">조회된 대상자</p>
                            <p className="text-xl font-bold text-blue-600">{searchResult.name} ({searchResult.info})</p>
                        </div>

                        <div className="flex flex-col gap-3">
                            <label className="block text-center p-4 border border-dashed border-gray-400 rounded-xl text-gray-600 cursor-pointer hover:bg-gray-50 hover:border-blue-500 hover:text-blue-500 transition-all">
                                입퇴원 확인증 업로드
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleFileChange}
                                    className="hidden"
                                />
                            </label>

                            {previewUrl ? (
                                <div className="mt-3 rounded-xl overflow-hidden border border-gray-200">
                                    <img src={previewUrl} alt="Preview" className="w-full h-auto block" />
                                    <p className="p-2 text-xs text-gray-600 bg-gray-50">{selectedFile?.name}</p>
                                </div>
                            ) : (
                                <div className="h-[150px] bg-gray-50 rounded-xl flex items-center justify-center text-gray-400 text-sm">
                                    이미지를 선택해주세요
                                </div>
                            )}
                        </div>

                        <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] px-6 py-5 bg-white border-t border-gray-100 flex gap-3 z-30">
                            <Button variant="secondary" onClick={() => setSearchResult(null)} className="flex-[0_0_30%]">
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
