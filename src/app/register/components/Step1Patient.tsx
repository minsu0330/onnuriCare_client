import React from 'react';
import { useFormContext } from 'react-hook-form';
import Input from '../../../components/ui/Input';
import type { RegisterFormData } from '../../../lib/schema';
import { clsx } from 'clsx';

export default function Step1Patient() {
    const { register, formState: { errors }, watch } = useFormContext<RegisterFormData>();

    return (
        <div className="flex flex-col gap-6 animate-fadeIn">
            <h2 className="text-xl font-bold text-gray-900 mb-2">환자 정보를 입력해주세요</h2>

            <section className="flex flex-col gap-5">
                <Input
                    label="이름"
                    placeholder="김환자"
                    filterType="noNumbers"
                    {...register('patientName')}
                    error={errors.patientName?.message}
                />

                <div className="flex flex-col gap-1.5 w-full">
                    <div className="flex flex-col gap-0.5 ml-1">
                        <label className="text-base font-semibold text-gray-900">성별</label>
                    </div>
                    <div className="flex gap-2">
                        <label className={clsx(
                            "flex-1 p-3 rounded-xl border text-center cursor-pointer transition-all",
                            watch('patientGender') === 'male'
                                ? "bg-blue-50 border-blue-500 text-blue-600 font-bold"
                                : "bg-white border-gray-300 text-gray-600 hover:bg-gray-50"
                        )}>
                            <input
                                type="radio"
                                value="male"
                                className="hidden"
                                {...register('patientGender')}
                            />
                            남성
                        </label>
                        <label className={clsx(
                            "flex-1 p-3 rounded-xl border text-center cursor-pointer transition-all",
                            watch('patientGender') === 'female'
                                ? "bg-blue-50 border-blue-500 text-blue-600 font-bold"
                                : "bg-white border-gray-300 text-gray-600 hover:bg-gray-50"
                        )}>
                            <input
                                type="radio"
                                value="female"
                                className="hidden"
                                {...register('patientGender')}
                            />
                            여성
                        </label>
                    </div>
                    {errors.patientGender && (
                        <span className="text-xs text-red-500 ml-1">{errors.patientGender.message}</span>
                    )}
                </div>

                <Input
                    label="생년월일"
                    subLabel="생년월일 6자리를 입력해주세요 (예: 800101)"
                    placeholder="800101"
                    maxLength={6}
                    inputMode="numeric"
                    filterType="onlyNumbers"
                    {...register('patientDob')}
                    error={errors.patientDob?.message}
                />

                <Input
                    label="연락처"
                    subLabel="미성년자의 경우 보호자 연락처를 입력해 주세요."
                    placeholder="'-' 없이 숫자만 입력"
                    type="tel"
                    maxLength={11}
                    filterType="onlyNumbers"
                    {...register('patientPhone')}
                    error={errors.patientPhone?.message}
                />

                <div className="flex gap-3">
                    <Input
                        label="입원 병원"
                        placeholder="서울대병원"
                        {...register('hospitalName')}
                        error={errors.hospitalName?.message}
                        className="flex-1"
                    />
                    <Input
                        label="호실"
                        placeholder="101호"
                        {...register('hospitalRoom')}
                        error={errors.hospitalRoom?.message}
                        className="flex-1"
                    />
                </div>
            </section>
        </div>
    );
}
