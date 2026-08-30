import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Best Sportsbooks in Sweden — 2026",
  description: "Independently ranked and updated monthly. Every operator holds a valid Swedish licence.",
};

const CATEGORIES = ["Best overall", "Best for football", "Best for live betting", "Fastest payouts", "Newest"];

const MOCK_OPS = [
  { rank: 1, name: "Bookmaker One", score: 4.6, oddsRating: 8.4, liveRating: 7.2, payout: "2h", tag: "#1 IN BEST SPORTSBOOKS", subtag: "SWEDISH LICENCE", desc: "The sharpest football odds in Sweden, with margins under 4% on the top five leagues. Live streaming on Allsvenskan and the fastest lines on the market.", features: ["Best odds", "Live streaming", "Fast payouts"], slug: "unibet" },
  { rank: 2, name: "Bookmaker Two", score: 4.4, oddsRating: 8.2, liveRating: 8.9, payout: "4h", tag: null, subtag: null, desc: "The deepest live-play catalogue in Sweden and the fastest bet settlement of the eight. Football depth is excellent, but no Swedish football streaming.", features: ["Live markets", "Fast settlement", "Bet builder"], slug: "leovegas" },
  { rank: 3, name: "Bookmaker Three", score: 4.2, oddsRating: 7.6, liveRating: 7.0, payout: "6h", tag: null, subtag: null, desc: "Licensed in Sweden in 2019, getting quicker lately. Strong SHL and Swedish trotting coverage, weaker outside football.", features: ["SHL coverage", "Trotting", "Swedish licence"], slug: "bet365" },
  { rank: 4, name: "Bookmaker Four", score: 4.1, oddsRating: 7.8, liveRating: 8.1, payout: "12h", tag: null, subtag: null, desc: "The nicest app of the group, quick live betting. Odds are a tad average across the board.", features: ["Best app", "Live betting", "Clean UI"], slug: "comeon" },
  { rank: 5, name: "Bookmaker Five", score: 3.9, oddsRating: 7.2, liveRating: 7.4, payout: "48h", tag: null, subtag: null, desc: "Covers trotting year-round. Promotions feel generous. Withdrawals slower than on a debit day.", features: ["Trotting", "Promotions", "Year-round"], slug: "svenska-spel" },
  { rank: 6, name: "Bookmaker Six", score: 3.7, oddsRating: 7.0, liveRating: 6.8, payout: "72h", tag: null, subtag: null, desc: "Strictly a pro orienteers' bonus. Exhaustive limits and broad odds. Hard to deposit outside of the major brands.", features: ["Odds depth", "Limits", "Pro markets"], slug: "mr-green" },
  { rank: 7, name: "Bookmaker Seven", score: 3.5, oddsRating: 6.8, liveRating: 7.2, payout: "48h", tag: null, subtag: null, desc: "Launched in Sweden in spring 2025 and improving monthly. Pricing is inconsistent outside football.", features: ["New entrant", "Improving", "Football focus"], slug: "snabbare" },
  { rank: 8, name: "Bookmaker Eight", score: 3.2, oddsRating: 6.2, liveRating: 6.0, payout: "96h", tag: null, subtag: null, desc: "Worth a look for jumping and hurling, the overachiever. Support is chat-only.", features: ["Niche sports", "Chat support", "Overachiever"], slug: "kinetik" },
];

const HOW_WE_RANK = [
  { icon: "📊", title: "Odds compared daily", desc: "We log prices on 40+ leagues every day and compare closing lines to measure real margins." },
  { icon: "🛡️", title: "Verified Swedish licence", desc: "Only operators holding a valid Spelinspektionen licence appear here." },
  { icon: "👥", title: "Real reader feedback", desc: "Withdrawal times and support quality come from actual tests across ten contact points." },
  { icon: "⚖️", title: "No pay-to-rank", desc: "Commissions are disclosed and never affect the order. Editorial scores are independent." },
];

const FAQ = [
  { q: "Which sportsbook has the best odds in Sweden?", a: "Bookmaker One, based on 12-month margin measurements across the top five football leagues. The gap is small — about 0.4% — but it compounds over hundreds of bets." },
  { q: "Are all the operators on this page licensed?", a: "Yes. Every brand holds a valid Spelinspektionen licence, and we re-check licence status every month." },
  { q: "How often is this list updated?", a: "On the first working day of each month, or immediately if an operator loses its licence." },
  { q: "Do you get paid for these rankings?", a: "We earn a commission when a reader clicks through to an operator. The commission is the same for every brand on the page and never affects the order." },
];

