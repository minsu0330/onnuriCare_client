import React from 'react';
import { useFormContext } from 'react-hook-form';
import Input from '../../../components/ui/Input';
import { insuranceCompanies, type RegisterFormData } from '../../../lib/schema';
import { clsx } from 'clsx';

export default function Step3Agent() {
    const { register, formState: { errors } } = useFormContext<RegisterFormData>();

    return (
        <div className="flex flex-col gap-6 animate-fadeIn">
            <h2 className="text-xl font-bold text-gray-900 mb-2">담당 설계사 정보를 입력해주세요</h2>

            <section className="flex flex-col gap-4">
                <Input
                    label="이름"
                    placeholder="이설계"
                    {...register('agentName')}
                    error={errors.agentName?.message}
                />

                <Input
                    label="연락처"
                    placeholder="010-0000-0000"
                    type="tel"
                    {...register('agentPhone')}
                    error={errors.agentPhone?.message}
                />

                <div className="flex flex-col gap-1.5 w-full">
                    <label className="text-sm font-medium text-gray-700 ml-1">보험사</label>
                    <select
                        className={clsx(
                            "w-full p-4 rounded-xl border border-gray-300 bg-gray-50 text-base text-gray-900 transition-all outline-none appearance-none",
                            "focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-500",
                            errors.insuranceCompany && "border-red-500 bg-red-50 focus:ring-red-500"
                        )}
                        {...register('insuranceCompany')}
                    >
                        <option value="">선택해주세요</option>
                        {insuranceCompanies.map(company => (
                            <option key={company} value={company}>{company}</option>
                        ))}
                    </select>
                    {errors.insuranceCompany && (
                        <span className="text-xs text-red-500 ml-1">{errors.insuranceCompany.message}</span>
                    )}
                </div>
            </section>
        </div>
    );
}
