import Image from "next/image";

const OffseasonWeather = () => {
  return (
    <div className="bg-border flex justify-center rounded-lg px-3 py-10 lg:py-15">
      <div className="flex flex-col items-center gap-3 lg:flex-row lg:gap-5 xl:gap-10">
        <div className="flex items-center gap-2.5 md:gap-5 lg:gap-2 xl:gap-5">
          <Image
            src="/image/offseason/offseason-weather.webp"
            alt=""
            width={80}
            height={80}
            className="size-16 shrink-0 object-contain sm:size-16 lg:size-20"
          />
          <div className="bg-muted/35 h-10 w-px shrink-0 md:h-16" />
          <div className="">
            <p className="text-sm font-bold md:text-base">
              비시즌으로 인해 경기장 날씨 정보를 제공하지 않습니다.
            </p>
            <p className="text-muted text-xs font-medium md:text-sm">
              시즌이 시작되면, 경기장별 날씨와 체감 지수를 확인할 수 있습니다.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OffseasonWeather;
