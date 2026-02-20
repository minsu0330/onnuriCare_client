import React from 'react';
import { useFormContext, Controller } from 'react-hook-form';
import Input from '../../../components/ui/Input';
import RrnInput from '../../../components/ui/RrnInput';
import DatePicker from '../../../components/ui/DatePicker';
import type { RegisterFormData } from '../../../lib/schema';

export default function Step2Caregiver() {
    const { register, control, formState: { errors } } = useFormContext<RegisterFormData>();

    return (
        <div className="flex flex-col gap-6 animate-fadeIn">
            <h2 className="text-xl font-bold text-gray-900 mb-2">간병인 정보를 입력해주세요</h2>

            <section className="flex flex-col gap-4">
                <DatePicker
                    label="간병 신청일 (시작일)"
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

                <Controller
                    control={control}
                    name="caregiverRrn"
                    render={({ field }) => (
                        <RrnInput
                            label="주민등록번호 (13자리)"
                            value={field.value}
                            onChange={field.onChange}
                            error={errors.caregiverRrn?.message}
                            variant="full"
                        />
                    )}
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
            </section>
        </div>
    );
}
