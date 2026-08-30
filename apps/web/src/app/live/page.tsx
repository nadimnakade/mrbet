import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Live & Upcoming",
  description: "Follow live matches and see upcoming fixtures with available odds.",
};

const MOCK_LIVE = [
  { id: "l1", league: "Allsvenskan", time: "LIVE", home: "AIK", away: "Malmö FF", odds: { home: "2.15", draw: "3.40", away: "2.90" }, tips: 1, isLive: true },
];

const MOCK_UPCOMING = [
  { id: "u1", league: "Allsvenskan", date: "mån 31 aug. 21:05", home: "Djurgården", away: "Hammarby", odds: { home: "2.15", draw: "3.40", away: "2.90" }, tips: 0 },
  { id: "u2", league: "Allsvenskan", date: "mån 31 aug. 21:05", home: "IFK Göteborg", away: "BK Häcken", odds: { home: "2.15", draw: "3.40", away: "2.90" }, tips: 0 },
  { id: "u3", league: "Premier League", date: "tis 1 sep. 21:05", home: "Arsenal", away: "Liverpool", odds: { home: "2.15", draw: "3.40", away: "2.90" }, tips: 0 },
  { id: "u4", league: "Premier League", date: "tis 1 sep. 21:05", home: "Manchester City", away: "Chelsea", odds: { home: "2.15", draw: "3.40", away: "2.90" }, tips: 0 },
  { id: "u5", league: "SHL", date: "mån 31 aug. 19:00", home: "Frölunda HC", away: "Färjestads BK", odds: { home: "2.15", draw: "4.40", away: "2.90" }, tips: 0 },
  { id: "u6", league: "Superettan", date: "sön 6 sep. 21:02", home: "Östers IF", away: "Jönköpings Södra", odds: { home: "2.15", draw: "3.40", away: "2.90" }, tips: 0 },
];

export default function LivePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="font-display font-black text-4xl md:text-5xl uppercase tracking-tight">Live &amp; Upcoming</h1>
        <p className="text-surface-600 mt-2">Follow live matches and see upcoming fixtures with available odds.</p>
      </div>

      {/* Live */}
      {MOCK_LIVE.length > 0 && (
        <div className="mb-8">
          <h2 className="text-sm font-bold text-red-500 mb-4 flex items-center gap-2 uppercase tracking-wider">
            <span className="live-dot" />
            LIVE
          </h2>
          <div className="space-y-2">
            {MOCK_LIVE.map((f) => (
              <FixtureRow key={f.id} fixture={f} isLive />
            ))}
          </div>
        </div>
      )}

      {/* Upcoming */}
      <div>
        <h2 className="font-display font-bold text-lg uppercase tracking-wider mb-4 flex items-center gap-2">
          📅 Kommande matcher
        </h2>
        <div className="space-y-2">
          {MOCK_UPCOMING.map((f) => (
            <FixtureRow key={f.id} fixture={f} />
          ))}
        </div>
      </div>
    </div>
  );
}

function FixtureRow({ fixture: f, isLive }: { fixture: any; isLive?: boolean }) {
  return (
    <div className={`card p-4 flex flex-col sm:flex-row sm:items-center gap-4 transition-all hover:bg-surface-100/50 ${isLive ? "border-red-500/20" : ""}`}>
      {/* League & Time */}
      <div className="w-full sm:w-36 shrink-0">
        <p className="text-xs font-medium text-surface-600">{f.league}</p>
        {isLive ? (
          <p className="text-sm font-bold text-red-500 flex items-center gap-1.5">
            <span className="live-dot !w-1.5 !h-1.5" />
            LIVE
          </p>
        ) : (
          <p className="text-xs text-surface-600">{f.date}</p>
        )}
      </div>

      {/* Teams */}
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-sm">{f.home}</span>
        </div>
        <div className="flex items-center gap-2 mt-1">
          <span className="font-semibold text-sm">{f.away}</span>
        </div>
      </div>

      {/* Odds */}
      <div className="flex gap-2 shrink-0">
        <div className="odds-btn text-center min-w-[55px]">
          <p className="text-[9px] text-surface-600">1</p>
          <p className="text-sm font-bold">{f.odds.home}</p>
        </div>
        <div className="odds-btn text-center min-w-[55px]">
          <p className="text-[9px] text-surface-600">X</p>
          <p className="text-sm font-bold">{f.odds.draw}</p>
        </div>
        <div className="odds-btn text-center min-w-[55px]">
          <p className="text-[9px] text-surface-600">2</p>
          <p className="text-sm font-bold">{f.odds.away}</p>
        </div>
      </div>

      {/* Tips count */}
      <div className="text-right shrink-0 hidden sm:block">
        <p className="text-[10px] text-surface-600">Tips</p>
        <p className="text-sm font-bold text-brand-500">{f.tips}</p>
      </div>
    </div>
  );
}
