import { CirclePlay, ExternalLink } from "lucide-react";

const SeasonVideoButton = () => {
  return (
    <a
      href="https://youtu.be/D5CgHmCs5gE?si=rESB3vGPRKsge9fG"
      target="_blank"
      rel="noopener noreferrer"
      className="bg-surface hover:border-brand hover:bg-warning-soft flex w-full items-center justify-center gap-2 rounded-full border border-gray-200 px-4 py-2 text-xs font-semibold shadow-sm transition-colors sm:w-fit sm:gap-3 sm:px-6 sm:text-sm"
    >
      <CirclePlay className="text-text-muted size-5 shrink-0 sm:size-6" />
      <span>시즌 중 서비스 사용 영상 보기</span>
      <ExternalLink className="size-3.5 shrink-0 sm:size-4" />
    </a>
  );
};

export default SeasonVideoButton;
