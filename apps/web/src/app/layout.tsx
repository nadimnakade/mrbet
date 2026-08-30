import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "MrBet.se — Know Who to Trust Before You Bet",
    template: "%s | MrBet.se",
  },
  description:
    "Real tipsters, real track records, and the best sportsbooks — all in one place. Sweden's independent betting tips platform.",
  keywords: [
    "betting tips",
    "speltips",
    "tipstjänst",
    "bettingsidor",
    "odds",
    "allsvenskan",
    "premier league",
    "tipster",
    "Sverige",
  ],
  authors: [{ name: "MrBet.se" }],
  openGraph: {
    type: "website",
    locale: "sv_SE",
    siteName: "MrBet.se",
    title: "MrBet.se — Know Who to Trust Before You Bet",
    description:
      "Real tipsters, real track records, and the best sportsbooks — all in one place.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0b1117",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

function MarqueeTicker() {
  const items = [
    "RANKED ON VERIFIED WIN RATE",
    "TOP TIPISTER THIS WEEK: 71% WIN RATE",
    "JOIN 12 000+ FOLLOWERS",
    "UPDATED AFTER EVERY MATCH",
    "FREE TIPS EVERY DAY",
    "60+ SPORTSBOOKS COMPARED",
  ];
  return (
    <div className="bg-[#00d4a0] text-[#0b1117] py-1.5 marquee-container text-[11px] font-bold uppercase tracking-wider">
      <div className="marquee-content">
        {[...items, ...items].map((item, i) => (
          <span key={i} className="flex items-center gap-4 shrink-0">
            <span>{item}</span>
            <span className="text-[#0b1117]/40">▸</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.06]" style={{ background: '#0d1422ee', backdropFilter: 'blur(12px)' }}>
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2">
            <div className="bg-white rounded-md px-2 py-0.5">
              <span className="text-[#0b1117] font-display font-black text-lg tracking-tight">MRBET</span>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            <NavLink href="/tips" label="Tips" />
            <NavLink href="/tipsters" label="Toplists" />
            <NavLink href="/betting-sidor" label="Reviews" />
            <NavLink href="/live" label="Live" />
            <NavLink href="/guider" label="Guider" />
          </div>

          {/* Auth */}
          <div className="flex items-center gap-3">
            <button className="text-sm font-medium text-surface-700 hover:text-white transition-colors px-3 py-2">
              Log in
            </button>
            <button className="btn-brand !px-4 !py-2 !text-sm !rounded-lg">
              Sign up free
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}

function NavLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      className="text-sm font-medium text-surface-700 hover:text-white px-3 py-2 rounded-lg hover:bg-white/[0.05] transition-all"
    >
      {label}
    </a>
  );
}

function MobileNav() {
  return (
    <div className="md:hidden mobile-nav safe-area-pb">
      <div className="flex items-center justify-around py-2 px-4">
        <MobileNavItem href="/" icon="⚽" label="Hem" />
        <MobileNavItem href="/tips" icon="🎯" label="Tips" />
        <MobileNavItem href="/tipsters" icon="🏆" label="Toplists" />
        <MobileNavItem href="/live" icon="⚡" label="Live" />
        <MobileNavItem href="/betting-sidor" icon="📱" label="Reviews" />
      </div>
    </div>
  );
}

function MobileNavItem({ href, icon, label }: { href: string; icon: string; label: string }) {
  return (
    <a
      href={href}
      className="flex flex-col items-center gap-0.5 text-[10px] font-medium text-surface-600 hover:text-brand-500 transition-colors py-1"
    >
      <span className="text-lg">{icon}</span>
      {label}
    </a>
  );
}

function TrustBar() {
  return (
    <div className="border-t border-white/[0.06]" style={{ background: '#0b1117' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-center gap-6 text-xs text-surface-600 flex-wrap">
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-500" />
          Spelinspektionen licensed
        </span>
        <span className="hidden sm:inline text-white/10">•</span>
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-500" />
          18+ only
        </span>
        <span className="hidden sm:inline text-white/10">•</span>
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-500" />
          Stödlinjen 020-81 91 00
        </span>
        <span className="hidden sm:inline text-white/10">•</span>
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-500" />
          Verified win rates
        </span>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/[0.06]" style={{ background: '#080d14' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-24 md:pb-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="mb-4">
              <div className="bg-white rounded-md px-2 py-0.5 inline-block">
                <span className="text-[#0b1117] font-display font-black text-lg tracking-tight">MRBET</span>
              </div>
            </div>
            <p className="text-surface-600 text-sm leading-relaxed max-w-xs">
              The smartest source for what to bet on. We earn a commission when you click through — it never changes the order.
            </p>
            <div className="flex gap-3 mt-4">
              {["X", "IG", "YT", "TT"].map((s) => (
                <div key={s} className="w-8 h-8 rounded-lg bg-white/[0.05] flex items-center justify-center text-xs text-surface-600 hover:text-white hover:bg-white/[0.1] transition-all cursor-pointer">
                  {s}
                </div>
              ))}
            </div>
          </div>

          {/* Tips */}
          <div>
            <h4 className="font-semibold text-sm text-white mb-3 uppercase tracking-wider">Tips</h4>
            <FooterLink href="/tips" label="Today&apos;s tips" />
            <FooterLink href="/tips" label="Football" />
            <FooterLink href="/tips" label="Ice hockey" />
            <FooterLink href="/tips" label="Tennis" />
          </div>

          {/* Compare */}
          <div>
            <h4 className="font-semibold text-sm text-white mb-3 uppercase tracking-wider">Compare</h4>
            <FooterLink href="/betting-sidor" label="Best sportsbooks" />
            <FooterLink href="/betting-sidor" label="Bookmaker One review" />
            <FooterLink href="/betting-sidor" label="Best for football" />
            <FooterLink href="/betting-sidor" label="How we rank" />
          </div>

          {/* About */}
          <div>
            <h4 className="font-semibold text-sm text-white mb-3 uppercase tracking-wider">About</h4>
            <FooterLink href="/tipsters" label="Tipster leaderboard" />
            <FooterLink href="/tipsters" label="Tipster profile" />
            <FooterLink href="/guider" label="Affiliate disclosure" />
            <FooterLink href="/" label="Homepage" />
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-white/[0.06]">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-surface-600 text-xs">
              © 2026 Mr Bet. Licensed operators only · Spelinspektionen · 18+ · Stödlinjen 020-81 91 00
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      className="block text-surface-600 text-sm hover:text-brand-500 transition-colors py-1"
    >
      {label}
    </a>
  );
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="sv">
      <body>
        <MarqueeTicker />
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <TrustBar />
        <Footer />
        <MobileNav />
      </body>
    </html>
  );
}
