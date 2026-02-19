import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-white relative overflow-hidden">
      {/* Enhanced Background Decorative Elements - Fills the "empty" sides */}
      <div className="absolute -top-20 -left-20 w-[400px] h-[400px] bg-blue-50/50 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-1/4 -right-20 w-[350px] h-[350px] bg-indigo-50/40 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-10%] -left-10 w-[300px] h-[300px] bg-blue-50/30 rounded-full blur-[80px] pointer-events-none" />

      {/* Hero Section */}
      <header className="relative pt-24 pb-12 px-7">
        <div className="relative animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-[11px] font-bold mb-6 tracking-widest uppercase">
            <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse" />
            Premium Care Service
          </div>
          <h1 className="text-[44px] font-black mb-5 text-gray-900 leading-[1.05] tracking-tight">
            온누리<span className="text-blue-600">더</span>케어
          </h1>
          <p className="text-[18px] text-gray-500 font-semibold leading-relaxed max-w-[300px]">
            최고의 정성으로 마음을 다해 <br />
            가족처럼 케어해 드립니다.
          </p>
        </div>
      </header>

      {/* Navigation Grid */}
      <div className="flex flex-col gap-4 px-7 flex-1 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300 fill-mode-both relative z-10">
        <Link
          href="/register"
          className="group relative bg-[#F2F4F6] rounded-[32px] p-8 flex flex-col gap-5 transition-all active:scale-[0.97] hover:bg-[#EBEEF1] hover:shadow-[0_4px_20px_rgba(0,0,0,0.02)]"
        >
          <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-3xl shadow-sm group-hover:scale-110 transition-transform duration-500">
            📝
          </div>
          <div>
            <h2 className="text-[22px] font-extrabold text-gray-900 mb-1.5 leading-tight">간병인 등록</h2>
            <p className="text-[15px] text-gray-500 font-medium leading-snug">
              입원 환자 정보와 간병인 정보를 <br />
              간편하게 등록해 보세요.
            </p>
          </div>
          <div className="absolute top-10 right-8 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all duration-300">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </div>
        </Link>

        <Link
          href="/document"
          className="group relative bg-[#F2F4F6] rounded-[32px] p-8 flex flex-col gap-5 transition-all active:scale-[0.97] hover:bg-[#EBEEF1] hover:shadow-[0_4px_20px_rgba(0,0,0,0.02)]"
        >
          <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-3xl shadow-sm group-hover:scale-110 transition-transform duration-500">
            📄
          </div>
          <div>
            <h2 className="text-[22px] font-extrabold text-gray-900 mb-1.5 leading-tight">입퇴원 서류 등록</h2>
            <p className="text-[15px] text-gray-500 font-medium leading-snug">
              대상자 조회 후 필요한 증빙 서류를 <br />
              안전하게 업로드합니다.
            </p>
          </div>
          <div className="absolute top-10 right-8 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all duration-300">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </div>
        </Link>
      </div>

      {/* Support Section */}
      <div className="px-7 mt-12 mb-4 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-500 fill-mode-both relative z-10">
        <div className="bg-blue-50/40 rounded-[24px] p-6 border border-blue-50/50">
          <p className="text-[15px] text-blue-700 font-bold mb-1">
            도움이 필요하신가요?
          </p>
          <p className="text-[13px] text-blue-600/70 font-medium leading-tight">
            24시간 고객센터가 열려 있습니다. <br />
            언제든 편하게 연락주세요.
          </p>
        </div>
      </div>

      <footer className="px-7 py-12 text-center relative z-10">
        <p className="text-gray-300 text-[13px] font-bold tracking-tight italic">
          &copy; 2026 ONNURI THE CARE. All Rights Reserved.
        </p>
      </footer>
    </div>
  );
}
