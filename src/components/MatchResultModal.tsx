import { Trophy, X } from "lucide-react";

type Props = {
  open: boolean;
  onClose: () => void;
  result: "win" | "loss" | "draw";
  rating?: number;
  delta?: number;
  time?: string;
};

export function MatchResultModal({ open, onClose, result, rating = 1842, delta = 24, time = "04:12" }: Props) {
  if (!open) return null;
  const titles = { win: "Victory!", loss: "Defeated", draw: "Draw" };
  const colors = {
    win: "var(--neon-green)",
    loss: "var(--destructive)",
    draw: "var(--neon-purple)",
  } as const;

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-background/70 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-md rounded-2xl bg-card border border-border shadow-card overflow-hidden">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 h-8 w-8 grid place-items-center rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary"
          aria-label="Close"
        >
          <X size={16} />
        </button>
        <div
          className="h-32 grid place-items-center"
          style={{ background: `radial-gradient(closest-side, color-mix(in oklab, ${colors[result]} 35%, transparent), transparent 70%)` }}
        >
          <Trophy size={56} style={{ color: colors[result] }} className="drop-shadow-[0_0_20px_currentColor]" />
        </div>
        <div className="p-6 text-center">
          <h2 className="text-3xl font-bold tracking-tight" style={{ color: colors[result] }}>
            {titles[result]}
          </h2>
          <p className="text-sm text-muted-foreground mt-1">Match completed in {time}</p>
          <div className="mt-6 grid grid-cols-3 gap-3">
            <Stat label="Rating" value={rating.toString()} />
            <Stat label="Change" value={`${delta > 0 ? "+" : ""}${delta}`} accent={delta >= 0 ? "var(--neon-green)" : "var(--destructive)"} />
            <Stat label="Streak" value="3W" />
          </div>
          <div className="mt-6 flex gap-2">
            <button className="flex-1 h-10 rounded-md border border-border hover:bg-secondary text-sm font-medium" onClick={onClose}>
              Review
            </button>
            <button className="flex-1 h-10 rounded-md bg-gradient-primary text-sm font-semibold text-primary-foreground glow-blue">
              Find next match
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value, accent }: { label: string; value: string; accent?: string }) {
  return (
    <div className="rounded-lg bg-secondary/60 border border-border p-3">
      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="text-lg font-bold mt-1" style={{ color: accent }}>{value}</div>
    </div>
  );
}
