// Standalone TSPS Fantasy Home Page (updated for public images & custom content)
// - No external npm modules
// - Uses /public images: /player1.png, /player2.png, /player3.png
// - Tailwind classes used for styling (assumes Tailwind in your app)

// Drop this file in your project as Home.jsx and render it at "/".

// Lightweight utility components (no imports)
const Button = ({ children, variant = "primary", className = "", ...props }) => {
  const base =
    "inline-flex items-center justify-center px-4 py-2 rounded-2xl text-sm font-semibold transition hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900";
  const styles =
    variant === "primary"
      ? "bg-gradient-to-r from-fuchsia-500 to-indigo-600 text-white"
      : variant === "light"
      ? "bg-white text-slate-900"
      : "bg-white/10 text-white border border-white/20";
  return (
    <button className={`${base} ${styles} ${className}`} {...props}>
      {children}
    </button>
  );
};

const Card = ({ title, children, className = "" }) => (
  <div className={`rounded-3xl border border-white/10 bg-white/5 ${className}`}>
    {title && (
      <div className="px-5 pt-5">
        <h3 className="text-white/90 font-semibold flex items-center gap-2">{title}</h3>
      </div>
    )}
    <div className="p-5 pt-4">{children}</div>
  </div>
);

// Tiny inline icons (SVGs)
const Icon = {
  Football: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="h-6 w-6" {...props}>
      <path strokeWidth="1.5" d="M12 2a10 10 0 100 20 10 10 0 000-20Z" />
      <path strokeWidth="1.5" d="M12 7l3 2-1 3h-4L8 9l4-2Zm-4 7l-2 3m12-3l2 3" />
    </svg>
  ),
  Trophy: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="h-5 w-5" {...props}>
      <path strokeWidth="1.5" d="M8 4h8v3a4 4 0 01-8 0V4Z" />
      <path strokeWidth="1.5" d="M6 7H4a2 2 0 002 2h1m10-2h2a2 2 0 01-2 2h-1" />
      <path strokeWidth="1.5" d="M9 13h6v2a3 3 0 01-3 3 3 3 0 01-3-3v-2Zm-2 8h10" />
    </svg>
  ),
  Users: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="h-5 w-5" {...props}>
      <path strokeWidth="1.5" d="M16 13a4 4 0 10-8 0m12 6a6 6 0 10-12 0" />
      <circle cx="18" cy="8" r="3" strokeWidth="1.5" />
    </svg>
  ),
  Crown: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="h-5 w-5" {...props}>
      <path strokeWidth="1.5" d="M3 18h18l-2-9-5 4-4-6-5 11Z" />
    </svg>
  ),
  Sparkles: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="h-5 w-5" {...props}>
      <path strokeWidth="1.5" d="M12 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2 2-5Zm7 11l1 2 2 1-2 1-1 2-1-2-2-1 2-1 1-2Z" />
    </svg>
  ),
  Shield: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="h-5 w-5" {...props}>
      <path strokeWidth="1.5" d="M12 3l8 3v6c0 5-3.6 7.7-8 9-4.4-1.3-8-4-8-9V6l8-3Z" />
    </svg>
  ),
  Star: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="h-5 w-5" {...props}>
      <path strokeWidth="1.5" d="M12 3l2.7 5.5L21 9l-4.5 4.2L17.5 21 12 17.8 6.5 21l1-7.8L3 9l6.3-.5L12 3Z" />
    </svg>
  ),
  Info: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="h-5 w-5" {...props}>
      <circle cx="12" cy="12" r="9" strokeWidth="1.5" />
      <path strokeWidth="1.5" d="M12 8h.01M11 11h2v6h-2z" />
    </svg>
  ),
};

// Players from public folder
const samplePlayers = [
  { name: "Idrees", role: "Midfielder", fixture: "GW1 (H)", img: "/player1.png" },,
  { name: "Hashir", role: "Defender", fixture: "GW1 (H)", img: "/player2.png" },
  { name: "Ethan", role: "Attacker", fixture: "GW1 (A)", img: "/player3.png" }
];

