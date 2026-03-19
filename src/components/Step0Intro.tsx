interface Step0IntroProps {
  onStart: () => void;
}

export default function Step0Intro({ onStart }: Step0IntroProps) {
  return (
    <div className="flex h-full flex-col px-6 pt-8 pb-8 sm:px-8 sm:pt-9 sm:pb-8">
      <div className="space-y-4">
        <h1 className="text-[2.1rem] sm:text-4xl font-black text-[#F55A2D] leading-tight tracking-tight">
          팀플 평화 협정서 만들기
        </h1>
        <p className="text-[15px] leading-relaxed text-gray-600">
          팀 규칙을 정하고 모두의 동의를 받아 협정서를 완성해보세요.
        </p>
      </div>

      <button
        onClick={onStart}
        className="w-full mt-auto py-4 text-xl font-bold rounded-2xl text-white bg-[#F55A2D] hover:bg-[#E14F25] shadow-lg shadow-[#F55A2D]/25 transition-all"
      >
        시작하기
      </button>
    </div>
  );
}
