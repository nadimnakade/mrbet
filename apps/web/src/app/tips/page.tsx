import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Today's Predictions",
  description: "Handpicked by our top-performing tipsters, updated daily.",
};

const SPORTS = [
  { name: "All", icon: "🎲", active: true },
  { name: "Football", icon: "⚽", active: false },
  { name: "Ice hockey", icon: "🏒", active: false },
  { name: "Tennis", icon: "🎾", active: false },
  { name: "Basketball", icon: "🏀", active: false },
  { name: "Trotting", icon: "🏇", active: false },
];

const MOCK_TIPS = [
  {
    id: "t1", sport: "FOOTBALL", league: "EPL", time: "Today 17:30",
    home: "Man City", away: "Arsenal",
    tipster: { name: "Nils Ek", avatar: "NE", winRate: 71 },
    pick: "Over 2.5 goals", confidence: 5,
    odds: [{ label: "1", value: "1.95" }, { label: "X", value: "3.60" }, { label: "2", value: "3.40" }],
    gated: false,
  },
  {
    id: "t2", sport: "ICE HOCKEY", league: "NHL", time: "Tomorrow 22:00",
    home: "Avalanche", away: "Oilers",
    tipster: { name: "Ida Norén", avatar: "IN", winRate: 68 },
    pick: "Over 6.5 goals", confidence: 5,
    odds: [{ label: "OVER", value: "1.88" }, { label: "UNDER", value: "1.95" }, { label: "BTTS", value: "1.30" }],
    gated: false,
  },
  {
    id: "t3", sport: "TENNIS", league: "ATP BASEL", time: "Today 16:30",
    home: "Ruud", away: "Rune",
    tipster: { name: "Oskar Lind", avatar: "OL", winRate: 64 },
    pick: "Rune 2-1 sets", confidence: 4,
    odds: [{ label: "RUNE", value: "1.72" }, { label: "2-1", value: "3.90" }, { label: "RUUD", value: "2.25" }],
    gated: false,
  },
  {
    id: "t4", sport: "FOOTBALL", league: "ALLSVENSKAN", time: "Today 19:00",
    home: "Djurgården", away: "Malmö FF",
    tipster: { name: "Sara Holm", avatar: "SH", winRate: 66 },
    pick: "Match Result 1", confidence: 4,
    odds: [],
    gated: true,
  },
  {
    id: "t5", sport: "TROTTING", league: "V75 SOLVALLA", time: "Saturday 16:20",
    home: "Race 4 — Solvalla", away: "",
    tipster: { name: "Elin Vass", avatar: "EV", winRate: 59 },
    pick: "Vinnare", confidence: 3,
    odds: [],
    gated: true,
  },
  {
    id: "t6", sport: "ICE HOCKEY", league: "SHL", time: "Today 19:00",
    home: "Frölunda", away: "Skellefteå",
    tipster: { name: "Ida Norén", avatar: "IN", winRate: 68 },
    pick: "Frölunda to win in 60", confidence: 3,
    odds: [],
    gated: true,
  },
  {
    id: "t7", sport: "BASKETBALL", league: "NBA", time: "Tomorrow 01:00",
    home: "Celtics", away: "Nuggets",
    tipster: { name: "Milo Berg", avatar: "MB", winRate: 62 },
    pick: "Nuggets +4.5", confidence: 3,
    odds: [{ label: "HOME", value: "1.80" }, { label: "+4.5", value: "1.90" }, { label: "AWAY", value: "2.05" }],
    gated: false,
  },
  {
    id: "t8", sport: "FOOTBALL", league: "EPL", time: "Tomorrow 15:00",
    home: "Brighton", away: "Newcastle",
    tipster: { name: "Nils Ek", avatar: "NE", winRate: 71 },
    pick: "Newcastle draw no bet", confidence: 3,
    odds: [{ label: "1", value: "2.60" }, { label: "X", value: "3.45" }, { label: "2", value: "2.65" }],
    gated: false,
  },
];

const SPOTLIGHT = [
  { name: "Nils Ek", handle: "@nilsek", avatar: "NE", tips: 142, winRate: 71 },
  { name: "Ida Norén", handle: "@idanoren", avatar: "IN", tips: 118, winRate: 68 },
  { name: "Sara Holm", handle: "@saraholm", avatar: "SH", tips: 204, winRate: 66 },
];

function ConfidenceDots({ count, max = 5 }: { count: number; max?: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: max }).map((_, i) => (
        <span key={i} className={`confidence-dot ${i < count ? "filled" : "empty"}`} />
      ))}
    </div>
  );
}

