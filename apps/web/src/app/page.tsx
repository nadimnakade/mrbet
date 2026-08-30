export const dynamic = "force-dynamic";

// ─── Mock Data ────────────────────────────────────────────────────────────────
const MOCK_TIPS = [
  {
    id: "mock-1",
    tipster: { name: "Nils Ek", handle: "@nilsek", winRate: 71, avatar: "NE" },
    fixture: { homeTeam: "Arsenal", awayTeam: "Liverpool", kickoff: "2026-09-01T20:45:00Z", league: "EPL", sport: "FOOTBALL" },
    market: "Over 2.5 goals",
    selection: "OVER 2.5",
    odds: { over: 1.85, under: 2.05 },
    confidence: 5,
    comment: "Arsenal have scored 2+ goals in 8 of their last 10 home games.",
    gated: false,
  },
  {
    id: "mock-2",
    tipster: { name: "Ida Norén", handle: "@idanoren", winRate: 68, avatar: "IN" },
    fixture: { homeTeam: "Frölunda", awayTeam: "Skellefteå", kickoff: "2026-09-01T19:00:00Z", league: "SHL", sport: "ICE HOCKEY" },
    market: "Frölunda to win in 60",
    selection: "FRÖLUNDA",
    odds: { home: 2.10, draw: 4.40, away: 0 },
    confidence: 3,
    comment: "Frölunda are 6-1 at home this season.",
    gated: false,
  },
  {
    id: "mock-3",
    tipster: { name: "Oskar Lind", handle: "@osklind", winRate: 64, avatar: "OL" },
    fixture: { homeTeam: "Ruud", awayTeam: "Rune", kickoff: "2026-09-01T18:00:00Z", league: "ATP BASEL", sport: "TENNIS" },
    market: "Rune 2-1 sets",
    selection: "RUNE 2-1",
    odds: { rune: 1.72, ruud: 2.25 },
    confidence: 4,
    comment: null,
    gated: false,
  },
  {
    id: "mock-4",
    tipster: { name: "Sara Holm", handle: "@saraholm", winRate: 66, avatar: "SH" },
    fixture: { homeTeam: "Djurgården", awayTeam: "Malmö FF", kickoff: "2026-09-02T19:00:00Z", league: "ALLSVENSKAN", sport: "FOOTBALL" },
    market: "Match Result",
    selection: "1",
    odds: { home: 2.15, draw: 3.40, away: 2.90 },
    confidence: 4,
    comment: null,
    gated: true,
  },
];

const MOCK_TIPSTERS = [
  { rank: 1, name: "Nils Ek", handle: "@nilsek", avatar: "NE", winRate: 71, tips: 142, sport: "FOOTBALL", market: "OVER/UNDER GOALS", streak: 5, postingFrequency: "posts daily", followed: false },
  { rank: 2, name: "Ida Norén", handle: "@idanoren", avatar: "IN", winRate: 68, tips: 118, sport: "ICE HOCKEY", market: "MATCH WINNER (1X2)", streak: 3, postingFrequency: "posts daily", followed: false },
  { rank: 3, name: "Sara Holm", handle: "@saraholm", avatar: "SH", winRate: 66, tips: 204, sport: "FOOTBALL", market: "BOTH TEAMS TO SCORE", streak: 0, postingFrequency: "posts daily", followed: false },
  { rank: 4, name: "Oskar Lind", handle: "@osklind", avatar: "OL", winRate: 64, tips: 97, sport: "TENNIS", market: "CORRECT SCORE", streak: 7, postingFrequency: "posts weekly", followed: false, rising: true },
  { rank: 5, name: "Milo Berg", handle: "@miloberg", avatar: "MB", winRate: 62, tips: 156, sport: "BASKETBALL", market: "OVER/UNDER GOALS", streak: 0, postingFrequency: "posts daily", followed: false },
];

