type Props = {
  name: string;
  rating: number;
  rank?: string;
  align?: "left" | "right";
  accent?: "blue" | "purple";
  progress?: number; // 0-100
  passed?: number;
  total?: number;
  typing?: boolean;
};

export function PlayerCard({
  name,
  rating,
  rank = "Diamond",
  align = "left",
  accent = "blue",
  progress = 0,
  passed = 0,
  total = 0,
  typing,
}: Props) {
  const isRight = align === "right";
  const accentVar = accent === "blue" ? "var(--neon-blue)" : "var(--neon-purple)";

  return (
    <div
      className={`flex items-center gap-3 ${isRight ? "flex-row-reverse text-right" : ""} min-w-0`}
    >
      <div
        className="relative h-12 w-12 rounded-xl grid place-items-center font-bold text-primary-foreground shrink-0"
        style={{ background: `linear-gradient(135deg, ${accentVar}, color-mix(in oklab, ${accentVar} 50%, black))` }}
      >
        {name.slice(0, 2).toUpperCase()}
        <span className="absolute -bottom-1 -right-1 h-3.5 w-3.5 rounded-full bg-[var(--neon-green)] border-2 border-background" />
      </div>
      <div className="min-w-0 flex-1">
        <div className={`flex items-center gap-2 ${isRight ? "justify-end" : ""}`}>
          <span className="font-semibold truncate">{name}</span>
          <span
            className="text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded-md border"
            style={{ borderColor: `color-mix(in oklab, ${accentVar} 50%, transparent)`, color: accentVar }}
          >
            {rank}
          </span>
        </div>
        <div className={`text-xs text-muted-foreground flex items-center gap-2 ${isRight ? "justify-end" : ""}`}>
          <span>⚡ {rating}</span>
          {typing && (
            <span className="text-[var(--neon-green)] typing-dots">typing</span>
          )}
        </div>
        {total > 0 && (
          <div className={`mt-1.5 ${isRight ? "flex flex-col items-end" : ""}`}>
            <div className="h-1.5 w-full max-w-[180px] rounded-full bg-secondary overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{ width: `${progress}%`, background: accentVar, boxShadow: `0 0 12px ${accentVar}` }}
              />
            </div>
            <div className="text-[10px] mt-0.5 text-muted-foreground font-mono">
              {passed}/{total} passed
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
