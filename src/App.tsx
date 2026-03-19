import { useState } from 'react';
import Step0Intro from './components/Step0Intro';
import Step1TeamName from './components/Step1TeamName';
import Step2Members from './components/Step2Members';
import Step3Clauses from './components/Step3Clauses';
import Step4Agree from './components/Step4Agree';
import Step5Result from './components/Step5Result';
import type { Agreement } from './types';

function readSavedAgreement(): Agreement | null {
  if (typeof window === 'undefined') {
    return null;
  }

  const saved = localStorage.getItem('teamplayAgreement');
  if (!saved) {
    return null;
  }

  try {
    const parsed = JSON.parse(saved);
    return parsed.step === 5 ? parsed.agreement : null;
  } catch (e) {
    console.error('Failed to parse saved agreement', e);
    return null;
  }
}

function App() {
  const [{ initialStep, initialAgreement }] = useState(() => {
    const savedAgreement = readSavedAgreement();
    return {
      initialStep: savedAgreement ? 5 : 0,
      initialAgreement: savedAgreement
    };
  });

  const [step, setStep] = useState(initialStep);
  const [teamName, setTeamName] = useState('');
  const [members, setMembers] = useState<string[]>([]);
  const [agreement, setAgreement] = useState<Agreement | null>(initialAgreement);

  const handleTeamNameSubmit = (name: string) => {
    setTeamName(name);
    setStep(2);
  };

  const handleMembersSubmit = (memberList: string[]) => {
    setMembers(memberList);
    setStep(3);
  };

  const handleClausesSubmit = async (selectedClauses: string[]) => {
    // 로컬 스토리지에 저장하기 위해 임의의 데이터 구조 생성
    const newAgreement: Agreement = {
      id: Date.now(),
      team_name: teamName,
      members: members.map((m, index) => ({
        id: index + 1,
        name: m,
        agreed: false
      })),
      clauses: selectedClauses.map((c, index) => ({
        id: index + 1,
        content: c
      })),
      created_at: new Date().toISOString()
    };

    setAgreement(newAgreement);
    setStep(4);
  };

  const handleAllAgreed = (finalAgreement: Agreement) => {
    setAgreement(finalAgreement);
    setStep(5);
    localStorage.setItem('teamplayAgreement', JSON.stringify({ step: 5, agreement: finalAgreement }));
  };

  const handleReset = () => {
    setStep(0);
    setTeamName('');
    setMembers([]);
    setAgreement(null);
    localStorage.removeItem('teamplayAgreement');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFF4EF] via-[#FFF0E8] to-[#FFE9DD] flex items-center justify-center font-sans">
      <div className="w-full max-w-md bg-white h-[100dvh] sm:h-[800px] sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col relative">
        {/* Progress Bar */}
        <div className="w-full bg-gray-100 h-2">
          {step > 0 && step < 5 && (
            <div 
              className="bg-[#F55A2D] h-2 transition-all duration-500 ease-out"
              style={{ width: `${(step / 4) * 100}%` }}
            />
          )}
        </div>

        <div className="flex-1 overflow-y-auto">
          {step === 0 && (
            <Step0Intro onStart={() => setStep(1)} />
          )}
          {step === 1 && (
            <Step1TeamName 
              initialTeamName={teamName} 
              onNext={handleTeamNameSubmit} 
            />
          )}
          {step === 2 && (
            <Step2Members 
              initialMembers={members} 
              onNext={handleMembersSubmit} 
              onBack={() => setStep(1)}
            />
          )}
          {step === 3 && (
            <Step3Clauses 
              onNext={handleClausesSubmit} 
              onBack={() => setStep(2)}
            />
          )}
          {step === 4 && agreement && (
            <Step4Agree 
              agreement={agreement} 
              onAllAgreed={handleAllAgreed} 
            />
          )}
          {step === 5 && agreement && (
            <Step5Result 
              agreement={agreement} 
              onReset={handleReset} 
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
