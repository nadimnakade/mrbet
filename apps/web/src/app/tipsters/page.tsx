import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Tipster Leaderboard",
  description: "Ranked by real results, updated after every match. No self-reported numbers.",
};

const SPORTS = [
  { name: "All", icon: "🎲", active: true },
  { name: "Football", icon: "⚽", active: false },
  { name: "Ice hockey", icon: "🏒", active: false },
  { name: "Tennis", icon: "🎾", active: false },
  { name: "Basketball", icon: "🏀", active: false },
  { name: "Trotting", icon: "🏇", active: false },
];

const MOCK_TIPSTERS = [
  { rank: 1, name: "Nils Ek", handle: "@nilsek", avatar: "NE", winRate: 71, tips: 142, sport: "FOOTBALL", market: "OVER/UNDER GOALS", postingFrequency: "posts daily", form: [1,1,0,1,1,1,0,1,1,1], rising: false },
  { rank: 2, name: "Ida Norén", handle: "@idanoren", avatar: "IN", winRate: 68, tips: 118, sport: "ICE HOCKEY", market: "MATCH WINNER (1X2)", postingFrequency: "posts daily", form: [1,1,1,0,1,1,0,0,1,1], rising: true },
  { rank: 3, name: "Sara Holm", handle: "@saraholm", avatar: "SH", winRate: 66, tips: 204, sport: "FOOTBALL", market: "BOTH TEAMS TO SCORE", postingFrequency: "posts daily", form: [1,0,1,1,1,0,1,1,1,0], rising: false },
  { rank: 4, name: "Oskar Lind", handle: "@osklind", avatar: "OL", winRate: 64, tips: 97, sport: "TENNIS", market: "CORRECT SCORE", postingFrequency: "posts weekly", form: [1,1,0,1,1,1,1,0,1,0], rising: true },
  { rank: 5, name: "Milo Berg", handle: "@miloberg", avatar: "MB", winRate: 62, tips: 156, sport: "BASKETBALL", market: "OVER/UNDER GOALS", postingFrequency: "posts daily", form: [1,1,1,0,0,1,1,1,0,1], rising: false },
  { rank: 6, name: "Elin Vass", handle: "@elinvass", avatar: "EV", winRate: 59, tips: 88, sport: "TROTTING", market: "MATCH WINNER (1X2)", postingFrequency: "posts weekly", form: [1,0,1,0,1,1,0,1,1,0], rising: true },
  { rank: 7, name: "Johan Rask", handle: "@johanrask", avatar: "JR", winRate: 57, tips: 61, sport: "FOOTBALL", market: "CORRECT SCORE", postingFrequency: "posts weekly", form: [0,1,1,0,1,1,0,1,0,1], rising: false },
  { rank: 8, name: "Alva Sten", handle: "@alvasten", avatar: "AS", winRate: 55, tips: 73, sport: "ICE HOCKEY", market: "OVER/UNDER GOALS", postingFrequency: "posts weekly", form: [1,0,0,1,1,0,1,1,0,1], rising: false },
  { rank: 9, name: "Petter Ohl", handle: "@petterohl", avatar: "PO", winRate: 54, tips: 52, sport: "TENNIS", market: "BOTH TEAMS TO SCORE", postingFrequency: "posts weekly", form: [0,1,1,1,0,1,0,1,1,0], rising: false },
];

function Avatar({ initials, size = "md" }: { initials: string; size?: "sm" | "md" | "lg" }) {
  const sizes = { sm: "w-7 h-7 text-[10px]", md: "w-10 h-10 text-sm", lg: "w-16 h-16 text-xl" };
  return (
    <div className={`${sizes[size]} rounded-full flex items-center justify-center font-bold shrink-0`} style={{ background: 'rgba(0, 212, 160, 0.15)', color: '#00d4a0' }}>
      {initials}
    </div>
  );
}

function FormDots({ form }: { form: number[] }) {
  return (
    <div className="flex gap-0.5">
      {form.map((w, i) => (
        <span key={i} className={`form-dot ${w ? "won" : "lost"}`} />
      ))}
    </div>
  );
}

