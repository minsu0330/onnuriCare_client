import { z } from 'zod';

// Helper for phone number validation
const phoneRegex = /^010-?([0-9]{4})-?([0-9]{4})$/;

export const registerSchema = z.object({
    // Step 1: Patient
    patientName: z.string().min(2, '환자 이름을 입력해주세요.'),
    patientGender: z.string().min(1, '환자 성별을 선택해주세요'),
    patientDob: z.string().length(6, '생년월일 6자리를 입력해주세요 (예: 800101).').regex(/^\d+$/, '숫자만 입력해주세요.'),
    patientPhone: z.string().min(1, '연락처를 입력해주세요.').regex(/^\d+$/, '숫자만 입력해주세요.').max(11, '연락처는 최대 11자리까지 입력 가능합니다.'),
    hospitalName: z.string().min(1, '병원명을 입력해주세요.'),
    hospitalRoom: z.string().min(1, '호실을 입력해주세요.'),
    startDate: z.string().refine((date) => {
        return new Date(date) >= new Date(new Date().setHours(0, 0, 0, 0));
    }, '간병 시작일은 오늘 이후여야 합니다.'),

    // Step 2: Caregiver & Agent
    caregiverName: z.string().min(2, '간병인 이름을 입력해주세요.'),
    caregiverGender: z.string().min(1, '간병인 성별을 선택해주세요'),
    caregiverDob: z.string().length(6, '생년월일 6자리를 입력해주세요 (예: 800101).').regex(/^\d+$/, '숫자만 입력해주세요.'),
    caregiverPhone: z.string().regex(phoneRegex, '유효한 연락처를 입력해주세요.'),
    caregiverRelation: z.enum(['family', 'acquaintance', 'thirdParty'], {
        errorMap: () => ({ message: '환자와의 관계를 선택해주세요.' }),
    }),

    bank: z.string().min(1, '은행을 선택해주세요.'),
    accountNumber: z.string().min(1, '계좌번호를 입력해주세요.').regex(/^\d+$/, '숫자만 입력해주세요.'),

    agentName: z.string().min(2, '담당 설계사 이름을 입력해주세요.'),
    agentPhone: z.string().regex(phoneRegex, '유효한 연락처를 입력해주세요.'),
    insuranceCompany: z.string().min(1, '보험사를 선택해주세요.'),

    // Step 3: Consent
    consentAgreed: z.boolean().refine((val) => val === true, {
        message: '개인정보 수집 및 이용에 동의해야 합니다.',
    }),
});

export type RegisterFormData = z.infer<typeof registerSchema>;

export const insuranceCompanies = [
    '메리츠화재', '한화손해보험', '롯데손해보험', 'MG손해보험', '흥국화재',
    '삼성화재', '현대해상', 'KB손해보험', 'DB손해보험', 'NH농협손해보험',
    '교보생명', '한화생명', '삼성생명'
];

// Bank list for caregiver payment information
export const banks = [
    '신한은행', '국민은행', '우리은행', '하나은행', '기업은행',
    '농협은행', 'SC제일은행', '경남은행', '대구은행', '부산은행'
];

