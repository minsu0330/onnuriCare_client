import React from 'react';
import { useFormContext, Controller } from 'react-hook-form';
import Input from '../../../components/ui/Input';
import RrnInput from '../../../components/ui/RrnInput';
import DatePicker from '../../../components/ui/DatePicker';
import type { RegisterFormData } from '../../../lib/schema';
import { banks } from '../../../lib/schema';
import { clsx } from 'clsx';

export default function Step2Caregiver() {
    const { register, control, formState: { errors }, watch } = useFormContext<RegisterFormData>();

    return (
        <div className="flex flex-col gap-6 animate-fadeIn">
            <h2 className="text-xl font-bold text-gray-900 mb-2">간병인 정보를 입력해주세요</h2>

            <section className="flex flex-col gap-5">
                <DatePicker
                    label="간병 신청일"
                    subLabel="간병이 시작되는 날짜를 선택해주세요."
                    min={new Date().toISOString().split('T')[0]}
                    {...register('startDate')}
                    error={errors.startDate?.message}
                />

                <div className="h-px bg-gray-200 my-2" />

                <Input
                    label="이름"
                    placeholder="김간병"
                    filterType="noNumbers"
                    {...register('caregiverName')}
                    error={errors.caregiverName?.message}
                />

                <div className="flex flex-col gap-1.5 w-full">
                    <div className="flex flex-col gap-0.5 ml-1">
                        <label className="text-base font-semibold text-gray-900">성별</label>
                    </div>
                    <div className="flex gap-2">
                        <label className={clsx(
                            "flex-1 p-3 rounded-xl border text-center cursor-pointer transition-all",
                            watch('caregiverGender') === 'male'
                                ? "bg-blue-50 border-blue-500 text-blue-600 font-bold"
                                : "bg-white border-gray-300 text-gray-600 hover:bg-gray-50"
                        )}>
                            <input
                                type="radio"
                                value="male"
                                className="hidden"
                                {...register('caregiverGender')}
                            />
                            남성
                        </label>
                        <label className={clsx(
                            "flex-1 p-3 rounded-xl border text-center cursor-pointer transition-all",
                            watch('caregiverGender') === 'female'
                                ? "bg-blue-50 border-blue-500 text-blue-600 font-bold"
                                : "bg-white border-gray-300 text-gray-600 hover:bg-gray-50"
                        )}>
                            <input
                                type="radio"
                                value="female"
                                className="hidden"
                                {...register('caregiverGender')}
                            />
                            여성
                        </label>
                    </div>
                    {errors.caregiverGender && (
                        <span className="text-xs text-red-500 ml-1">{errors.caregiverGender.message}</span>
                    )}
                </div>

                <Input
                    label="생년월일"
                    subLabel="생년월일 6자리를 입력해주세요 (예: 800101)"
                    placeholder="800101"
                    maxLength={6}
                    inputMode="numeric"
                    filterType="onlyNumbers"
                    {...register('caregiverDob')}
                    error={errors.caregiverDob?.message}
                />

                <Input
                    label="연락처"
                    placeholder="'-' 없이 숫자만 입력"
                    type="tel"
                    maxLength={11}
                    filterType="onlyNumbers"
                    {...register('caregiverPhone')}
                    error={errors.caregiverPhone?.message}
                />
                <div className="flex flex-col gap-1.5 w-full">
                    <div className="flex flex-col gap-0.5 ml-1">
                        <label className="text-base font-semibold text-gray-900">환자와의 관계</label>
                    </div>
                    <div className="flex gap-2">
                        <label className={clsx(
                            "flex-1 p-3 rounded-xl border text-center cursor-pointer transition-all",
                            watch('caregiverRelation') === 'family'
                                ? "bg-blue-50 border-blue-500 text-blue-600 font-bold"
                                : "bg-white border-gray-300 text-gray-600 hover:bg-gray-50"
                        )}>
                            <input
                                type="radio"
                                value="family"
                                className="hidden"
                                {...register('caregiverRelation')}
                            />
                            가족
                        </label>
                        <label className={clsx(
                            "flex-1 p-3 rounded-xl border text-center cursor-pointer transition-all",
                            watch('caregiverRelation') === 'acquaintance'
                                ? "bg-blue-50 border-blue-500 text-blue-600 font-bold"
                                : "bg-white border-gray-300 text-gray-600 hover:bg-gray-50"
                        )}>
                            <input
                                type="radio"
                                value="acquaintance"
                                className="hidden"
                                {...register('caregiverRelation')}
                            />
                            지인
                        </label>
                        <label className={clsx(
                            "flex-1 p-3 rounded-xl border text-center cursor-pointer transition-all",
                            watch('caregiverRelation') === 'thirdParty'
                                ? "bg-blue-50 border-blue-500 text-blue-600 font-bold"
                                : "bg-white border-gray-300 text-gray-600 hover:bg-gray-50"
                        )}>
                            <input
                                type="radio"
                                value="thirdParty"
                                className="hidden"
                                {...register('caregiverRelation')}
                            />
                            제3자
                        </label>
                    </div>
                    {errors.caregiverRelation && (
                        <span className="text-xs text-red-500 ml-1">{errors.caregiverRelation.message}</span>
                    )}
                </div>
                {/* Bank selection */}
                <div className="flex flex-col gap-1.5 w-full">
                    <div className="flex flex-col gap-0.5 ml-1">
                        <label className="text-base font-semibold text-gray-900">계좌 정보</label>
                        <span className="text-sm font-normal text-gray-500">간병비를 입금 받을 계좌를 입력해 주세요.</span>
                    </div>
                    <div className="relative">
                        <select
                            className={clsx(
                                "w-full p-4 rounded-xl border border-gray-300 bg-gray-50 text-base text-gray-900 transition-all outline-none appearance-none",
                                "focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-500",
                                errors.bank && "border-red-500 bg-red-50 focus:ring-red-500"
                            )}
                            {...register('bank')}
                        >
                            <option value="">은행 선택</option>
                            {banks.map((bank) => (
                                <option key={bank} value={bank}>{bank}</option>
                            ))}
                        </select>
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </div>
                    </div>

                    {errors.bank && (
                        <span className="text-xs text-red-500 ml-1">{errors.bank.message}</span>
                    )}
                </div>
                {/* Account number input */}
                <Input
                    placeholder="계좌번호 ('-' 없이 입력)"
                    filterType="onlyNumbers"
                    {...register('accountNumber')}
                    error={errors.accountNumber?.message}
                />
            </section>
        </div>
    );
}