function Podium({ tipster, position }: { tipster: typeof MOCK_TIPSTERS[0]; position: 1 | 2 | 3 }) {
  const heights = { 1: "h-56", 2: "h-44", 3: "h-44" };
  const order = position === 2 ? "order-1" : position === 1 ? "order-2" : "order-3";
  const rankColors: Record<number, string> = { 1: "#f59e0b", 2: "#8892a0", 3: "#cd7f32" };

  return (
    <div className={`flex flex-col items-center ${order} ${position === 1 ? "order-2" : position === 2 ? "order-1" : "order-3"}`}>
      <div className={`card ${heights[position]} w-full flex flex-col items-center justify-end p-4 pb-0 relative ${position === 1 ? "border-brand-500/30" : ""}`}>
        {/* Rank circle */}
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-[#0b1117]"
          style={{ background: rankColors[position] }}>
          {position}
        </div>

        <Avatar initials={tipster.avatar} size="lg" />
        <h3 className="font-display font-black text-sm uppercase mt-2 text-center">{tipster.name}</h3>
        <p className="text-[10px] text-surface-600">{tipster.handle}</p>
        <p className="text-3xl font-display font-black text-brand-500 mt-2">{tipster.winRate}%</p>
        <p className="text-[10px] text-surface-600 mb-2">win rate · {tipster.tips} tips</p>

        <div className="flex gap-1 mb-3">
          <span className="sport-badge !text-[8px] !px-1.5 !py-0.5">{tipster.sport}</span>
          <span className="sport-badge-inactive !text-[8px] !px-1.5 !py-0.5">{tipster.market}</span>
        </div>
      </div>
      <button className="btn-brand !text-xs !px-6 !py-2 !rounded-lg mt-3 w-full">Follow</button>
    </div>
  );
}

export default function TipstersPage() {
  const top3 = MOCK_TIPSTERS.slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-500" />
          <span className="sport-badge !text-[9px] !px-2 !py-0.5">VERIFIED TRACK RECORDS</span>
        </div>
        <h1 className="font-display font-black text-4xl md:text-5xl uppercase tracking-tight">Tipster Leaderboard</h1>
        <p className="text-surface-600 mt-2">Ranked by real results, updated after every match. No self-reported numbers.</p>

        {/* Time period filter */}
        <div className="flex gap-2 mt-4">
          <button className="filter-chip text-xs">This week</button>
          <button className="filter-chip active text-xs">This month</button>
          <button className="filter-chip text-xs">All time</button>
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
          <option>All markets</option>
          <option>Over/Under</option>
          <option>Match Winner</option>
        </select>
        <button className="filter-chip active text-xs">All cadences</button>
        <button className="filter-chip text-xs">Posts daily</button>
        <button className="filter-chip text-xs">Posts weekly</button>
        <label className="flex items-center gap-2 text-xs text-surface-600 cursor-pointer">
          <input type="checkbox" className="accent-[#00d4a0]" defaultChecked /> 50+ tips only
        </label>
        <div className="ml-auto">
          <select className="filter-chip text-xs">
            <option>Win rate</option>
            <option>ROI</option>
            <option>Profit</option>
          </select>
        </div>
      </div>

      <p className="text-[11px] text-surface-600 mb-8">9 tipsters · this month · ranked by win rate · 50+ settled tips</p>

      {/* Podium */}
      <div className="grid grid-cols-3 gap-4 mb-12 max-w-3xl mx-auto">
        <Podium tipster={top3[1]} position={2} />
        <Podium tipster={top3[0]} position={1} />
        <Podium tipster={top3[2]} position={3} />
      </div>

      {/* Full Ranking */}
      <div className="mb-6 flex items-center justify-between">
        <h2 className="font-display font-black text-2xl uppercase tracking-tight">Full Ranking</h2>
        <p className="text-[10px] text-surface-600">Headline stat follows your &quot;rank by&quot; choice</p>
      </div>

      <div className="space-y-2">
        {MOCK_TIPSTERS.map((tipster) => (
          <div key={tipster.rank} className="card p-4 flex items-center gap-4 hover:bg-surface-100/50 transition-all">
            <span className="font-display font-black text-lg text-surface-600 w-6 text-center">{tipster.rank}</span>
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

            <div className="hidden md:flex items-center gap-3">
              <span className="sport-badge !text-[9px] !px-2 !py-0.5">{tipster.sport}</span>
              <span className="sport-badge-inactive !text-[9px] !px-2 !py-0.5">{tipster.market}</span>
            </div>

            <div className="hidden lg:block">
              <FormDots form={tipster.form} />
              <p className="text-[9px] text-surface-600 mt-0.5 text-center">Last 10</p>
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

      <div className="mt-8 text-center">
        <button className="filter-chip">Show more tipsters ›</button>
      </div>
    </div>
  );
}
