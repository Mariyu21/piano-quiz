type ProgressBarProps = {
  value: number;
  color?: "green" | "orange";
  className?: string;
};

export function ProgressBar({ value, color = "green", className = "" }: ProgressBarProps) {
  const fill = color === "green" ? "bg-accent" : "bg-orange-400";
  const track = "bg-progress-track";

  return (
    <div className={`h-2.5 overflow-hidden rounded-full ${track} ${className}`}>
      <div
        className={`h-full rounded-full transition-all duration-700 ${fill}`}
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  );
}
