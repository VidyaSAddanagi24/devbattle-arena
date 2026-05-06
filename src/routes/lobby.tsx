import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Search, Swords, Users, Lock, Sparkles } from "lucide-react";

export const Route = createFileRoute("/lobby")({
  component: LobbyPage,
  head: () => ({
    meta: [
      { title: "Lobby — DevBattle" },
      { name: "description", content: "Find a match or create a private room in the DevBattle arena." },
    ],
  }),
});

function LobbyPage() {
  const [searching, setSearching] = useState(false);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (!searching) return;
    setElapsed(0);
    const t = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(t);
  }, [searching]);

  const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-muted-foreground">
          <Sparkles size={14} className="text-[var(--neon-purple)]" />
          Welcome back, challenger
        </div>
        <h1 className="mt-2 text-4xl md:text-5xl font-bold tracking-tight">
          Enter the <span className="text-gradient-primary">Arena</span>
        </h1>
        <p className="mt-2 text-muted-foreground">Queue up for a 1v1 ranked match or play with friends.</p>
      </div>

      <div className="grid lg:grid-cols-[1.2fr_1fr] gap-6">
        {/* Match panel */}
        <div className="rounded-2xl border border-border bg-card/70 backdrop-blur shadow-card p-8 grid-bg relative overflow-hidden">
          <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[var(--neon-blue)]/20 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[var(--neon-purple)]/20 blur-3xl" />
          <div className="relative">
            <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-muted-foreground">
              <Swords size={14} /> Ranked 1v1
            </div>
            <h2 className="mt-1 text-2xl font-bold">Quick Match</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Matched with players within ±100 rating. Avg. wait ~12s.
            </p>

            <div className="mt-8 grid place-items-center min-h-[200px]">
              {!searching ? (
                <button
                  onClick={() => setSearching(true)}
                  className="group relative h-20 w-20 rounded-full bg-gradient-primary text-primary-foreground glow-blue grid place-items-center hover:scale-105 transition"
                >
                  <Swords size={28} />
                  <span className="absolute -inset-2 rounded-full border border-[var(--neon-blue)]/40 animate-pulse-glow" />
                </button>
              ) : (
                <div className="flex flex-col items-center">
                  <div className="relative h-20 w-20 grid place-items-center">
                    <span className="absolute inset-0 rounded-full border-2 border-[var(--neon-blue)]/30" />
                    <span className="absolute inset-0 rounded-full border-t-2 border-[var(--neon-blue)] animate-spin" />
                    <Search size={22} className="text-[var(--neon-blue)]" />
                  </div>
                  <div className="mt-4 font-mono text-2xl tabular-nums">{fmt(elapsed)}</div>
                  <div className="text-xs text-muted-foreground typing-dots">searching for opponent</div>
                </div>
              )}
            </div>

            <div className="mt-6 flex justify-center">
              {!searching ? (
                <button
                  onClick={() => setSearching(true)}
                  className="h-11 px-8 rounded-md bg-gradient-primary text-sm font-semibold text-primary-foreground glow-blue"
                >
                  Find Match
                </button>
              ) : (
                <button
                  onClick={() => setSearching(false)}
                  className="h-11 px-8 rounded-md border border-border hover:bg-secondary text-sm font-medium"
                >
                  Cancel queue
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-6">
          {/* Player card */}
          <div className="rounded-2xl border border-border bg-card/70 backdrop-blur shadow-card p-6">
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 rounded-2xl bg-gradient-primary grid place-items-center text-xl font-bold text-primary-foreground glow-blue">
                YO
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-lg">YourHandle</span>
                  <span className="text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded-md border border-[var(--neon-blue)]/40 text-[var(--neon-blue)]">
                    Diamond II
                  </span>
                </div>
                <div className="text-xs text-muted-foreground">Top 4.2% globally</div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold font-mono">1842</div>
                <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Rating</div>
              </div>
            </div>
            <div className="mt-5 grid grid-cols-3 gap-2 text-center">
              <Stat label="Wins" value="128" tone="var(--neon-green)" />
              <Stat label="Losses" value="74" tone="var(--destructive)" />
              <Stat label="Streak" value="3W" tone="var(--neon-blue)" />
            </div>
          </div>

          {/* Private room */}
          <div className="rounded-2xl border border-border bg-card/70 backdrop-blur shadow-card p-6">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <Lock size={16} className="text-[var(--neon-purple)]" /> Private Room
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Battle a friend with a custom problem set.
            </p>
            <div className="mt-4 flex gap-2">
              <input
                placeholder="Enter room code"
                className="flex-1 h-10 rounded-md bg-background/60 border border-border px-3 text-sm outline-none focus:border-[var(--neon-blue)]"
              />
              <button className="h-10 px-4 rounded-md border border-border hover:bg-secondary text-sm font-medium">
                Join
              </button>
            </div>
            <button className="mt-3 w-full h-10 rounded-md bg-[var(--neon-purple)]/15 border border-[var(--neon-purple)]/40 text-[var(--neon-purple)] text-sm font-semibold hover:bg-[var(--neon-purple)]/25">
              <Users size={14} className="inline mr-1.5 -mt-0.5" /> Create new room
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value, tone }: { label: string; value: string; tone: string }) {
  return (
    <div className="rounded-lg bg-secondary/50 border border-border p-3">
      <div className="text-lg font-bold" style={{ color: tone }}>{value}</div>
      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</div>
    </div>
  );
}
