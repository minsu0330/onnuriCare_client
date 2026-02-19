import React from 'react';
import { useFormContext } from 'react-hook-form';
import type { RegisterFormData } from '../../../lib/schema';
import styles from './Steps.module.css';

export default function Step3Consent() {
    const { register, formState: { errors } } = useFormContext<RegisterFormData>();

    return (
        <div className="flex flex-col gap-6 animate-fadeIn">
            <h2 className="text-xl font-bold text-gray-900 mb-2">개인정보 수집 및 이용 동의</h2>

            <div className="bg-gray-50 p-5 rounded-2xl max-h-[300px] overflow-y-auto text-sm leading-relaxed text-gray-700 border border-gray-200">
                <p><strong>[개인정보 수집 및 이용 동의서]</strong></p>
                <br />
                <p>본 서비스는 간병인 매칭 및 입퇴원 서류 등록을 위하여 아래와 같이 개인정보를 수집 및 이용합니다.</p>
                <br />
                <p><strong>1. 수집하는 개인정보 항목</strong></p>
                <p>- 환자: 성명, 생년월일, 연락처, 입원 병원 정보, 간병 신청일</p>
                <p>- 간병인: 성명, 주민등록번호, 연락처</p>
                <p>- 담당 설계사: 성명, 연락처, 보험사</p>
                <br />
                <p><strong>2. 개인정보의 수집 및 이용 목적</strong></p>
                <p>- 간병 서비스 신청 및 상담</p>
                <p>- 간병인 매칭 및 관리</p>
                <p>- 보험 청구 서류 관리 및 확인</p>
                <br />
                <p><strong>3. 개인정보의 보유 및 이용 기간</strong></p>
                <p>- 서비스 이용 목적 달성 시까지 또는 관계 법령에 따른 보존 기간까지</p>
                <br />
                <p><strong>4. 동의 거부 권리 및 불이익</strong></p>
                <p>귀하는 개인정보 수집 및 이용에 대한 동의를 거부할 권리가 있습니다. 단, 동의를 거부할 경우 간병 서비스 신청 및 서류 등록이 제한될 수 있습니다.</p>
            </div>

            <label className="flex items-center gap-3 p-4 border border-gray-300 rounded-xl cursor-pointer hover:bg-gray-50 transition-colors">
                <input
                    type="checkbox"
                    className="w-5 h-5 accent-blue-500"
                    {...register('consentAgreed')}
                />
                <span className="text-base font-medium text-gray-900">[필수] 위 내용을 확인하였으며 내용에 동의합니다.</span>
                {errors.consentAgreed && (
                    <span className="text-red-500 text-sm ml-auto">필수</span>
                )}
            </label>
        </div>
    );
}
