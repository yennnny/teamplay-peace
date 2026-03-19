import React, { useRef } from 'react';
import { toPng } from 'html-to-image';
import type { Agreement } from '../types'; // App.tsx에서 사용하는 타입 임포트

interface Step5ResultProps {
  agreement: Agreement;
  onReset?: () => void;
}

const Step5Result: React.FC<Step5ResultProps> = ({ agreement, onReset }) => {
  const resultRef = useRef<HTMLDivElement>(null);

  const teamName = agreement.team_name;
  const memberNames = agreement.members.map((member) => member.name);
  const clauseTexts = agreement.clauses.map((clause) => clause.content);
  const createdAt = new Date(agreement.created_at).toLocaleDateString('ko-KR');

  const handleSaveImage = async () => {
    if (!resultRef.current) {
      return;
    }

    try {
      const dataUrl = await toPng(resultRef.current, {
        cacheBust: true,
        pixelRatio: Math.min(window.devicePixelRatio || 1, 2),
        backgroundColor: '#ffffff'
      });

      const link = document.createElement('a');
      const date = new Date(agreement.created_at).toISOString().slice(0, 10);
      link.download = `teamplay-peace-${agreement.team_name}-${date}.png`;
      link.href = dataUrl;
      link.click();
    } catch (error) {
      console.error('Failed to save image:', error);
      alert('이미지 저장에 실패했습니다. 다시 시도해주세요.');
    }
  };

  return (
    <div className="h-full bg-gradient-to-br from-[#FFF4EF] via-[#FFF0E8] to-[#FFE9DD] px-6 pt-8 pb-8 sm:px-8 sm:pt-9 sm:pb-8 font-sans">
      
      {/* 캡처될 영역 */}
      <div
        ref={resultRef}
        className="mx-auto w-full max-w-sm bg-[#FFFFFF] rounded-[32px] shadow-2xl overflow-hidden relative border border-[rgba(255,255,255,0.6)] ring-4 ring-[rgba(255,255,255,0.4)]"
      >
        {/* 상단 장식 / 배지 */}
        <div className="bg-gradient-to-r from-[#F55A2D] to-[#FF8A5C] text-[#FFFFFF] text-center py-5 rounded-b-[40px] shadow-sm relative">
          <div className="absolute top-2 left-1/2 -translate-x-1/2 text-[10px] tracking-widest text-[#FFE5DB] opacity-80 font-bold">
            TEAMPLAY PEACE AGREEMENT
          </div>
          <h1 className="mt-2 text-2xl font-black tracking-tight">팀플 평화 협정서</h1>
          <p className="text-[#FFE5DB] text-xs mt-1">이 구역의 평화는 우리가 지킨다 🕊️</p>
        </div>

        {/* '전원 동의 완료' 도장 */}
        <div className="absolute top-20 right-4 rotate-[15deg] w-20 h-20 rounded-full border-[3px] border-[#EF4444] flex items-center justify-center text-[#EF4444] opacity-80 z-10 bg-[rgba(255,255,255,0.5)] backdrop-blur-sm">
          <div className="border border-[#EF4444] rounded-full w-[68px] h-[68px] flex flex-col items-center justify-center font-black leading-none tracking-tighter">
            <span className="text-[14px]">전원</span>
            <span className="text-[18px]">동의</span>
            <span className="text-[14px]">완료</span>
          </div>
        </div>

        <div className="px-6 pt-8 pb-7">
          {/* 팀명 */}
          <div className="text-center mb-6 relative">
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3/4 h-3 bg-[#FFD7C8]/70 rounded-full -z-10"></span>
            <h2 className="text-2xl font-bold text-[#1F2937]">
              {teamName}
            </h2>
          </div>

          {/* 팀원 */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {memberNames.map((member, idx) => (
              <span 
                key={idx} 
                className="px-3 py-1 bg-[#F1F5F9] text-[#334155] text-sm font-semibold rounded-full border border-[#E2E8F0]"
              >
                {member}
              </span>
            ))}
          </div>

          {/* 조항 */}
          <div className="space-y-4 mb-8 relative">
            <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-[#F1F5F9] -z-10"></div>
            {clauseTexts.map((clause, idx) => (
              <div key={idx} className="flex gap-3 items-start bg-[#F8FAFC] p-3 rounded-2xl border border-[#F1F5F9]">
                <div className="flex-shrink-0 w-6 h-6 bg-[#F55A2D] text-[#FFFFFF] rounded-full flex items-center justify-center text-sm font-bold shadow-sm mt-0.5">
                  {idx + 1}
                </div>
                <p className="text-[#374151] font-medium text-sm leading-snug pt-1">
                  {clause}
                </p>
              </div>
            ))}
          </div>

          {/* 서명부 및 날짜 */}
          <div className="flex justify-between items-end border-t-2 border-dashed border-[#E2E8F0] pt-5 mt-4">
            <div className="text-xs font-semibold text-[#94A3B8]">
              생성일자<br/>
              <span className="text-[#475569] text-sm">{createdAt}</span>
            </div>
            <div className="text-right">
              <span className="text-xs text-[#64748B]">위 내용에 모두 동의함</span>
              <div className="font-handwriting text-2xl text-[#1E293B] mt-1">
                {teamName} 일동
              </div>
            </div>
          </div>
        </div>

        {/* 밈스러운 하단 문구 */}
        <div className="bg-[#F8FAFC] py-3 text-center text-[11px] text-[#94A3B8] font-medium border-t border-[#F1F5F9]">
          ⚠️ 법적 효력은 없지만, 단톡방 기억에는 오래 남습니다.
        </div>
      </div>

      {/* 공유하기 / 캡처하기 버튼 (실제 화면에서만 보이고 캡처시엔 안 보임) */}
      <div className="mx-auto w-full max-w-sm mt-5 flex gap-3">
        <button 
          onClick={handleSaveImage}
          className="flex-1 bg-[#FFFFFF] text-[#F55A2D] font-bold py-3.5 rounded-2xl shadow-sm border border-[#F8C3B4] active:scale-95 transition-transform flex items-center justify-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
          이미지 저장
        </button>
        <button 
          onClick={onReset}
          className="flex-1 bg-[#F55A2D] text-[#FFFFFF] font-bold py-3.5 rounded-2xl shadow-lg shadow-[#F55A2D]/25 active:scale-95 transition-transform flex items-center justify-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
          다시 만들기
        </button>
      </div>
    </div>
  );
};

export default Step5Result;
