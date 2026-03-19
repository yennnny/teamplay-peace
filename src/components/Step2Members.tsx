import { useState } from 'react';
import { Plus, X, Users } from 'lucide-react';

interface Step2Props {
  initialMembers: string[];
  onNext: (members: string[]) => void;
  onBack: () => void;
}

export default function Step2Members({ initialMembers, onNext, onBack }: Step2Props) {
  const [members, setMembers] = useState<string[]>(initialMembers.length > 0 ? initialMembers : []);
  const [currentName, setCurrentName] = useState('');

  const addMember = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (currentName.trim()) {
      setMembers([...members, currentName.trim()]);
      setCurrentName('');
    }
  };

  const removeMember = (index: number) => {
    setMembers(members.filter((_, i) => i !== index));
  };

  const handleNext = () => {
    if (members.length > 0) {
      onNext(members);
    }
  };

  return (
    <div className="flex h-full flex-col justify-between px-6 pt-8 pb-7 sm:px-8 sm:pt-9 sm:pb-8">
      <div className="space-y-5">
        <h2 className="text-2xl font-bold text-[#F55A2D]">Step 2. 팀원 소환</h2>
        <p className="text-gray-600 leading-relaxed">함께할 동료들의 이름을 입력해주세요.<br/>최소 1명 이상 필요해요.</p>
        
        <form onSubmit={addMember} className="flex gap-2.5 mt-1">
          <input
            type="text"
            value={currentName}
            onChange={(e) => setCurrentName(e.target.value)}
            placeholder="팀원 이름 입력"
            className="flex-1 px-4 py-3.5 border-2 border-[#F8C3B4] bg-[#FFFCFA] rounded-2xl focus:border-[#F55A2D] focus:outline-none"
            autoFocus
          />
          <button
            type="submit"
            disabled={!currentName.trim()}
            className="bg-[#F55A2D] text-white px-4 rounded-2xl hover:bg-[#E14F25] disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
          >
            <Plus />
          </button>
        </form>

        <div className="space-y-2.5 mt-4 max-h-60 overflow-y-auto pr-1">
          {members.length === 0 && (
            <div className="text-center py-8 text-gray-400 border-2 border-dashed border-gray-200 rounded-2xl">
              <Users className="mx-auto mb-2 opacity-50" size={32} />
              아직 팀원이 없습니다
            </div>
          )}
          {members.map((member, index) => (
            <div key={index} className="flex justify-between items-center bg-white p-4 rounded-2xl shadow-sm border border-gray-100 animate-fadeIn">
              <span className="font-medium text-lg">{member}</span>
              <button
                onClick={() => removeMember(index)}
                className="text-gray-400 hover:text-red-500 transition-colors"
              >
                <X size={20} />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-3 mt-6">
        <button
          onClick={onBack}
          className="flex-1 py-4 text-lg font-bold text-gray-600 bg-gray-100 rounded-2xl hover:bg-gray-200 transition-colors"
        >
          이전
        </button>
        <button
          onClick={handleNext}
          disabled={members.length === 0}
          className={`flex-[2] py-4 text-lg font-bold rounded-2xl text-white transition-all
            ${members.length > 0 ? 'bg-[#F55A2D] hover:bg-[#E14F25] shadow-lg shadow-[#F55A2D]/25' : 'bg-gray-300 cursor-not-allowed'}`}
        >
          다음 ({members.length}명)
        </button>
      </div>
    </div>
  );
}
