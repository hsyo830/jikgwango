import Image from "next/image";

import SeasonVideoButton from "./SeasonVideoButton";

const OffseasonTodayGame = () => {
  return (
    <div className="bg-border flex justify-center rounded-lg py-10 lg:py-15">
      <div className="flex flex-col items-center gap-3 lg:flex-row lg:gap-5 xl:gap-10">
        <div className="flex items-center gap-2.5 md:gap-5 lg:gap-2 xl:gap-5">
          <Image
            src="/image/offseason/offseason.webp"
            alt=""
            width={80}
            height={80}
            className="size-12 shrink-0 object-contain sm:size-16 lg:size-20"
          />
          <div className="bg-muted/35 h-10 w-px shrink-0 md:h-16" />
          <div>
            <p className="text-sm font-bold md:text-base">2026 시즌이 종료되었습니다.</p>
            <p className="text-muted max-w-53 text-xs font-medium md:max-w-60 md:text-sm">
              다음 시즌에도 직관GO와 함께 경기 일정, 구장 정보, 음식 부스까지 준비해 보세요.
            </p>
          </div>
        </div>
        <SeasonVideoButton />
      </div>
    </div>
  );
};

export default OffseasonTodayGame;
