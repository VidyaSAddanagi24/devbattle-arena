import { Link } from "@tanstack/react-router";
import logo from "@/assets/logo.png";

export function AppNav() {
  const linkCls =
    "px-3 py-2 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground transition-colors";
  const activeCls = "text-foreground bg-secondary/60";

  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-background/70 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <img src={logo} alt="DevBattle" className="h-10 w-10 drop-shadow-[0_0_12px_rgba(80,140,255,0.5)]" />
          <div className="leading-tight">
            <div className="font-bold tracking-tight text-lg">
              Dev<span className="text-gradient-primary">Battle</span>
            </div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              Coding Arena
            </div>
          </div>
        </Link>

        <nav className="flex items-center gap-1">
          <Link to="/" className={linkCls} activeProps={{ className: `${linkCls} ${activeCls}` }} activeOptions={{ exact: true }}>
            Battle
          </Link>
          <Link to="/lobby" className={linkCls} activeProps={{ className: `${linkCls} ${activeCls}` }}>
            Lobby
          </Link>
          <Link to="/leaderboard" className={linkCls} activeProps={{ className: `${linkCls} ${activeCls}` }}>
            Leaderboard
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary/60 border border-border">
            <span className="h-2 w-2 rounded-full bg-[var(--neon-green)] animate-pulse" />
            <span className="text-xs text-muted-foreground">2,481 online</span>
          </div>
          <div className="h-9 w-9 rounded-full bg-gradient-primary grid place-items-center text-sm font-bold text-primary-foreground">
            YO
          </div>
        </div>
      </div>
    </header>
  );
}
