import { useEffect, useRef, useState } from 'react';
import { Check, AlertCircle } from 'lucide-react';
import type { Agreement, Member } from '../types';

interface Step4Props {
  agreement: Agreement;
  onAllAgreed: (finalAgreement: Agreement) => void;
}

export default function Step4Agree({ agreement, onAllAgreed }: Step4Props) {
  const [members, setMembers] = useState<Member[]>(agreement.members);
  const [loading, setLoading] = useState(false);
  const [isFinalizing, setIsFinalizing] = useState(false);
  const [finalizeProgress, setFinalizeProgress] = useState(0);
  const finalizeTimerRef = useRef<number | null>(null);

  const handleAgree = async (memberId: number) => {
    try {
      if (isFinalizing) {
        return;
      }

      setLoading(true);
      // 로컬 환경을 위해 약간의 딜레이만 줍니다.
      await new Promise(resolve => setTimeout(resolve, 300));
      
      const updatedMembers = members.map(m => 
        m.id === memberId ? { ...m, agreed: true } : m
      );
      setMembers(updatedMembers);

      if (updatedMembers.every(m => m.agreed)) {
        setIsFinalizing(true);
        setFinalizeProgress(0);
        setTimeout(() => setFinalizeProgress(100), 30);
        finalizeTimerRef.current = window.setTimeout(() => {
          onAllAgreed({ ...agreement, members: updatedMembers });
        }, 3000);
      }
    } catch (error) {
      console.error('Error updating agreement:', error);
      alert('동의 처리에 실패했습니다.');
    } finally {
      setLoading(false);
    }
  };

  const allAgreed = members.every(m => m.agreed);

  useEffect(() => {
    return () => {
      if (finalizeTimerRef.current) {
        window.clearTimeout(finalizeTimerRef.current);
      }
    };
  }, []);

  return (
    <div className="flex h-full flex-col justify-between px-6 pt-8 pb-7 sm:px-8 sm:pt-9 sm:pb-8">
      <div className="space-y-5">
        <h2 className="text-2xl font-bold text-[#F55A2D]">Step 4. 서약의 시간</h2>
        <p className="text-gray-600 leading-relaxed">본인의 이름을 찾아 동의 버튼을 눌러주세요.<br/>모두가 동의하면 협정서가 완성됩니다.</p>
        
        <div className="space-y-2.5 mt-4">
          {members.map((member) => (
            <div 
              key={member.id} 
              className={`flex justify-between items-center p-4 rounded-2xl border-2 transition-all duration-300
                ${member.agreed 
                  ? 'bg-[#FFF1EB] border-[#F8C3B4] shadow-inner' 
                  : 'bg-white border-gray-100 shadow-sm'}`}
            >
              <span className={`font-bold text-lg ${member.agreed ? 'text-[#B93817]' : 'text-gray-700'}`}>
                {member.name}
              </span>
              
              {member.agreed ? (
                <div className="flex items-center text-[#F55A2D] font-bold gap-2">
                  <Check size={24} />
                  <span>동의완료</span>
                </div>
              ) : (
                <button
                  onClick={() => member.id && handleAgree(member.id)}
                  disabled={loading || isFinalizing}
                  className="px-4 py-2.5 bg-gray-100 text-gray-600 rounded-xl font-bold hover:bg-[#F55A2D] hover:text-white transition-all"
                >
                  동의하기
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6">
        <div className={`p-4 rounded-2xl flex items-center gap-3 transition-colors
          ${allAgreed ? 'bg-[#FFE3D9] text-[#B93817]' : 'bg-gray-100 text-gray-500'}`}>
          <AlertCircle size={24} />
          <span className="font-bold">
            {isFinalizing
              ? '서명 완료! 협정서를 정리하고 있어요...'
              : allAgreed 
              ? '모든 팀원이 동의했습니다! 협정서가 발급됩니다.' 
              : `아직 ${members.filter(m => !m.agreed).length}명의 동의가 필요합니다.`}
          </span>
        </div>
        {isFinalizing && (
          <div className="mt-3 w-full h-2 bg-[#FFD7C8] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#F55A2D] transition-[width] duration-[3000ms] ease-linear"
              style={{ width: `${finalizeProgress}%` }}
            />
          </div>
        )}
      </div>
    </div>
  );
}