// Leaderboard: in this order
const leaderboard = [
  { team: "Mohammed", manager: "TSPS", gw: 88, total: 410, badge: 1 },
  { team: "Ibrahim", manager: "TSPS", gw: 82, total: 396, badge: 2 },
  { team: "Zaeem", manager: "TSPS", gw: 79, total: 389, badge: 3 },
  { team: "Basser Chaudry", manager: "TSPS", gw: 75, total: 380, badge: 4 },
  { team: "Akshaye Kumar", manager: "TSPS", gw: 72, total: 372, badge: 5 },
];

// Forfeits / info (from your brief)
const forfeits = [
  "Fantasy football league for the tournament.",
  "TSPS forfeits: choose a team for a gameweek, get points, climb up the leaderboard.",
  "This year I hope to continue for all year groups in secondary; it will be 6–7 a side.",
  "Introducing a fantasy football league hosted on a website, similar to FPL: choose a team for a game week, get points; losers forfeit.",
  "Tournament awards: Golden Boot, Goal of the Tournament, and Golden Glove. Plus an Antony spin challenge—open to student-suggested challenges.",
];

// Home component now accepts navigation props
export default function Home({ onCreateTeam, onLogin, onRegister }) {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Top Accent */}
      <div className="h-3 w-full bg-gradient-to-r from-fuchsia-500 via-cyan-400 to-indigo-600" />

      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur border-b border-white/10 bg-slate-950/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-fuchsia-500 to-indigo-600 shadow-md">
                <Icon.Football />
              </div>
              <div className="text-left">
                <p className="text-xl font-extrabold tracking-tight">TSPS Fantasy</p>
                <p className="text-xs text-white/60 -mt-1">School Premier League</p>
              </div>
            </div>

            <nav className="hidden md:flex items-center gap-6 text-sm">
              {["Home","Prizes","Scout","Injuries","Podcast","Help","Statistics","TSPS Challenge"].map((n) => (
                <a key={n} href="#" className="px-1 py-2 text-white/80 hover:text-white">
                  {n}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <Button variant="ghost" onClick={onLogin}>Log in</Button>
              <Button onClick={onRegister}>Register now</Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_60%_at_50%_10%,rgba(124,58,237,0.35),transparent),radial-gradient(50%_50%_at_10%_80%,rgba(6,182,212,0.25),transparent)]" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 pb-8 md:pt-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div>
              <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
                Register to Play <span className="text-fuchsia-400">TSPS Fantasy</span> Premier League
              </h1>
              <p className="mt-4 text-white/80 max-w-prose">
                With hundreds of classmates, TSPS Fantasy is the biggest school football game on campus. It’s
                <span className="font-semibold text-white"> FREE</span> to play and you can win <span className="font-semibold text-white">great prizes</span>!
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Button onClick={onLogin}>Create Team</Button>
                <Button variant="ghost" onClick={onLogin}>Join a League</Button>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4 text-sm text-white/80">
                <div className="flex items-center gap-2"><Icon.Trophy/> Weekly & Season Prizes</div>
                <div className="flex items-center gap-2"><Icon.Users/> Class & House Leagues</div>
                <div className="flex items-center gap-2"><Icon.Star/> Live Points & Bonus</div>
                <div className="flex items-center gap-2"><Icon.Shield/> Fair Play, TSPS Rules</div>
              </div>
            </div>

            {/* Cards */}
            <div className="grid gap-6">
              <Card title="Pick Your Squad">
                <div className="grid grid-cols-3 gap-4">
                  {samplePlayers.map((p) => (
                    <div key={p.name} className="relative rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 to-transparent p-3 shadow-inner">
                      <div className="aspect-[3/4] w-full overflow-hidden rounded-xl border border-white/10 bg-slate-800">
                        <img src={p.img} alt={p.name} className="h-full w-full object-cover" />
                      </div>
                      <div className="mt-3">
                        <p className="text-xs uppercase tracking-wide text-white/60">{p.role}</p>
                        <p className="font-semibold leading-tight">{p.name}</p>
                        <p className="text-xs text-white/60">{p.fixture}</p>
                      </div>
                      <div className="absolute -top-2 -right-2 rounded-full bg-fuchsia-600 px-2 py-1 text-[10px] font-bold shadow">TSPS</div>
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-sm text-white/70">Use your budget of <span className="font-semibold text-white">100m</span> to pick a squad of 15 TSPS players.</p>
              </Card>

              <div className="grid md:grid-cols-2 gap-6">
                <Card title={<span className="flex items-center gap-2"><Icon.Crown/> Live Leaderboard</span>}>
                  <div className="space-y-3">
                    {leaderboard.map((row) => (
                      <div key={row.team} className="rounded-2xl border border-white/10 bg-gradient-to-r from-white/10 to-transparent p-3 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="grid place-items-center h-8 w-8 rounded-full bg-gradient-to-br from-fuchsia-500 to-indigo-600 font-bold text-sm">
                            {row.badge}
                          </div>
                          <div>
                            <p className="font-semibold leading-tight">{row.team}</p>
                            <p className="text-xs text-white/60">{row.manager}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4 text-sm">
                          <div className="text-right"><div className="text-white/60 text-[10px]">GW</div><div className="font-bold">{row.gw}</div></div>
                          <div className="text-right"><div className="text-white/60 text-[10px]">TOTAL</div><div className="font-bold">{row.total}</div></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>

                <Card title={<span className="flex items-center gap-2"><Icon.Sparkles/> TSPS Forfeits & Info</span>}>
                  <ul className="space-y-2 text-sm text-white/80 list-disc pl-4">
                    {forfeits.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="border-t border-white/10 bg-slate-900/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <h2 className="text-center text-2xl font-bold">How TSPS Fantasy Works</h2>
          <p className="mt-2 text-center text-white/70">Choose your players, earn points, and climb the leaderboard.</p>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card title={<span className="flex items-center gap-2"><Icon.Shield/> 1) Pick Your Squad</span>}>
              <p className="text-white/80 text-sm">Draft 15 players from the TSPS player list using your 100m budget. Set your starting XI and choose a captain for double points.</p>
            </Card>
            <Card title={<span className="flex items-center gap-2"><Icon.Star/> 2) Score Points</span>}>
              <p className="text-white/80 text-sm">Points for goals, assists, clean sheets, saves, and more. TSPS bonus points and school-dictated forfeits keep things spicy.</p>
            </Card>
            <Card title={<span className="flex items-center gap-2"><Icon.Trophy/> 3) Win Prizes</span>}>
              <p className="text-white/80 text-sm">Compete in class leagues, house leagues, and the overall TSPS table. Weekly winners and season champions earn trophies & bragging rights.</p>
            </Card>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card title={<span className="flex items-center gap-2"><Icon.Info/> TSPS Scout Notes</span>}>
              <div className="text-white/80 text-sm space-y-2">
                <p>• Injury updates from PE staff and coaches.</p>
                <p>• Fixture difficulty ratings for inter-class matches.</p>
                <p>• Watchlist: rising stars from Year 9–13.</p>
              </div>
            </Card>
            <Card title={<span className="flex items-center gap-2"><Icon.Star/> Weekly TSPS Challenge</span>}>
              <div className="text-white/80 text-sm space-y-2">
                <p>Complete mini-challenges like "Bench Boosters" or "Rival Week" to unlock badges and bonus points.</p>
                <p>Leaderboards update live every matchday.</p>
              </div>
            </Card>
            <Card title={<span className="flex items-center gap-2"><Icon.Info/> Student Podcast</span>}>
              <div className="text-white/80 text-sm space-y-2">
                <p>Weekly student-hosted pods with tips, captain picks, and playful banter.</p>
                <p>Submit your hot takes and get featured!</p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="rounded-3xl border border-white/10 bg-gradient-to-r from-fuchsia-600/40 via-indigo-600/30 to-cyan-500/30 p-8 md:p-10 text-center">
            <h3 className="text-2xl font-bold">Ready to build your TSPS dream team?</h3>
            <p className="mt-2 text-white/80">Start free. Invite your classmates. Chase glory.</p>
            <div className="mt-6 flex justify-center gap-3">
              <Button variant="light" onClick={onCreateTeam}>Get Started</Button>
              <Button variant="ghost" onClick={onRegister}>View Rules</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 text-xs text-white/60 flex flex-col md:flex-row items-center justify-between gap-3">
          <p>© {new Date().getFullYear()} TSPS Fantasy. Made for the TSPS School League.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-white">Help</a>
            <a href="#" className="hover:text-white">Rules</a>
            <a href="#" className="hover:text-white">Privacy</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