function Avatar({ initials, size = "sm" }: { initials: string; size?: "sm" | "md" }) {
  const sizes = { sm: "w-7 h-7 text-[10px]", md: "w-10 h-10 text-sm" };
  return (
    <div className={`${sizes[size]} rounded-full flex items-center justify-center font-bold shrink-0`} style={{ background: 'rgba(0, 212, 160, 0.15)', color: '#00d4a0' }}>
      {initials}
    </div>
  );
}

function TipCard({ tip }: { tip: typeof MOCK_TIPS[0] }) {
  if (tip.gated) {
    return (
      <div className="card overflow-hidden" style={{ background: 'linear-gradient(135deg, #1a1040, #111b27)' }}>
        <div className="p-4 relative">
          <div className="flex items-center gap-2 mb-3">
            <span className="sport-badge !text-[9px] !px-2 !py-0.5">
              {tip.sport === "FOOTBALL" && "⚽"} {tip.sport === "ICE HOCKEY" && "🏒"} {tip.sport === "TENNIS" && "🎾"} {tip.sport === "TROTTING" && "🏇"} {tip.sport === "BASKETBALL" && "🏀"}
              {tip.sport}
            </span>
            <span className="sport-badge-inactive !text-[9px] !px-2 !py-0.5">{tip.league}</span>
            <span className="text-[10px] text-surface-600 ml-auto">{tip.time}</span>
          </div>
          <div className="flex items-center justify-between mb-4">
            <span className="font-display font-bold text-sm uppercase">{tip.home}</span>
            {tip.away && <span className="text-xs text-surface-600">vs</span>}
            {tip.away && <span className="font-display font-bold text-sm uppercase">{tip.away}</span>}
          </div>
          <div className="opacity-30 blur-[2px]">
            <p className="text-[10px] text-surface-600 uppercase">The Pick</p>
            <p className="text-sm font-semibold">{tip.pick}</p>
          </div>
        </div>
        <div className="p-5 text-center">
          <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-3">🔒</div>
          <p className="text-sm font-semibold mb-3">Sign up free to unlock this pick</p>
          <button className="btn-brand !text-xs !px-4 !py-2 !rounded-lg">Unlock free</button>
        </div>
      </div>
    );
  }

  return (
    <div className="card p-4">
      <div className="flex items-center gap-2 mb-3">
        <span className="sport-badge !text-[9px] !px-2 !py-0.5">
          {tip.sport === "FOOTBALL" && "⚽"} {tip.sport === "ICE HOCKEY" && "🏒"} {tip.sport === "TENNIS" && "🎾"} {tip.sport === "BASKETBALL" && "🏀"}
          {tip.sport}
        </span>
        <span className="sport-badge-inactive !text-[9px] !px-2 !py-0.5">{tip.league}</span>
        <span className="text-[10px] text-surface-600 ml-auto">{tip.time}</span>
      </div>
      <div className="flex items-center justify-between mb-3">
        <span className="font-display font-bold text-sm uppercase">{tip.home}</span>
        {tip.away && <span className="text-xs text-surface-600">vs</span>}
        {tip.away && <span className="font-display font-bold text-sm uppercase">{tip.away}</span>}
      </div>

      <div className="flex items-center gap-2 mb-2 text-xs text-surface-600">
        <Avatar initials={tip.tipster.avatar} size="sm" />
        <span>{tip.tipster.name}</span>
        <span className="ml-auto text-brand-500">›</span>
      </div>

      <div className="mb-3">
        <p className="text-[10px] text-surface-600 uppercase tracking-wider mb-0.5">The Pick</p>
        <p className="text-sm font-semibold">{tip.pick}</p>
        <div className="flex items-center gap-2 mt-1">
          <ConfidenceDots count={tip.confidence} />
          <span className="text-[10px] text-surface-600">Confidence {tip.confidence}/5</span>
        </div>
      </div>

      {tip.odds.length > 0 && (
        <div className="flex gap-2 mb-3">
          {tip.odds.map((o) => (
            <div key={o.label} className="odds-btn flex-1 text-center">
              <p className="text-[9px] text-surface-600">{o.label}</p>
              <p className="text-sm font-bold">{o.value}</p>
            </div>
          ))}
        </div>
      )}

      <a href="#" className="text-xs font-semibold text-brand-500 hover:text-brand-400">Why this pick</a>
    </div>
  );
}

