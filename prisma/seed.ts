import { PrismaClient, Sport, MarketType, TipStatus } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding MrBet.se database...\n");

  // ─── Sports ───────────────────────────────────────────────────────────────────
  const football = await prisma.sportRecord.upsert({
    where: { slug: "fotboll" },
    update: {},
    create: { id: "sport-football", name: "Fotboll", slug: "fotboll", icon: "⚽" },
  });

  const iceHockey = await prisma.sportRecord.upsert({
    where: { slug: "ishockey" },
    update: {},
    create: { id: "sport-hockey", name: "Ishockey", slug: "ishockey", icon: "🏒" },
  });

  const tennis = await prisma.sportRecord.upsert({
    where: { slug: "tennis" },
    update: {},
    create: { id: "sport-tennis", name: "Tennis", slug: "tennis", icon: "🎾" },
  });

  console.log("✅ Sports created");

  // ─── Leagues ──────────────────────────────────────────────────────────────────
  const allsvenskan = await prisma.league.upsert({
    where: { sportId_slug: { sportId: football.id, slug: "allsvenskan" } },
    update: {},
    create: {
      id: "league-allsvenskan",
      sportId: football.id,
      name: "Allsvenskan",
      slug: "allsvenskan",
      country: "SE",
      logoUrl: "https://img.crtflex.com/allsvenskan-logo.svg",
    },
  });

  const superettan = await prisma.league.upsert({
    where: { sportId_slug: { sportId: football.id, slug: "superettan" } },
    update: {},
    create: {
      id: "league-superettan",
      sportId: football.id,
      name: "Superettan",
      slug: "superettan",
      country: "SE",
    },
  });

  const premierLeague = await prisma.league.upsert({
    where: { sportId_slug: { sportId: football.id, slug: "premier-league" } },
    update: {},
    create: {
      id: "league-epl",
      sportId: football.id,
      name: "Premier League",
      slug: "premier-league",
      country: "GB",
    },
  });

  const shleague = await prisma.league.upsert({
    where: { sportId_slug: { sportId: iceHockey.id, slug: "shl" } },
    update: {},
    create: {
      id: "league-shl",
      sportId: iceHockey.id,
      name: "SHL",
      slug: "shl",
      country: "SE",
    },
  });

  console.log("✅ Leagues created");

  // ─── Fixtures ─────────────────────────────────────────────────────────────────
  const now = new Date();
  const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000);
  const dayAfter = new Date(now.getTime() + 48 * 60 * 60 * 1000);
  const nextWeek = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);

  const fixtures = [
    {
      id: "fixture-1",
      leagueId: allsvenskan.id,
      sportId: football.id,
      homeTeam: "AIK",
      awayTeam: "Malmö FF",
      kickoff: tomorrow,
      homeScore: null,
      awayScore: null,
    },
    {
      id: "fixture-2",
      leagueId: allsvenskan.id,
      sportId: football.id,
      homeTeam: "Djurgården",
      awayTeam: "Hammarby",
      kickoff: tomorrow,
      homeScore: null,
      awayScore: null,
    },
    {
      id: "fixture-3",
      leagueId: allsvenskan.id,
      sportId: football.id,
      homeTeam: "IFK Göteborg",
      awayTeam: "BK Häcken",
      kickoff: tomorrow,
      homeScore: null,
      awayScore: null,
    },
    {
      id: "fixture-4",
      leagueId: premierLeague.id,
      sportId: football.id,
      homeTeam: "Arsenal",
      awayTeam: "Liverpool",
      kickoff: dayAfter,
      homeScore: null,
      awayScore: null,
    },
    {
      id: "fixture-5",
      leagueId: premierLeague.id,
      sportId: football.id,
      homeTeam: "Manchester City",
      awayTeam: "Chelsea",
      kickoff: dayAfter,
      homeScore: null,
      awayScore: null,
    },
    {
      id: "fixture-6",
      leagueId: superettan.id,
      sportId: football.id,
      homeTeam: "Östers IF",
      awayTeam: "Jönköpings Södra",
      kickoff: nextWeek,
      homeScore: null,
      awayScore: null,
    },
    {
      id: "fixture-7",
      leagueId: shleague.id,
      sportId: iceHockey.id,
      homeTeam: "Frölunda HC",
      awayTeam: "Färjestads BK",
      kickoff: tomorrow,
      homeScore: null,
      awayScore: null,
    },
  ];

  for (const f of fixtures) {
    await prisma.fixture.upsert({
      where: { id: f.id },
      update: {},
      create: f,
    });
  }

  console.log("✅ Fixtures created");

  // ─── Markets for each fixture ─────────────────────────────────────────────────
  const marketConfigs = [
    { type: MarketType.MATCH_RESULT, name: "Matchresultat" },
    { type: MarketType.OVER_UNDER_2_5, name: "Över/Under 2.5 mål" },
    { type: MarketType.BTTS, name: "Båda lagen gör mål" },
  ];

  let marketCount = 0;
  for (const f of fixtures) {
    for (const m of marketConfigs) {
      const marketId = `market-${f.id}-${m.type}`;
      await prisma.market.upsert({
        where: { id: marketId },
        update: {},
        create: { id: marketId, fixtureId: f.id, type: m.type, name: m.name },
      });
      marketCount++;
    }
  }

  console.log(`✅ ${marketCount} markets created`);

  // ─── Operators ────────────────────────────────────────────────────────────────
  const operators = [
    {
      id: "op-svenska-spel",
      name: "Svenska Spel",
      slug: "svenska-spel",
      websiteUrl: "https://www.svenskaspel.se",
      bonusAmount: "0 kr",
      bonusText: "Ingen välkomstbonus — statligt ägt",
      rating: 4.2,
      license: "Spelinspektionen",
      features: ["Cash Out", "Mobilapp", "Svenskt ägt"],
      active: true,
      featured: true,
    },
    {
      id: "op-unibet",
      name: "Unibet",
      slug: "unibet",
      websiteUrl: "https://www.unibet.se",
      bonusAmount: "500 kr",
      bonusText: "Få 500 kr i spelkrediter",
      rating: 4.5,
      license: "Spelinspektionen",
      features: ["Cash Out", "Live Streaming", "Bet Builder", "Mobilapp"],
      active: true,
      featured: true,
    },
    {
      id: "op-leovegas",
      name: "LeoVegas",
      slug: "leovegas",
      websiteUrl: "https://www.leovegas.se",
      bonusAmount: "1 000 kr",
      bonusText: "Upp till 1 000 kr i bonus",
      rating: 4.4,
      license: "Spelinspektionen",
      features: ["Cash Out", "Live Streaming", "Mobilapp"],
      active: true,
      featured: true,
    },
    {
      id: "op-bet365",
      name: "bet365",
      slug: "bet365",
      websiteUrl: "https://www.bet365.se",
      bonusAmount: "0 kr",
      bonusText: "Spela för 100 kr och få 500 kr i gratisspel",
      rating: 4.6,
      license: "Spelinspektionen",
      features: ["Cash Out", "Live Streaming", "Bet Builder", "Statistik"],
      active: true,
      featured: true,
    },
    {
      id: "op-comeon",
      name: "ComeOn!",
      slug: "comeon",
      websiteUrl: "https://www.comeon.se",
      bonusAmount: "500 kr",
      bonusText: "Få 500 kr i oddsbonus",
      rating: 4.1,
      license: "Spelinspektionen",
      features: ["Cash Out", "Mobilapp", "Snabba uttag"],
      active: true,
      featured: false,
    },
    {
      id: "op-mr-green",
      name: "Mr Green",
      slug: "mr-green",
      websiteUrl: "https://www.mrgreen.se",
      bonusAmount: "100 gratisspel",
      bonusText: "100 gratisspel utan omsättningskrav",
      rating: 4.3,
      license: "Spelinspektionen",
      features: ["Cash Out", "Green Gaming", "Mobilapp"],
      active: true,
      featured: false,
    },
    {
      id: "op-snabbare",
      name: "Snabbare",
      slug: "snabbare",
      websiteUrl: "https://www.snabbare.se",
      bonusAmount: "0 kr",
      bonusText: "Ingen bonus — fokus på hastighet",
      rating: 4.0,
      license: "Spelinspektionen",
      features: ["BankID", "Inga omsättningskrav", "Snabba uttag"],
      active: true,
      featured: false,
    },
  ];

  for (const op of operators) {
    await prisma.operator.upsert({
      where: { slug: op.slug },
      update: {},
      create: op,
    });
  }

  console.log("✅ Operators created");

  // ─── Users & Tipsters ─────────────────────────────────────────────────────────
  const users = [
    {
      id: "user-tipster-1",
      email: "erik.svensson@mrbet.se",
      displayName: "Erik Tiparen",
      passwordHash: "$2b$10$placeholder",
      role: "TIPSTER" as const,
    },
    {
      id: "user-tipster-2",
      email: "anna.berg@mrbet.se",
      displayName: "Anna Spelfansen",
      passwordHash: "$2b$10$placeholder",
      role: "TIPSTER" as const,
    },
    {
      id: "user-tipster-3",
      email: "marcus.ohlsson@mrbet.se",
      displayName: "Marcus Odds",
      passwordHash: "$2b$10$placeholder",
      role: "TIPSTER" as const,
    },
    {
      id: "user-1",
      email: "test@mrbet.se",
      displayName: "Test Användare",
      passwordHash: "$2b$10$placeholder",
      role: "USER" as const,
    },
  ];

  for (const u of users) {
    await prisma.user.upsert({
      where: { id: u.id },
      update: {},
      create: u,
    });
  }

  console.log("✅ Users created");

  // ─── Tipster Profiles ─────────────────────────────────────────────────────────
  const tipsters = [
    {
      userId: "user-tipster-1",
      bio: "Allsvenskan-expert med 10+ års erfarenhet. Specialiserad på målmarknader och asiatiska handikapp.",
      speciality: "Allsvenskan",
      totalTips: 847,
      winRate: 58.2,
      roi: 12.4,
      yield: 8.7,
      profit: 3420,
      losingStreak: 3,
      winningStreak: 8,
      avgOdds: 1.85,
      rank: 1,
      verified: true,
      featured: true,
    },
    {
      userId: "user-tipster-2",
      bio: "Premier League-specialist. Statistiskt baserade tips med fokus på värdeodds.",
      speciality: "Premier League",
      totalTips: 623,
      winRate: 54.8,
      roi: 9.6,
      yield: 6.2,
      profit: 2180,
      losingStreak: 4,
      winningStreak: 6,
      avgOdds: 2.10,
      rank: 2,
      verified: true,
      featured: true,
    },
    {
      userId: "user-tipster-3",
      bio: "SHL-och ishockeytipster. Tidigare professionell spelare med djup insikt i svensk hockey.",
      speciality: "SHL / Ishockey",
      totalTips: 412,
      winRate: 61.5,
      roi: 15.2,
      yield: 10.1,
      profit: 4100,
      losingStreak: 2,
      winningStreak: 11,
      avgOdds: 1.72,
      rank: 3,
      verified: true,
      featured: true,
    },
  ];

  for (const t of tipsters) {
    await prisma.tipsterProfile.upsert({
      where: { userId: t.userId },
      update: {},
      create: t,
    });
  }

  console.log("✅ Tipster profiles created");

  // ─── Tips ─────────────────────────────────────────────────────────────────────
  const tipData = [
    {
      tipsterId: "user-tipster-1",
      fixtureId: "fixture-1",
      selection: "1",
      comment: "AIK spelar hemma på Friends Arena och har vunnit 5 av de senaste 7 hemmamatcherna mot Malmö. Motivationen är hög inför derbyt.",
      odds: 2.45,
      confidence: 8,
      status: TipStatus.PENDING,
    },
    {
      tipsterId: "user-tipster-1",
      fixtureId: "fixture-2",
      selection: "Över 2.5",
      comment: "Derbyt mellan Djurgården och Hammarby levererar alltid mål. Snittet ligger på 3.2 mål per match de senaste 10 åren.",
      odds: 1.72,
      confidence: 9,
      status: TipStatus.PENDING,
    },
    {
      tipsterId: "user-tipster-2",
      fixtureId: "fixture-4",
      selection: "BTTS Ja",
      comment: "Arsenal och Liverpool har båda nettat i 8 av de senaste 10 mötena. En intensiv kamp med mål från båda sidor.",
      odds: 1.80,
      confidence: 7,
      status: TipStatus.PENDING,
    },
    {
      tipsterId: "user-tipster-2",
      fixtureId: "fixture-5",
      selection: "2",
      comment: "Chelsea har varit imponerande på kontringar de senaste veckorna. City har problem med skador i försvaret.",
      odds: 3.20,
      confidence: 6,
      status: TipStatus.PENDING,
    },
    {
      tipsterId: "user-tipster-3",
      fixtureId: "fixture-7",
      selection: "1",
      comment: "Frölunda är suveräna hemma i Frölunda GHC. Färjestad har problem på bortaplan den här säsongen.",
      odds: 1.65,
      confidence: 9,
      status: TipStatus.PENDING,
    },
  ];

  // Map user IDs to tipster profile IDs
  const tipsterProfiles = await prisma.tipsterProfile.findMany();
  const userIdToProfileId = new Map(tipsterProfiles.map((tp) => [tp.userId, tp.id]));

  for (const t of tipData) {
    // Find the match-result market for this fixture
    const market = await prisma.market.findFirst({
      where: {
        fixtureId: t.fixtureId,
        type: MarketType.MATCH_RESULT,
      },
    });

    const profileId = userIdToProfileId.get(t.tipsterId);
    if (market && profileId) {
      // Create odds (upsert for idempotency)
      const oddsRecord = await prisma.odds.upsert({
        where: {
          marketId_provider_outcome_version: {
            marketId: market.id,
            provider: "manual",
            outcome: t.selection,
            version: 1,
          },
        },
        update: { value: t.odds },
        create: {
          marketId: market.id,
          provider: "manual",
          outcome: t.selection,
          value: t.odds,
        },
      });

      // Create tip (upsert-like: find first, then create if not exists)
      const existingTip = await prisma.tip.findFirst({
        where: { tipsterId: profileId, fixtureId: t.fixtureId, marketId: market.id },
      });
      if (!existingTip) {
        await prisma.tip.create({
          data: {
            tipsterId: profileId,
            fixtureId: t.fixtureId,
            marketId: market.id,
            oddsId: oddsRecord.id,
            selection: t.selection,
            confidence: t.confidence,
            comment: t.comment,
            status: t.status,
          },
        });
      }
    }
  }

  console.log("✅ Tips created");

  // ─── Follows ──────────────────────────────────────────────────────────────────
  await prisma.follow.upsert({
    where: { followerId_followedId: { followerId: "user-1", followedId: "user-tipster-1" } },
    update: {},
    create: { followerId: "user-1", followedId: "user-tipster-1" },
  });

  await prisma.follow.upsert({
    where: { followerId_followedId: { followerId: "user-1", followedId: "user-tipster-2" } },
    update: {},
    create: { followerId: "user-1", followedId: "user-tipster-2" },
  });

  console.log("✅ Follows created");

  console.log("\n🎉 Seeding complete!\n");
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
