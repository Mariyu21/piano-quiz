import { getPicoEmoji } from "@/lib/pico-progress";

type PicoAvatarProps = {
  level: number;
  size?: "md" | "lg";
};

const sizes = {
  md: "size-32 text-6xl",
  lg: "size-40 text-7xl",
};

export function PicoAvatar({ level, size = "md" }: PicoAvatarProps) {
  return (
    <div
      className={`flex items-center justify-center rounded-full border-4 border-amber-100 bg-white shadow-md shadow-amber-200/60 ${sizes[size]}`}
      aria-hidden
    >
      {getPicoEmoji(level)}
    </div>
  );
}
