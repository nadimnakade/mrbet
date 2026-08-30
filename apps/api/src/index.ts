import Fastify from "fastify";
import cors from "@fastify/cors";
import rateLimit from "@fastify/rate-limit";
import { prisma } from "./prisma.js";

const app = Fastify({
  logger: {
    level: process.env.NODE_ENV === "development" ? "info" : "warn",
  },
});

// ─── Plugins ────────────────────────────────────────────────────────────────────

await app.register(cors, {
  origin: process.env.NODE_ENV === "development" ? true : ["https://mrbet.se"],
});

await app.register(rateLimit, {
  max: 100,
  timeWindow: "1 minute",
});

// ─── Health ─────────────────────────────────────────────────────────────────────

app.get("/health", async () => ({
  status: "ok",
  service: "mrbet-api",
  version: "1.0.0",
  timestamp: new Date().toISOString(),
}));

// ─── Stats ──────────────────────────────────────────────────────────────────────

app.get("/api/v1/stats", async () => {
  const [tips, tipsters, operators, fixtures] = await Promise.all([
    prisma.tip.count(),
    prisma.tipsterProfile.count(),
    prisma.operator.count({ where: { active: true } }),
    prisma.fixture.count({ where: { status: "UPCOMING" } }),
  ]);

  return { tips, tipsters, operators, fixtures };
});

// ─── Sports ─────────────────────────────────────────────────────────────────────

app.get("/api/v1/sports", async () => {
  return prisma.sportRecord.findMany({
    where: { active: true },
    include: { leagues: true },
  });
});

// ─── Fixtures ───────────────────────────────────────────────────────────────────

app.get("/api/v1/fixtures", async (request) => {
  const { sport, league, status, from, to } = request.query as Record<string, string>;

  const where: any = {};
  if (sport) where.sportId = sport;
  if (league) where.leagueId = league;
  if (status) where.status = status;
  if (from || to) {
    where.kickoff = {};
    if (from) where.kickoff.gte = new Date(from);
    if (to) where.kickoff.lte = new Date(to);
  }

  return prisma.fixture.findMany({
    where,
    include: {
      league: true,
      sport: true,
      markets: {
        include: { odds: { where: { active: true }, orderBy: { value: "desc" } } },
      },
    },
    orderBy: { kickoff: "asc" },
    take: 50,
  });
});

app.get("/api/v1/fixtures/:id", async (request) => {
  const { id } = request.params as { id: string };

  return prisma.fixture.findUnique({
    where: { id },
    include: {
      league: true,
      sport: true,
      markets: {
        include: {
          odds: { where: { active: true }, orderBy: { value: "desc" } },
          tips: {
            include: {
              tipster: { include: { user: true } },
            },
            orderBy: { createdAt: "desc" },
          },
        },
      },
    },
  });
});

// ─── Markets ────────────────────────────────────────────────────────────────────

app.get("/api/v1/markets", async (request) => {
  const { fixtureId, type } = request.query as Record<string, string>;

  const where: any = {};
  if (fixtureId) where.fixtureId = fixtureId;
  if (type) where.type = type;

  return prisma.market.findMany({
    where,
    include: {
      odds: { where: { active: true } },
      fixture: true,
    },
  });
});

// ─── Odds ───────────────────────────────────────────────────────────────────────

app.get("/api/v1/odds", async (request) => {
  const { marketId, provider } = request.query as Record<string, string>;

  const where: any = {};
  if (marketId) where.marketId = marketId;
  if (provider) where.provider = provider;
  where.active = true;

  return prisma.odds.findMany({
    where,
    include: { market: true },
    orderBy: { value: "desc" },
  });
});

app.post("/api/v1/odds", async (request, reply) => {
  const { marketId, provider, outcome, value } = request.body as any;

  if (!marketId || !provider || !outcome || !value) {
    return reply.status(400).send({ error: "Missing required fields" });
  }

  const odds = await prisma.odds.create({
    data: { marketId, provider, outcome, value },
  });

  return reply.status(201).send(odds);
});

// ─── Tips ───────────────────────────────────────────────────────────────────────

