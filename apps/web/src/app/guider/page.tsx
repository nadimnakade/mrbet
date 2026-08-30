import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Guider",
  description: "Learn everything about betting, strategies and odds — from basics to advanced techniques.",
};

const guides = [
  { id: "val-av-betting-sida", title: "How to Choose a Sportsbook", excerpt: "A complete guide to comparing sportsbooks — licence, bonuses, odds, features and user experience.", category: "Getting started", readTime: "5 min", icon: "🎰" },
  { id: "forsta-odds", title: "Understanding Odds (Decimal, American, Fraction)", excerpt: "Explanation of different odds formats and how to calculate probability and potential winnings.", category: "Basics", readTime: "7 min", icon: "📊" },
  { id: "bankroll-management", title: "Bankroll Management — Protect Your Money", excerpt: "Learn the fundamentals of managing your betting bankroll for long-term profitability.", category: "Strategy", readTime: "8 min", icon: "💰" },
  { id: "fotboll-1x2", title: "1X2 Betting — Match Result Explained", excerpt: "Everything you need to know about the most common bet in football: home, draw or away.", category: "Football", readTime: "4 min", icon: "⚽" },
  { id: "asiatiska-handikapp", title: "Asian Handicap — Complete Guide", excerpt: "Understand Asian handicaps and how they can give you better odds on even matches.", category: "Football", readTime: "10 min", icon: "🎯" },
  { id: "live-betting", title: "Live Betting — In-Play Strategies", excerpt: "Tips and strategies for betting during live matches. Which odds to look for.", category: "Strategy", readTime: "9 min", icon: "⚡" },
  { id: "jamforelse", title: "Svenska Spel vs International Sportsbooks", excerpt: "A comparison between state-owned Svenska Spel and international operators on the Swedish market.", category: "Comparison", readTime: "6 min", icon: "🇸🇪" },
  { id: "ansvarsfullt-spel", title: "Responsible Gambling — Play Safely", excerpt: "Important advice for responsible gambling. Identify signs of problematic gambling and seek help.", category: "Safety", readTime: "5 min", icon: "🛡️" },
];

const FAQ = [
  { q: "Is MrBet.se a betting site?", a: "No, MrBet.se is an independent comparison and tipster platform. We aggregate tips from verified tipsters and compare sportsbooks — we don't accept bets." },
  { q: "How do I become a tipster on MrBet.se?", a: "Applications happen through our platform. We verify all tipsters' results before they're published. Contact us for more information." },
  { q: "Is it legal to use foreign sportsbooks in Sweden?", a: "Only sportsbooks with a Swedish gambling licence from Spelinspektionen are legal to use in Sweden. We only recommend licensed operators." },
  { q: "How are ROI and win rate calculated?", a: "ROI (Return on Investment) is calculated as (total profit / total staked) × 100. Win rate is the proportion of winning tips out of total tips." },
];

const CATEGORIES = ["All", "Getting started", "Basics", "Strategy", "Football", "Comparison", "Safety"];

export default function GuiderPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-display font-black text-4xl md:text-5xl uppercase tracking-tight">Guider</h1>
        <p className="text-surface-600 mt-2">Learn everything about betting, strategies and odds — from basics to advanced techniques.</p>
      </div>

      {/* Categories */}
      <div className="flex gap-2 mb-8 overflow-x-auto scrollbar-hide">
        {CATEGORIES.map((c, i) => (
          <button key={c} className={`filter-chip text-xs shrink-0 ${i === 0 ? "active" : ""}`}>{c}</button>
        ))}
      </div>

      {/* Guides Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
        {guides.map((guide) => (
          <a key={guide.id} href={`/guider/${guide.id}`} className="card-hover p-5 group">
            <div className="flex items-start gap-3 mb-3">
              <span className="text-2xl">{guide.icon}</span>
              <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full" style={{ background: 'rgba(0, 212, 160, 0.1)', color: '#00d4a0' }}>
                {guide.category}
              </span>
            </div>

            <h2 className="font-display font-bold text-base uppercase tracking-tight mb-2 group-hover:text-brand-500 transition-colors">
              {guide.title}
            </h2>

            <p className="text-xs text-surface-600 leading-relaxed mb-4">{guide.excerpt}</p>

            <div className="flex items-center justify-between text-xs text-surface-600">
              <span>📖 {guide.readTime} read</span>
              <span className="text-brand-500 font-semibold group-hover:text-brand-400">Read guide →</span>
            </div>
          </a>
        ))}
      </div>

      {/* FAQ */}
      <div>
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
    </div>
  );
}
