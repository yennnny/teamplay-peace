import { useState } from 'react';
import { RefreshCw, CheckCircle, Plus, X } from 'lucide-react';
import { RANDOM_CLAUSES } from '../constants';

interface Step3Props {
  onNext: (clauses: string[]) => void;
  onBack: () => void;
}

export default function Step3Clauses({ onNext, onBack }: Step3Props) {
  const pickRandomClauses = () => [...RANDOM_CLAUSES].sort(() => 0.5 - Math.random()).slice(0, 3);

  const [clauses, setClauses] = useState<string[]>(() => pickRandomClauses());
  const [customClause, setCustomClause] = useState('');
  const [customClauses, setCustomClauses] = useState<string[]>([]);
  const [isRolling, setIsRolling] = useState(false);

  const rollClauses = () => {
    setIsRolling(true);
    setTimeout(() => {
      setClauses(pickRandomClauses());
      setIsRolling(false);
    }, 500); // Effect for fun
  };

  const addCustomClause = (e?: React.FormEvent) => {
    e?.preventDefault();
    const trimmed = customClause.trim();
    if (!trimmed) {
      return;
    }

    const exists = [...clauses, ...customClauses].some((item) => item === trimmed);
    if (exists) {
      setCustomClause('');
      return;
    }

    setCustomClauses((prev) => [...prev, trimmed]);
    setCustomClause('');
  };

  const removeCustomClause = (index: number) => {
    setCustomClauses((prev) => prev.filter((_, i) => i !== index));
  };

  const finalClauses = [...clauses, ...customClauses];

  return (
    <div className="flex h-full flex-col justify-between px-6 pt-8 pb-7 sm:px-8 sm:pt-9 sm:pb-8">
      <div className="space-y-5">
        <h2 className="text-2xl font-bold text-[#F55A2D]">Step 3. 운명의 조항</h2>
        <p className="text-gray-600 leading-relaxed">랜덤 3개 조항에 원하는 규칙을 직접 추가할 수 있어요.<br/>마음에 안 들면 다시 뽑아보세요!</p>
        
        <div className="space-y-3.5 mt-7">
          {clauses.map((clause, index) => (
            <div 
              key={index} 
              className={`p-4 bg-white border-2 border-[#FCE2D9] rounded-2xl shadow-sm transition-all duration-300
                ${isRolling ? 'opacity-50 scale-95' : 'opacity-100 scale-100'}`}
            >
              <div className="flex items-start gap-3">
                <span className="text-[#F55A2D] font-bold text-xl">#{index + 1}</span>
                <p className="text-gray-800 font-medium text-lg leading-relaxed">{clause}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 space-y-3">
          <h3 className="text-sm font-bold text-[#B93817]">커스텀 조항 추가</h3>
          <form onSubmit={addCustomClause} className="flex gap-2.5">
            <input
              type="text"
              value={customClause}
              onChange={(e) => setCustomClause(e.target.value)}
              placeholder="예: 회의 5분 전까지 자료 공유하기"
              className="flex-1 px-4 py-3 border-2 border-[#F8C3B4] bg-[#FFFCFA] rounded-2xl focus:border-[#F55A2D] focus:outline-none"
            />
            <button
              type="submit"
              disabled={!customClause.trim()}
              className="px-4 rounded-2xl bg-[#F55A2D] text-white hover:bg-[#E14F25] disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
            >
              <Plus size={20} />
            </button>
          </form>

          {customClauses.length > 0 && (
            <div className="space-y-2.5">
              {customClauses.map((clause, index) => (
                <div
                  key={`${clause}-${index}`}
                  className="flex items-start gap-3 rounded-2xl border border-[#FAD6CA] bg-[#FFF7F3] p-3.5"
                >
                  <span className="mt-0.5 text-sm font-bold text-[#F55A2D]">+{index + 1}</span>
                  <p className="flex-1 text-sm leading-relaxed text-gray-700">{clause}</p>
                  <button
                    onClick={() => removeCustomClause(index)}
                    className="text-gray-400 hover:text-red-500 transition-colors"
                    aria-label="커스텀 조항 삭제"
                  >
                    <X size={18} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="space-y-3 mt-6">
        <button
          onClick={rollClauses}
          disabled={isRolling}
          className="w-full py-3.5 flex items-center justify-center gap-2 text-[#F55A2D] bg-[#FFF1EB] font-bold rounded-2xl hover:bg-[#FFE3D9] transition-colors"
        >
          <RefreshCw className={isRolling ? 'animate-spin' : ''} size={20} />
          다시 뽑기
        </button>
        
        <div className="flex gap-3">
          <button
            onClick={onBack}
            className="flex-1 py-4 text-lg font-bold text-gray-600 bg-gray-100 rounded-2xl hover:bg-gray-200 transition-colors"
          >
            이전
          </button>
          <button
            onClick={() => onNext(finalClauses)}
            disabled={isRolling}
            className="flex-[2] py-4 text-lg font-bold text-white bg-[#F55A2D] rounded-2xl hover:bg-[#E14F25] shadow-lg shadow-[#F55A2D]/25 transition-colors flex items-center justify-center gap-2"
          >
            <CheckCircle size={24} />
            협정서 생성
          </button>
        </div>
      </div>
    </div>
  );
}