app.get("/api/v1/tips", async (request) => {
  const { tipsterId, fixtureId, status, limit, offset } = request.query as Record<string, string>;

  const where: any = {};
  if (tipsterId) where.tipsterId = tipsterId;
  if (fixtureId) where.fixtureId = fixtureId;
  if (status) where.status = status;

  return prisma.tip.findMany({
    where,
    include: {
      tipster: { include: { user: true } },
      fixture: { include: { league: true } },
      market: true,
      odds: true,
    },
    orderBy: { createdAt: "desc" },
    take: parseInt(limit || "20"),
    skip: parseInt(offset || "0"),
  });
});

app.post("/api/v1/tips", async (request, reply) => {
  const { tipsterId, fixtureId, marketId, oddsId, selection, stake, confidence, comment } =
    request.body as any;

  if (!tipsterId || !fixtureId || !marketId || !selection) {
    return reply.status(400).send({ error: "Missing required fields" });
  }

  const tip = await prisma.tip.create({
    data: {
      tipsterId,
      fixtureId,
      marketId,
      oddsId,
      selection,
      stake: stake || 1,
      confidence,
      comment,
    },
    include: {
      tipster: { include: { user: true } },
      fixture: true,
      market: true,
      odds: true,
    },
  });

  return reply.status(201).send(tip);
});

// ─── Tipsters ───────────────────────────────────────────────────────────────────

app.get("/api/v1/tipsters", async (request) => {
  const { sort, sport, limit } = request.query as Record<string, string>;

  const orderBy: any = {};
  if (sort === "roi") orderBy.roi = "desc";
  else if (sort === "winRate") orderBy.winRate = "desc";
  else if (sort === "profit") orderBy.profit = "desc";
  else orderBy.rank = "asc";

  return prisma.tipsterProfile.findMany({
    where: sport ? { speciality: { contains: sport, mode: "insensitive" } } : {},
    include: { user: true, _count: { select: { tips: true, reviews: true } } },
    orderBy,
    take: parseInt(limit || "20"),
  });
});

app.get("/api/v1/tipsters/:id", async (request) => {
  const { id } = request.params as { id: string };

  return prisma.tipsterProfile.findUnique({
    where: { id },
    include: {
      user: true,
      tips: {
        include: {
          fixture: { include: { league: true } },
          market: true,
          odds: true,
        },
        orderBy: { createdAt: "desc" },
        take: 20,
      },
      reviews: {
        include: { user: true },
        orderBy: { createdAt: "desc" },
        take: 10,
      },
    },
  });
});

// ─── Operators ──────────────────────────────────────────────────────────────────

app.get("/api/v1/operators", async (request) => {
  const { featured, sort } = request.query as Record<string, string>;

  const where: any = { active: true };
  if (featured === "true") where.featured = true;

  const orderBy: any =
    sort === "rating" ? { rating: "desc" } : { featured: "desc" };

  return prisma.operator.findMany({
    where,
    include: { _count: { select: { reviews: true } } },
    orderBy,
  });
});

app.get("/api/v1/operators/:slug", async (request) => {
  const { slug } = request.params as { slug: string };

  return prisma.operator.findUnique({
    where: { slug },
    include: {
      reviews: {
        include: { user: true },
        orderBy: { createdAt: "desc" },
      },
    },
  });
});

// ─── Affiliate Tracking ─────────────────────────────────────────────────────────

app.post("/api/v1/affiliate/click", async (request, reply) => {
  const { operatorId, source, url } = request.body as any;

  if (!operatorId || !url) {
    return reply.status(400).send({ error: "Missing required fields" });
  }

  const click = await prisma.affiliateClick.create({
    data: {
      operatorId,
      source: source || "direct",
      url,
      ipHash: null, // hash in production
    },
  });

  return reply.status(201).send({ id: click.id });
});

// ─── Leaderboard ────────────────────────────────────────────────────────────────

app.get("/api/v1/leaderboard", async (request) => {
  const { period } = request.query as { period?: string };

  const where: any = { period: period || "monthly" };

  return prisma.leaderboardSnapshot.findMany({
    where,
    orderBy: { rank: "asc" },
    take: 20,
  });
});

// ─── Start Server ───────────────────────────────────────────────────────────────

const PORT = parseInt(process.env.PORT || "3001");
const HOST = process.env.HOST || "0.0.0.0";

try {
  await app.listen({ port: PORT, host: HOST });
  console.log(`\n🚀 MrBet API running at http://${HOST}:${PORT}\n`);
} catch (err) {
  app.log.error(err);
  process.exit(1);
}
