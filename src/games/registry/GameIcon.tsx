import {
  BookOpenCheck,
  Heart,
  Infinity as InfinityIcon,
  Shuffle,
  Timer,
  Zap,
  type LucideIcon,
} from 'lucide-react';

const GAME_ICON_MAP: Record<string, LucideIcon> = {
  BookOpenCheck,
  Timer,
  Heart,
  Infinity: InfinityIcon,
  Shuffle,
  Zap,
};

interface GameIconProps {
  name: string;
  color: string;
  size?: number;
}

export function GameIcon({ name, color, size = 22 }: GameIconProps) {
  const Icon = GAME_ICON_MAP[name] ?? BookOpenCheck;
  return (
    <span
      className="subject-icon-badge"
      style={{
        backgroundColor: `${color}1a`,
        color,
        borderColor: `${color}33`,
      }}
      aria-hidden="true"
    >
      <Icon size={size} strokeWidth={1.9} />
    </span>
  );
}