export default function TipsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-start justify-between mb-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse" />
            <span className="sport-badge !text-[9px] !px-2 !py-0.5">LIVE BOARD</span>
          </div>
          <h1 className="font-display font-black text-4xl md:text-5xl uppercase tracking-tight">Today&apos;s Predictions</h1>
          <p className="text-surface-600 mt-2">Handpicked by our top-performing tipsters, updated daily.</p>
          <p className="text-[11px] text-surface-600 mt-1">Updated 2 hours ago · 34 tips today</p>
        </div>
        <div className="hidden sm:flex items-center gap-4 text-right">
          <div>
            <p className="text-2xl font-display font-black">34</p>
            <p className="text-[10px] text-surface-600 uppercase tracking-wider">Tips today</p>
          </div>
          <div>
            <p className="text-2xl font-display font-black text-brand-500">4 200</p>
            <p className="text-[10px] text-surface-600 uppercase tracking-wider">This week</p>
          </div>
        </div>
      </div>

      {/* Sport filter */}
      <div className="flex items-center gap-2 mb-4 overflow-x-auto scrollbar-hide">
        {SPORTS.map((s) => (
          <button key={s.name} className={`filter-chip flex items-center gap-1.5 shrink-0 ${s.active ? "active" : ""}`}>
            <span>{s.icon}</span> {s.name}
          </button>
        ))}
      </div>

      {/* Sub filters */}
      <div className="flex items-center gap-3 mb-8 flex-wrap">
        <select className="filter-chip text-xs">
          <option>All leagues</option>
          <option>EPL</option>
          <option>Allsvenskan</option>
          <option>SHL</option>
        </select>
        <label className="flex items-center gap-2 text-xs text-surface-600 cursor-pointer">
          <input type="checkbox" className="accent-[#00d4a0]" /> Free tips only
        </label>
        <div className="ml-auto flex gap-2">
          <button className="filter-chip active text-xs">Most confident</button>
          <button className="filter-chip text-xs">Soonest kickoff</button>
          <button className="filter-chip text-xs">Most followed</button>
        </div>
      </div>

      <p className="text-[11px] text-surface-600 mb-6">8 predictions · 5 free · 4 gated</p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Tips grid */}
        <div className="lg:col-span-2">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {MOCK_TIPS.map((tip) => (
              <TipCard key={tip.id} tip={tip} />
            ))}
          </div>

          {/* CTA Banner */}
          <div className="mt-8 card p-8 text-center" style={{ background: 'linear-gradient(135deg, #1a1040, #111b27)' }}>
            <h3 className="font-display font-black text-2xl uppercase tracking-tight mb-2">Unlock every pick, every day</h3>
            <p className="text-sm text-surface-600 mb-4">Free account, no card. 34 picks waiting today, 14 of them gated.</p>
            <div className="flex items-center justify-center gap-3">
              <button className="btn-brand !text-sm">Sign up free</button>
              <span className="text-sm text-surface-600">Already a member? <a href="#" className="text-brand-500">Log in</a></span>
            </div>
          </div>

          <div className="mt-6 text-center">
            <button className="filter-chip">Show more tips ›</button>
          </div>
        </div>

        {/* Sidebar */}
        <div className="hidden lg:block">
          <div className="card p-4 mb-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-sm">Tipster Spotlight</h3>
              <a href="/tipsters" className="text-[10px] text-brand-500 font-semibold">All</a>
            </div>
            {SPOTLIGHT.map((t) => (
              <div key={t.name} className="flex items-center gap-3 py-3 border-t border-white/[0.06] first:border-0">
                <Avatar initials={t.avatar} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-[10px] text-surface-600">{t.handle} · {t.tips} tips</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-brand-500">{t.winRate}%</p>
                  <p className="text-[9px] text-surface-600">win rate</p>
                </div>
                <button className="btn-brand !text-[10px] !px-2 !py-1 !rounded-md">Follow</button>
              </div>
            ))}
            <p className="text-[9px] text-surface-600 mt-3 text-center">Spotlight follows your sport filter.</p>
          </div>

          <div className="card p-4">
            <h3 className="font-semibold text-sm mb-3">Board Today</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-surface-600">Tips posted</span><span className="font-semibold">34</span></div>
              <div className="flex justify-between"><span className="text-surface-600">Free to read</span><span className="font-semibold text-brand-500">20</span></div>
              <div className="flex justify-between"><span className="text-surface-600">Gated picks</span><span className="font-semibold">14</span></div>
              <div className="flex justify-between border-t border-white/[0.06] pt-2"><span className="text-surface-600">Avg. tipster win rate</span><span className="font-semibold text-brand-500">65%</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
