import { useState } from 'react';

interface Step1Props {
  initialTeamName: string;
  onNext: (teamName: string) => void;
}

export default function Step1TeamName({ initialTeamName, onNext }: Step1Props) {
  const [teamName, setTeamName] = useState(initialTeamName);

  const submitTeamName = () => {
    const trimmedName = teamName.trim();
    if (trimmedName) {
      onNext(trimmedName);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitTeamName();
  };

  return (
    <div className="flex h-full flex-col justify-between gap-4 pt-8 pb-7 sm:pt-9 sm:pb-8 px-8">
      <div className="space-y-5">
        <h2 className="text-2xl font-bold text-[#F55A2D]">Step 1. 팀 이름 정하기</h2>
        <p className="text-gray-600 leading-relaxed">우리 팀의 이름은 무엇인가요?<br/>재미있을수록 좋아요!</p>
        
        <form onSubmit={handleSubmit} className="mt-7">
          <input
            type="text"
            value={teamName}
            onChange={(e) => setTeamName(e.target.value)}
            placeholder="예: A+받고싶어요, 탈주금지팟"
            className="w-full px-4 py-4 text-lg border-2 border-[#F8C3B4] bg-[#FFFCFA] rounded-2xl focus:border-[#F55A2D] focus:outline-none transition-colors"
            autoFocus
          />
        </form>
      </div>

      <button
        onClick={submitTeamName}
        disabled={!teamName.trim()}
        className={`w-full py-4 text-xl font-bold rounded-2xl text-white transition-all
          ${teamName.trim() ? 'bg-[#F55A2D] hover:bg-[#E14F25] shadow-lg shadow-[#F55A2D]/25' : 'bg-gray-300 cursor-not-allowed'}`}
      >
        다음으로
      </button>
    </div>
  );
}
