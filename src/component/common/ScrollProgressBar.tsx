import type { ScrollProgressBarProps } from "@/types/common";

export function ScrollProgressBar({
  indicatorRef,
  onBarClick,
  trackClassName = "bg-track-bg",
  indicatorClassName = "w-1/4 bg-burgundy",
  className = "",
}: ScrollProgressBarProps) {
  return (
    <div className={className}>
      <div
        onClick={onBarClick}
        className={`relative h-[1px] w-full cursor-pointer ${trackClassName}`}
      >
        <div
          ref={indicatorRef}
          className={`absolute top-0 left-0 h-[1px] transition-all duration-300 ease-out ${indicatorClassName}`}
        />
      </div>
    </div>
  );
}
