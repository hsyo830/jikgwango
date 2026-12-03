import { CalendarClock } from "lucide-react";

const OffseasonTodayGame = () => {
  return (
    <div className="bg-border flex justify-center rounded-lg py-5">
      <div className="flex items-center gap-3">
        <CalendarClock className="text-muted size-15" strokeWidth={1.2} />
        <div>
          <p className="font-bold">2026 시즌이 종료되었습니다.</p>
          <p className="text-muted">
            다음 시즌에도 직관GO와 함께 경기 일정, 구장 정보, 음식 부스까지 준비해 보세요.
          </p>
        </div>
      </div>
    </div>
  );
};

export default OffseasonTodayGame;