const MOCK_OPERATORS = [
  { rank: 1, name: "Bookmaker One", score: 4.6, tag: "#1 IN BEST SPORTSBOOKS", subtag: "SWEDISH LICENCE", desc: "Best odds on football across the top five leagues.", slug: "unibet" },
  { rank: 2, name: "Bookmaker Two", score: 4.4, tag: null, subtag: null, desc: "Deepest live markets and the fastest payouts we measured.", slug: "leovegas" },
  { rank: 3, name: "Bookmaker Three", score: 4.2, tag: null, subtag: null, desc: "Strongest coverage of SHL and Swedish trotting.", slug: "bet365" },
];

// ─── Sport Icons ──────────────────────────────────────────────────────────────
const SPORTS = [
  { name: "Football", icon: "⚽", active: true },
  { name: "Ice hockey", icon: "🏒", active: false },
  { name: "Tennis", icon: "🎾", active: false },
  { name: "Basketball", icon: "🏀", active: false },
  { name: "Trotting", icon: "🏇", active: false },
  { name: "More", icon: "+", active: false },
];

// ─── Components ───────────────────────────────────────────────────────────────

function ConfidenceDots({ count, max = 5 }: { count: number; max?: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: max }).map((_, i) => (
        <span key={i} className={`confidence-dot ${i < count ? "filled" : "empty"}`} />
      ))}
    </div>
  );
}

function SportBadge({ sport }: { sport: string }) {
  return (
    <span className="sport-badge">
      {sport === "FOOTBALL" && "⚽"} {sport === "ICE HOCKEY" && "🏒"} {sport === "TENNIS" && "🎾"} {sport === "BASKETBALL" && "🏀"}
      {sport}
    </span>
  );
}