export default function BettingSidorPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-2">
        <p className="text-[10px] text-surface-600 uppercase tracking-wider">Swedish licence checked</p>
      </div>
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="font-display font-black text-4xl md:text-5xl uppercase tracking-tight">
            Best Sportsbooks<br />in Sweden — 2026
          </h1>
          <p className="text-surface-600 mt-3 max-w-xl">
            Independently ranked and updated monthly. Every operator holds a valid Swedish licence. Higher score = higher position.
          </p>
        </div>
      </div>

      {/* Stats row */}
      <div className="flex gap-6 mb-8">
        <div>
          <p className="text-3xl font-display font-black">8</p>
          <p className="text-[10px] text-surface-600 uppercase tracking-wider">Sportsbooks ranked</p>
        </div>
        <div>
          <p className="text-3xl font-display font-black text-brand-500">2 400+</p>
          <p className="text-[10px] text-surface-600 uppercase tracking-wider">Odds compared daily</p>
        </div>
        <div>
          <p className="text-3xl font-display font-black">12</p>
          <p className="text-[10px] text-surface-600 uppercase tracking-wider">Sports covered</p>
        </div>
      </div>

      {/* Last updated + category filters */}
      <p className="text-[11px] text-surface-600 mb-3">Last updated 1 August 2026. Showing 8 of 8 licensed Swedish operators.</p>
      <div className="flex gap-2 mb-8 overflow-x-auto scrollbar-hide">
        {CATEGORIES.map((c, i) => (
          <button key={c} className={`filter-chip text-xs shrink-0 ${i === 0 ? "active" : ""}`}>{c}</button>
        ))}
      </div>

      {/* Operator list */}
      <div className="space-y-3 mb-12">
        {MOCK_OPS.map((op) => (
          <div key={op.rank} className="card p-5">
            <div className="flex items-start gap-4">
              {/* Rank */}
              <div className="text-center shrink-0">
                <span className="font-display font-black text-2xl text-surface-600">{op.rank}</span>
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-display font-bold text-base uppercase">{op.name}</h3>
                  {op.tag && <span className="sport-badge !text-[8px] !px-1.5 !py-0.5">{op.tag}</span>}
                  {op.subtag && <span className="sport-badge-inactive !text-[8px] !px-1.5 !py-0.5">{op.subtag}</span>}
                </div>

                {op.tag && (
                  <p className="text-[10px] text-surface-600 mb-2">Best for football bettors</p>
                )}

                <div className="flex items-center gap-6 mb-3">
                  <div>
                    <p className="text-xs text-surface-600">Odds rating</p>
                    <p className="font-semibold text-sm">{op.oddsRating} / 10</p>
                  </div>
                  <div>
                    <p className="text-xs text-surface-600">Live rating</p>
                    <p className="font-semibold text-sm">{op.liveRating} / 10</p>
                  </div>
                  <div>
                    <p className="text-xs text-surface-600">Payout</p>
                    <p className="font-semibold text-sm">{op.payout}</p>
                  </div>
                </div>

                <p className="text-xs text-surface-600 leading-relaxed">{op.desc}</p>
              </div>

              {/* Score & CTA */}
              <div className="text-right shrink-0">
                <p className="text-4xl font-display font-black text-brand-500">{op.score}</p>
                <p className="text-[10px] text-surface-600 mb-3">/ 5 editorial score</p>
                <button className="btn-brand !text-xs !px-4 !py-2 !rounded-lg mb-2 block">
                  Visit {op.name}
                </button>
                <button className="text-[10px] text-surface-600 hover:text-brand-500 transition-colors block">
                  Read review
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Compare side by side */}
      <div className="card p-6 mb-12">
        <h2 className="font-display font-bold text-xl uppercase tracking-tight mb-2">Compare Side by Side</h2>
        <p className="text-xs text-surface-600 mb-4">Click a checkbox to add a sportsbook to compare.</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {MOCK_OPS.slice(0, 4).map((op) => (
            <label key={op.rank} className="flex items-center gap-2 text-sm cursor-pointer">
              <input type="checkbox" className="accent-[#00d4a0]" />
              <span>{op.name}</span>
            </label>
          ))}
        </div>
      </div>

      {/* How we rank */}
      <div className="mb-12">
        <h2 className="font-display font-black text-2xl uppercase tracking-tight mb-6">How We Rank</h2>
        <p className="text-sm text-surface-600 mb-6 max-w-xl">
          We measure four things that decide whether a site is worth placing on — odds quality first, everything else second. We earn a commission when you click through, but it never changes the order.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {HOW_WE_RANK.map((item) => (
            <div key={item.title} className="card p-5">
              <span className="text-2xl mb-2 block">{item.icon}</span>
              <h3 className="font-semibold text-sm mb-1">{item.title}</h3>
              <p className="text-xs text-surface-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* How to choose */}
      <div className="mb-12">
        <h2 className="font-display font-black text-2xl uppercase tracking-tight mb-4">How to Choose a Sportsbook in Sweden</h2>
        <div className="space-y-6 text-sm text-surface-600">
          <div>
            <h3 className="font-semibold text-white mb-2">Odds quality beats everything else</h3>
            <p>We convert every price we log into an implied margin. On average, 5% per sport. Across the eight licensed operators, Bookmaker One consistently delivers the lowest margins in the three most popular sports. Over 20, 500 bets, that 0.4% adds up to real money.</p>
          </div>
          <div>
            <h3 className="font-semibold text-white mb-2">Payout speed is a trust signal</h3>
            <p>We test withdrawals in real labs twice from €1,000+ reader requests — not operator marketing pages. Anything under 24 hours is considered fast by 2026 standards, and it usually correlates with better support.</p>
          </div>
          <div>
            <h3 className="font-semibold text-white mb-2">Market depth only matters for your sports</h3>
            <p>A sportsbook with 1,300 markets per football fixture is irrelevant if it covers 250 on NHL. Check depth on the leagues you actually follow, not headline numbers.</p>
          </div>
        </div>
      </div>

      {/* What the Swedish licence covers */}
      <div className="mb-12">
        <h2 className="font-display font-black text-2xl uppercase tracking-tight mb-4">What the Swedish Licence Actually Covers</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          <div className="card p-5">
            <h3 className="font-semibold text-white mb-2">Your own limits</h3>
            <p className="text-xs text-surface-600">Set deposit, loss and time limits in your account. Every licensed operator must offer these tools.</p>
          </div>
          <div className="card p-5">
            <h3 className="font-semibold text-white mb-2">Operator</h3>
            <p className="text-xs text-surface-600">A Spelinspektionen licence means the operator pays Swedish gaming taxes (18% of revenue), holds player funds in segregated accounts, and submits to monthly audit.</p>
          </div>
          <div className="card p-5">
            <h3 className="font-semibold text-white mb-2">Tax-free winnings</h3>
            <p className="text-xs text-surface-600">All profits from licensed operators in Sweden are completely tax-free for you as a player.</p>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="mb-12">
        <h2 className="font-display font-black text-2xl uppercase tracking-tight mb-6">Frequently Asked Questions</h2>
        <div className="space-y-3">
          {FAQ.map((faq, i) => (
            <div key={i} className="card p-5">
              <h3 className="font-semibold text-sm mb-2">{faq.q}</h3>
              <p className="text-xs text-surface-600 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Go Deeper */}
      <div className="mb-8">
        <h2 className="font-display font-black text-2xl uppercase tracking-tight mb-4">Go Deeper</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { title: "Best Odds", desc: "Which sportsbooks offer the best odds in Sweden." },
            { title: "Best for Football", desc: "Our top picks for Allsvenskan and Premier League bettors." },
            { title: "Bookmaker One", desc: "Full review of the winner of the editor's top spot for 2026." },
            { title: "Who to Follow", desc: "The top tipsters whose win rates sit above 65%." },
          ].map((item) => (
            <div key={item.title} className="card p-5">
              <h3 className="font-semibold text-sm mb-1">{item.title}</h3>
              <p className="text-xs text-surface-600 mb-3">{item.desc}</p>
              <a href="#" className="text-xs font-semibold text-brand-500 hover:text-brand-400">Read the guide →</a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
