import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Search, Crown, Medal, Award } from "lucide-react";

export const Route = createFileRoute("/leaderboard")({
  component: LeaderboardPage,
  head: () => ({
    meta: [
      { title: "Leaderboard — DevBattle" },
      { name: "description", content: "Top-ranked competitive coders in the DevBattle arena." },
    ],
  }),
});

type Row = { rank: number; name: string; rating: number; wins: number; losses: number; country: string };

const PLAYERS: Row[] = [
  { rank: 1, name: "NeoSyntax", rating: 2840, wins: 612, losses: 88, country: "🇯🇵" },
  { rank: 2, name: "ByteWolf", rating: 2712, wins: 540, losses: 102, country: "🇩🇪" },
  { rank: 3, name: "QuantumKai", rating: 2655, wins: 498, losses: 121, country: "🇺🇸" },
  { rank: 4, name: "ZeroCool", rating: 2401, wins: 410, losses: 144, country: "🇨🇦" },
  { rank: 5, name: "AsyncAva", rating: 2380, wins: 388, losses: 132, country: "🇬🇧" },
  { rank: 6, name: "Recursia", rating: 2298, wins: 360, losses: 150, country: "🇮🇳" },
  { rank: 7, name: "BinaryBee", rating: 2244, wins: 340, losses: 161, country: "🇧🇷" },
  { rank: 8, name: "PixelPawn", rating: 2189, wins: 322, losses: 170, country: "🇫🇷" },
  { rank: 9, name: "HeapHero", rating: 2120, wins: 305, losses: 178, country: "🇰🇷" },
  { rank: 10, name: "GreedyGus", rating: 2087, wins: 290, losses: 182, country: "🇪🇸" },
  { rank: 11, name: "YourHandle", rating: 1842, wins: 128, losses: 74, country: "🇺🇸" },
];

function LeaderboardPage() {
  const [q, setQ] = useState("");
  const [scope, setScope] = useState<"global" | "weekly">("global");

  const filtered = PLAYERS.filter((p) => p.name.toLowerCase().includes(q.toLowerCase()));
  const top3 = filtered.slice(0, 3);
  const rest = filtered.slice(3);

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-4xl font-bold tracking-tight">Leaderboard</h1>
          <p className="text-muted-foreground mt-1">The top minds in the arena.</p>
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search player"
              className="h-10 pl-9 pr-3 w-56 rounded-md bg-card/60 border border-border outline-none focus:border-[var(--neon-blue)] text-sm"
            />
          </div>
          <div className="inline-flex rounded-md border border-border bg-card/60 p-1">
            {(["global", "weekly"] as const).map((s) => (
              <button
                key={s}
                onClick={() => setScope(s)}
                className={`px-3 h-8 rounded text-xs font-medium capitalize transition ${
                  scope === s ? "bg-gradient-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Top 3 podium */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {top3.map((p, i) => (
          <PodiumCard key={p.name} player={p} place={i + 1} />
        ))}
      </div>

      {/* Table */}
      <div className="rounded-2xl border border-border bg-card/70 backdrop-blur shadow-card overflow-hidden">
        <div className="grid grid-cols-[80px_1fr_120px_100px_100px] px-5 py-3 text-[10px] uppercase tracking-wider text-muted-foreground border-b border-border">
          <div>Rank</div>
          <div>Player</div>
          <div className="text-right">Rating</div>
          <div className="text-right">Wins</div>
          <div className="text-right">Losses</div>
        </div>
        <ul>
          {rest.map((p) => {
            const me = p.name === "YourHandle";
            return (
              <li
                key={p.name}
                className={`grid grid-cols-[80px_1fr_120px_100px_100px] items-center px-5 py-3 border-b border-border last:border-0 hover:bg-secondary/40 transition ${
                  me ? "bg-[var(--neon-blue)]/10 border-l-2 border-l-[var(--neon-blue)]" : ""
                }`}
              >
                <div className="font-mono text-muted-foreground">#{p.rank}</div>
                <div className="flex items-center gap-3 min-w-0">
                  <div className="h-8 w-8 rounded-md bg-secondary grid place-items-center text-xs font-bold">
                    {p.name.slice(0, 2).toUpperCase()}
                  </div>
                  <span className="truncate font-medium">{p.name} {me && <span className="text-[10px] text-[var(--neon-blue)] ml-1">YOU</span>}</span>
                  <span className="text-sm">{p.country}</span>
                </div>
                <div className="text-right font-mono font-semibold">{p.rating}</div>
                <div className="text-right font-mono text-[var(--neon-green)]">{p.wins}</div>
                <div className="text-right font-mono text-destructive/80">{p.losses}</div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

function PodiumCard({ player, place }: { player: Row; place: number }) {
  const config = {
    1: { Icon: Crown, color: "var(--warning)", label: "Champion", scale: "md:scale-105" },
    2: { Icon: Medal, color: "var(--neon-blue)", label: "Runner-up", scale: "" },
    3: { Icon: Award, color: "var(--neon-purple)", label: "Third", scale: "" },
  }[place as 1 | 2 | 3];
  const { Icon, color, label, scale } = config;

  return (
    <div
      className={`relative rounded-2xl border bg-card/70 backdrop-blur shadow-card p-6 overflow-hidden ${scale}`}
      style={{ borderColor: `color-mix(in oklab, ${color} 50%, transparent)` }}
    >
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{ background: `radial-gradient(closest-side, ${color}, transparent 70%)` }}
      />
      <div className="relative flex items-center gap-4">
        <div
          className="h-14 w-14 rounded-xl grid place-items-center font-bold text-primary-foreground"
          style={{ background: `linear-gradient(135deg, ${color}, color-mix(in oklab, ${color} 50%, black))` }}
        >
          <Icon size={24} />
        </div>
        <div className="min-w-0">
          <div className="text-[10px] uppercase tracking-wider" style={{ color }}>
            #{place} · {label}
          </div>
          <div className="font-bold text-lg truncate">{player.name}</div>
          <div className="text-xs text-muted-foreground font-mono">
            ⚡ {player.rating} · {player.wins}W {player.losses}L
          </div>
        </div>
      </div>
    </div>
  );
}