function Avatar({ initials, size = "md" }: { initials: string; size?: "sm" | "md" | "lg" }) {
  const sizes = { sm: "w-7 h-7 text-[10px]", md: "w-10 h-10 text-sm", lg: "w-14 h-14 text-lg" };
  return (
    <div className={`${sizes[size]} rounded-full flex items-center justify-center font-bold shrink-0`} style={{ background: 'rgba(0, 212, 160, 0.15)', color: '#00d4a0' }}>
      {initials}
    </div>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="relative overflow-hidden" style={{ background: 'linear-gradient(180deg, #0b1117 0%, #0f1923 100%)' }}>
      {/* Ambient glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full opacity-20" style={{ background: 'radial-gradient(circle, rgba(124,58,237,0.4), transparent 70%)' }} />
        <div className="absolute -bottom-20 -left-20 w-[400px] h-[400px] rounded-full opacity-15" style={{ background: 'radial-gradient(circle, rgba(0,212,160,0.3), transparent 70%)' }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Copy */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="sport-badge">⚡ FREE TIPS EVERY DAY</span>
            </div>

            <h1 className="font-display font-black text-5xl md:text-7xl uppercase leading-[0.95] tracking-tight mb-6">
              Know who to trust
              <br />
              <span className="gradient-text">before you bet.</span>
            </h1>

            <p className="text-lg text-surface-700 mb-8 max-w-md leading-relaxed">
              Real tipsters, real track records, and the best sportsbooks — all in one place.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mb-10">
              <a href="/tips" className="btn-brand !text-sm">
                🎯 See today&apos;s tips
              </a>
              <a href="/tipsters" className="btn-outline !text-sm">
                Meet the tipsters
              </a>
            </div>

            <div className="flex items-center gap-8">
              <div>
                <p className="text-2xl font-display font-black text-white">12 000+</p>
                <p className="text-xs text-surface-600 uppercase tracking-wider">Followers</p>
              </div>
              <div>
                <p className="text-2xl font-display font-black text-brand-500">71%</p>
                <p className="text-xs text-surface-600 uppercase tracking-wider">Top win rate</p>
              </div>
              <div>
                <p className="text-2xl font-display font-black text-white">50+</p>
                <p className="text-xs text-surface-600 uppercase tracking-wider">Books compared</p>
              </div>
            </div>
          </div>

          {/* Right: Predictions Panel */}
          <div className="hidden lg:block">
            <PredictionsPanel />
          </div>
        </div>
      </div>
    </section>
  );
}

function PredictionsPanel() {
  return (
    <div className="card p-5 max-w-sm ml-auto">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display font-bold text-lg uppercase tracking-wider">Today&apos;s Predictions</h3>
        <span className="text-xs text-surface-600">2 tips</span>
      </div>

      {/* Tip 1 - visible */}
      <div className="mb-4">
        <div className="flex items-center gap-2 mb-2">
          <div className="flex items-center gap-1.5">
            <Avatar initials="NE" size="sm" />
            <span className="text-xs text-surface-700">Nils Ek · @nilsek</span>
          </div>
          <span className="ml-auto text-sm font-bold text-brand-500">71%</span>
          <span className="text-[10px] text-surface-600">win rate</span>
        </div>

        <div className="flex items-center gap-2 mb-2">
          <span className="sport-badge !text-[9px] !px-2 !py-0.5">⚽ FOOTBALL</span>
          <span className="sport-badge-inactive !text-[9px] !px-2 !py-0.5">EPL</span>
          <span className="text-[10px] text-surface-600 ml-auto">Today 20:45</span>
        </div>

        <div className="flex items-center justify-between mb-3">
          <span className="font-display font-bold text-base uppercase">Arsenal vs Liverpool</span>
        </div>

        <div className="mb-2">
          <p className="text-[10px] text-surface-600 uppercase tracking-wider mb-0.5">The Pick</p>
          <p className="text-sm font-semibold">Over 2.5 goals</p>
          <ConfidenceDots count={4} />
          <p className="text-[10px] text-surface-600 mt-1">Confidence 4/5</p>
        </div>

        <div className="flex gap-2">
          <div className="odds-btn flex-1 text-center">
            <p className="text-[9px] text-surface-600">OVER 2.5</p>
            <p className="text-sm font-bold">1.85</p>
          </div>
          <div className="odds-btn flex-1 text-center">
            <p className="text-[9px] text-surface-600">UNDER 2.5</p>
            <p className="text-sm font-bold">2.05</p>
          </div>
        </div>

        <div className="mt-3 flex items-center gap-2 text-xs text-surface-600">
          <Avatar initials="NE" size="sm" />
          <span>Nils Ek · 68% win rate</span>
          <span className="ml-auto text-brand-500">›</span>
        </div>
      </div>

      <div className="border-t border-white/[0.06] pt-4 mb-4">
        <div className="flex items-center gap-2 mb-2">
          <span className="sport-badge !text-[9px] !px-2 !py-0.5">🏒 ICE HOCKEY</span>
          <span className="sport-badge-inactive !text-[9px] !px-2 !py-0.5">SHL</span>
          <span className="text-[10px] text-surface-600 ml-auto">Today 19:00</span>
        </div>

        <div className="flex items-center justify-between mb-3">
          <span className="font-display font-bold text-base uppercase">Frölunda vs Skellefteå</span>
        </div>

        <div className="mb-2">
          <p className="text-[10px] text-surface-600 uppercase tracking-wider mb-0.5">The Pick</p>
          <p className="text-sm font-semibold">Frölunda to win in 60</p>
        </div>
      </div>

      {/* Gated content */}
      <div className="relative rounded-xl overflow-hidden" style={{ background: 'linear-gradient(135deg, #1a1040, #0f1923)' }}>
        <div className="p-6 text-center relative z-10">
          <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-3">
            🔒
          </div>
          <p className="text-sm font-semibold mb-3">Sign up free to unlock</p>
          <button className="btn-brand !text-xs !px-4 !py-2 !rounded-lg">Sign up free</button>
        </div>
      </div>
    </div>
  );
}

// ─── Today's Top Tips ─────────────────────────────────────────────────────────
function TopTips() {
  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="sport-badge !text-[9px] !px-2 !py-0.5">FREE EVERY DAY</span>
            </div>
            <h2 className="font-display font-black text-3xl uppercase tracking-tight">Today&apos;s Top Tips</h2>
          </div>
          <a href="/tips" className="text-sm font-semibold text-brand-500 hover:text-brand-400 transition-colors">
            Show more tips →
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          {MOCK_TIPS.filter(t => !t.gated).map((tip) => (
            <TipCard key={tip.id} tip={tip} />
          ))}
        </div>

        {/* Gated tip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <GatedTipCard tip={MOCK_TIPS.find(t => t.gated)!} />
        </div>
      </div>
    </section>
  );
}

function TipCard({ tip }: { tip: typeof MOCK_TIPS[0] }) {
  return (
    <div className="card p-4">
      <div className="flex items-center gap-2 mb-3">
        <span className="sport-badge !text-[9px] !px-2 !py-0.5">
          {tip.fixture.sport === "FOOTBALL" && "⚽"} {tip.fixture.sport === "ICE HOCKEY" && "🏒"} {tip.fixture.sport === "TENNIS" && "🎾"}
          {tip.fixture.sport}
        </span>
        <span className="sport-badge-inactive !text-[9px] !px-2 !py-0.5">{tip.fixture.league}</span>
        <span className="text-[10px] text-surface-600 ml-auto">Today {new Date(tip.fixture.kickoff).toLocaleTimeString("sv-SE", { hour: "2-digit", minute: "2-digit" })}</span>
      </div>

      <div className="flex items-center justify-between mb-3">
        <span className="font-display font-bold text-base uppercase">{tip.fixture.homeTeam}</span>
        <span className="text-xs text-surface-600">vs</span>
        <span className="font-display font-bold text-base uppercase">{tip.fixture.awayTeam}</span>
      </div>

      <div className="mb-3">
        <p className="text-[10px] text-surface-600 uppercase tracking-wider mb-0.5">The Pick</p>
        <p className="text-sm font-semibold">{tip.market}</p>
        <div className="flex items-center gap-2 mt-1">
          <ConfidenceDots count={tip.confidence} />
          <span className="text-[10px] text-surface-600">Confidence {tip.confidence}/5</span>
        </div>
      </div>

      <div className="flex gap-2 mb-3">
        {tip.odds.home !== undefined && (
          <>
            <div className="odds-btn flex-1 text-center">
              <p className="text-[9px] text-surface-600">1</p>
              <p className="text-sm font-bold">{tip.odds.home}</p>
            </div>
            <div className="odds-btn flex-1 text-center">
              <p className="text-[9px] text-surface-600">X</p>
              <p className="text-sm font-bold">{tip.odds.draw}</p>
            </div>
            <div className="odds-btn flex-1 text-center">
              <p className="text-[9px] text-surface-600">2</p>
              <p className="text-sm font-bold">{tip.odds.away}</p>
            </div>
          </>
        )}
        {tip.odds.over !== undefined && (
          <>
            <div className="odds-btn flex-1 text-center">
              <p className="text-[9px] text-surface-600">OVER 2.5</p>
              <p className="text-sm font-bold">{tip.odds.over}</p>
            </div>
            <div className="odds-btn flex-1 text-center">
              <p className="text-[9px] text-surface-600">UNDER 2.5</p>
              <p className="text-sm font-bold">{tip.odds.under}</p>
            </div>
          </>
        )}
      </div>

      <a href="#" className="text-xs font-semibold text-brand-500 hover:text-brand-400 transition-colors">
        Why this pick
      </a>

      <div className="mt-3 pt-3 border-t border-white/[0.06] flex items-center gap-2 text-xs text-surface-600">
        <Avatar initials={tip.tipster.avatar} size="sm" />
        <span>{tip.tipster.name} · {tip.tipster.winRate}% win rate</span>
        <span className="ml-auto text-brand-500">›</span>
      </div>
    </div>
  );
}

function GatedTipCard({ tip }: { tip: typeof MOCK_TIPS[0] }) {
  return (
    <div className="card overflow-hidden" style={{ background: 'linear-gradient(135deg, #1a1040, #111b27)' }}>
      <div className="p-4 relative">
        <div className="flex items-center gap-2 mb-3">
          <span className="sport-badge !text-[9px] !px-2 !py-0.5">
            {tip.fixture.sport === "FOOTBALL" && "⚽"} {tip.fixture.sport}
          </span>
          <span className="sport-badge-inactive !text-[9px] !px-2 !py-0.5">{tip.fixture.league}</span>
        </div>

        <div className="flex items-center justify-between mb-4">
          <span className="font-display font-bold text-base uppercase">{tip.fixture.homeTeam}</span>
          <span className="text-xs text-surface-600">vs</span>
          <span className="font-display font-bold text-base uppercase">{tip.fixture.awayTeam}</span>
        </div>

        {/* Locked content overlay */}
        <div className="relative">
          <div className="opacity-30 blur-[2px]">
            <p className="text-[10px] text-surface-600 uppercase tracking-wider">The Pick</p>
            <p className="text-sm font-semibold">Match Result</p>
          </div>
        </div>
      </div>

      <div className="p-6 text-center" style={{ background: 'linear-gradient(to top, #111b27, transparent)' }}>
        <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-3">
          🔒
        </div>
        <p className="text-sm font-semibold mb-3">Sign up free to unlock this pick</p>
        <button className="btn-brand !text-xs !px-4 !py-2 !rounded-lg">Unlock free</button>
      </div>
    </div>
  );
}

