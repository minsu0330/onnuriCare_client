'use client';

import React, { useState } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { registerSchema, type RegisterFormData } from '../../lib/schema';
import ProgressBar from '../../components/ui/ProgressBar';
import Button from '../../components/ui/Button';
import Step1Patient from './components/Step1Patient';
import Step2Caregiver from './components/Step2Caregiver';
import Step3Agent from './components/Step3Agent';
import Step3Consent from './components/Step3Consent';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Toast from '../../components/ui/Toast';
import { registerCaregiver } from '../actions/register';


export default function RegisterPage() {
    const [step, setStep] = useState(1);
    const [showToast, setShowToast] = useState(false);
    const router = useRouter();
    const totalSteps = 4; // Patient -> Caregiver -> Agent -> Consent

    const methods = useForm<RegisterFormData>({
        resolver: zodResolver(registerSchema),
        mode: 'onBlur',
        defaultValues: {
            patientName: '',
            patientGender: '',
            patientDob: '',
            patientPhone: '',
            hospitalName: '',
            hospitalRoom: '',
            startDate: new Date().toISOString().split('T')[0],
            caregiverName: '',
            caregiverGender: '',
            caregiverDob: '',
            caregiverPhone: '',
            caregiverRelation: '',
            bank: '',
            accountNumber: '',
            agentName: '',
            agentPhone: '',
            insuranceCompany: '',
            consentAgreed: false,
        }
    });

    const { trigger, handleSubmit } = methods;

    const nextStep = async () => {
        let fieldsToValidate: (keyof RegisterFormData)[] = [];

        if (step === 1) {
            fieldsToValidate = ['patientName', 'patientGender', 'patientDob', 'patientPhone', 'hospitalName', 'hospitalRoom'];
        } else if (step === 2) {
            fieldsToValidate = ['startDate', 'caregiverName', 'caregiverGender', 'caregiverDob', 'caregiverPhone', 'caregiverRelation', 'bank', 'accountNumber'];
        } else if (step === 3) {
            fieldsToValidate = ['agentName', 'agentPhone', 'insuranceCompany'];
        }

        const isValid = await trigger(fieldsToValidate);
        if (isValid) {
            setStep(prev => prev + 1);
            window.scrollTo(0, 0);
        }
    };

    const prevStep = () => {
        setStep(prev => prev - 1);
        window.scrollTo(0, 0);
    };

    const onSubmit = async (data: RegisterFormData) => {
        try {
            console.log('Client Side Form Data:', data);

            // Call Server Action
            const result = await registerCaregiver(data);

            if (result.success) {
                setShowToast(true);
                // Redirect after success
                setTimeout(() => {
                    router.push('/');
                }, 2000);
            }
        } catch (error) {
            console.error('Registration failed:', error);
            alert('등록 처리 중 오류가 발생했습니다.');
        }
    };

    return (
        <div className="flex flex-col min-h-screen bg-white">
            {/* Header */}
            <header className="fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] bg-white z-20 px-6">
                <div className="relative flex items-center justify-center py-4 border-b border-gray-100">
                    <Link href="/" className="absolute left-0 p-2 text-gray-800 hover:bg-gray-100 rounded-full transition-colors">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M15 19L8 12L15 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </Link>
                    <h1 className="text-lg font-bold text-gray-900">간병인 등록</h1>
                </div>
                <ProgressBar currentStep={step} totalSteps={totalSteps} />
            </header>

            <FormProvider {...methods}>
                <form onSubmit={handleSubmit(onSubmit)} className="flex-1 flex flex-col pt-[110px] py-5 pb-32 gap-6">
                    {step === 1 && <Step1Patient />}
                    {step === 2 && <Step2Caregiver />}
                    {step === 3 && <Step3Agent />}
                    {step === 4 && <Step3Consent />}

                    <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] px-6 py-5 bg-white border-t border-gray-100 flex gap-3 z-30">
                        {step > 1 && (
                            <Button type="button" variant="secondary" onClick={prevStep} className="flex-[0_0_30%]">
                                이전
                            </Button>
                        )}

                        {step < totalSteps ? (
                            <Button type="button" onClick={nextStep}>
                                다음
                            </Button>
                        ) : (
                            <Button type="submit">
                                등록 완료
                            </Button>
                        )}
                    </div>
                </form>
            </FormProvider>

            <Toast message="등록이 완료되었습니다!" isVisible={showToast} />
        </div>
    );
}