// ─── Sport Category Filter ────────────────────────────────────────────────────
function SportFilter() {
  return (
    <section className="py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 justify-center">
          {SPORTS.map((sport) => (
            <button
              key={sport.name}
              className={`flex flex-col items-center gap-1.5 px-4 py-3 rounded-xl transition-all ${
                sport.active
                  ? "bg-brand-500/15 text-brand-500 border border-brand-500/30"
                  : "bg-white/[0.03] text-surface-600 border border-white/[0.06] hover:bg-white/[0.06] hover:text-white"
              }`}
            >
              <span className="text-xl">{sport.icon}</span>
              <span className="text-[10px] font-medium uppercase tracking-wider">{sport.name}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Top Tipsters ─────────────────────────────────────────────────────────────
function TopTipsters() {
  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="font-display font-black text-3xl uppercase tracking-tight">Top Tipsters</h2>
            <p className="text-surface-600 text-sm mt-1">
              Ranked on verified win rate over settled tips. No self-reported numbers.
            </p>
          </div>
          <a href="/tipsters" className="text-sm font-semibold text-brand-500 hover:text-brand-400 transition-colors">
            View full leaderboard →
          </a>
        </div>

        <div className="space-y-2">
          {MOCK_TIPSTERS.map((tipster) => (
            <div key={tipster.rank} className="card p-4 flex items-center gap-4 hover:bg-surface-100/50 transition-all">
              <span className="font-display font-black text-xl text-surface-600 w-8 text-center">{tipster.rank}</span>
              <Avatar initials={tipster.avatar} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-sm">{tipster.name}</span>
                  {tipster.rising && (
                    <span className="text-[9px] uppercase tracking-wider font-bold px-1.5 py-0.5 rounded" style={{ background: 'rgba(0,212,160,0.15)', color: '#00d4a0' }}>↗ RISING TIPSTER</span>
                  )}
                </div>
                <p className="text-[11px] text-surface-600">{tipster.handle} · {tipster.tips} tips · {tipster.postingFrequency}</p>
              </div>

              <div className="hidden sm:flex items-center gap-3">
                <span className="sport-badge !text-[9px] !px-2 !py-0.5">{tipster.sport}</span>
                <span className="sport-badge-inactive !text-[9px] !px-2 !py-0.5">{tipster.market}</span>
              </div>

              {/* Form dots */}
              <div className="hidden md:flex gap-0.5">
                {[1, 1, 0, 1, 1, 1, 0, 1, 1, 1].slice(0, 10).map((w, i) => (
                  <span key={i} className={`form-dot ${w ? "won" : "lost"}`} />
                ))}
                <span className="text-[9px] text-surface-600 ml-1">Last 10</span>
              </div>

              <div className="text-right shrink-0">
                <p className="text-lg font-bold text-brand-500">{tipster.winRate}%</p>
                <p className="text-[10px] text-surface-600">win rate · {tipster.tips} tips</p>
              </div>

              <button className="btn-brand !text-xs !px-3 !py-1.5 !rounded-lg shrink-0">
                Follow
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Why MrBet ────────────────────────────────────────────────────────────────
function WhyMrBet() {
  const features = [
    { icon: "✅", title: "Verified track records", desc: "Every tipster's win rate is scored on settled tips only." },
    { icon: "🆓", title: "Free daily tips", desc: "Real calls across eight sports every morning, no paywall." },
    { icon: "⚖️", title: "Unbiased comparisons", desc: "We score sportsbooks on odds quality — nobody buys a rank." },
    { icon: "👥", title: "Active community", desc: "12 000+ followers debating the card before kick-off." },
  ];

  return (
    <section className="py-16" style={{ background: 'linear-gradient(180deg, #0b1117, #0f1923)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-display font-black text-3xl uppercase tracking-tight mb-8">Why Mr Bet</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((f) => (
            <div key={f.title} className="card p-6 text-center">
              <span className="text-3xl mb-3 block">{f.icon}</span>
              <h3 className="font-semibold text-sm mb-2">{f.title}</h3>
              <p className="text-xs text-surface-600 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Best Sportsbooks ─────────────────────────────────────────────────────────
function BestSportsbooks() {
  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-2">
          <p className="text-[10px] text-surface-600 uppercase tracking-wider">Independently ranked</p>
        </div>
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-display font-black text-3xl uppercase tracking-tight">Best Sportsbooks</h2>
          <a href="/betting-sidor" className="text-sm font-semibold text-brand-500 hover:text-brand-400 transition-colors">
            Compare all →
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {MOCK_OPERATORS.map((op) => (
            <div key={op.rank} className="card p-5">
              <div className="flex items-center gap-3 mb-4">
                <span className="font-display font-black text-xl text-surface-600">{op.rank}</span>
                <div className="w-10 h-10 rounded-lg bg-white/[0.05] flex items-center justify-center text-sm font-bold text-surface-700">
                  {op.name.charAt(op.name.length - 1)}
                </div>
                <div>
                  <h3 className="font-semibold text-sm">{op.name}</h3>
                </div>
              </div>

              {op.tag && (
                <div className="flex gap-2 mb-3">
                  <span className="sport-badge !text-[9px] !px-2 !py-0.5">{op.tag}</span>
                  {op.subtag && <span className="sport-badge-inactive !text-[9px] !px-2 !py-0.5">{op.subtag}</span>}
                </div>
              )}

              <p className="text-3xl font-display font-black text-brand-500 mb-1">{op.score}</p>
              <p className="text-[10px] text-surface-600 mb-3">/ 5 editorial score</p>
              <p className="text-xs text-surface-600 mb-4">{op.desc}</p>

              <button className="text-xs font-semibold text-brand-500 hover:text-brand-400 transition-colors">
                Read full review →
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function HomePage() {
  return (
    <>
      <Hero />
      <TopTips />
      <SportFilter />
      <TopTipsters />
      <WhyMrBet />
      <BestSportsbooks />
    </>
  );
}
