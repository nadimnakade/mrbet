# 🎰 MrBet.se

Sveriges bästa speltips & tipstjänster — en komplett plattform för betting
tips, tipsterjämförelse och operatörs jämförelse.

## 🏗️ Arkitektur

```
┌─────────────────────────────────────────────────────────┐
│                     MrBet.se Stack                       │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  ┌──────────────┐    ┌──────────────┐    ┌────────────┐ │
│  │   Next.js    │    │  Domain API  │    │  Workers   │ │
│  │  (Web App)   │───▶│  (Fastify)   │    │  (BullMQ)  │ │
│  │  Port 3000   │    │  Port 3001   │    │  Docker    │ │
│  └──────┬───────┘    └──────┬───────┘    └─────┬──────┘ │
│         │                   │                   │        │
│         ▼                   ▼                   ▼        │
│  ┌──────────────┐    ┌──────────────┐    ┌────────────┐ │
│  │  Storyblok   │    │  PostgreSQL  │    │   Redis    │ │
│  │    (CMS)     │    │   (Data)     │    │  (Cache)   │ │
│  └──────────────┘    └──────────────┘    └────────────┘ │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

## 📦 Tech Stack

| Layer       | Technology                        |
|-------------|-----------------------------------|
| Frontend    | Next.js 15 + React 19 + TypeScript |
| CMS         | Storyblok                         |
| Backend     | Fastify + TypeScript              |
| Database    | PostgreSQL 16                     |
| Cache/Queue | Redis 7 + BullMQ                  |
| ORM         | Prisma 6                          |
| Styling     | Tailwind CSS 3                    |
| Testing     | Vitest + Playwright               |
| Container   | Docker + Docker Compose           |

## 🚀 Quick Start

### Prerequisites

- Node.js 20+
- Docker + Docker Compose
- npm 10+

### 1. Start databases

```bash
docker compose up -d postgres redis
```

### 2. Install dependencies

```bash
npm install
```

### 3. Setup database

```bash
npx prisma generate
npx prisma db push
npm run db:seed
```

### 4. Start development

```bash
npm run dev
```

This starts:
- **Next.js** at http://localhost:3000
- **Domain API** at http://localhost:3001

### 5. (Optional) Full stack with Docker

```bash
docker compose up -d
```

## 📁 Project Structure

```
mrbet-se/
├── apps/
│   ├── web/                    # Next.js frontend
│   │   ├── src/app/            # App router pages
│   │   ├── src/lib/            # Utilities (Prisma, etc.)
│   │   └── Dockerfile
│   └── api/                    # Domain API (Fastify)
│       ├── src/                # Routes & services
│       └── Dockerfile
├── prisma/
│   ├── schema.prisma           # Database schema
│   └── seed.ts                 # Seed data
├── packages/                   # Shared packages (future)
├── docker-compose.yml          # Local dev stack
└── package.json                # Monorepo root
```

## 🎯 Pages

| Route             | Description                           |
|-------------------|---------------------------------------|
| `/`               | Hem — Hero, tips, tipsters, operators |
| `/tips`           | Alla speltips med filter              |
| `/tips/:id`       | Enskild match med tips och odds       |
| `/tipsters`       | Topplista över tipstjänster           |
| `/tipsters/:slug` | Tipster-profil med statistik          |
| `/live`           | Live och kommande matcher             |
| `/betting-sidor`  | Jämförelse av bettingsidor            |
| `/guider`         | Spelguider och artiklar               |

## 🔌 API Endpoints

| Method | Endpoint                        | Description             |
|--------|---------------------------------|-------------------------|
| GET    | `/health`                       | Health check            |
| GET    | `/api/v1/stats`                 | Platform statistics     |
| GET    | `/api/v1/sports`                | All sports              |
| GET    | `/api/v1/fixtures`              | List fixtures           |
| GET    | `/api/v1/fixtures/:id`          | Fixture with markets    |
| GET    | `/api/v1/markets`               | List markets            |
| GET    | `/api/v1/odds`                  | Current odds            |
| POST   | `/api/v1/odds`                  | Ingest odds             |
| GET    | `/api/v1/tips`                  | List tips               |
| POST   | `/api/v1/tips`                  | Create tip              |
| GET    | `/api/v1/tipsters`              | Leaderboard             |
| GET    | `/api/v1/tipsters/:id`          | Tipster profile         |
| GET    | `/api/v1/operators`             | List operators          |
| GET    | `/api/v1/operators/:slug`       | Operator detail         |
| POST   | `/api/v1/affiliate/click`       | Track affiliate click   |
| GET    | `/api/v1/leaderboard`           | Leaderboard snapshot    |

## 🇸🇪 Swedish Compliance

- 🛡️ **Spelinspektionen** — Alla operatörer licensierade
- 📞 **Stödlinjen** — 020-819 100
- 🔞 **18+** — Åldersgräns synlig på alla sidor
- 📜 **Ansvarsfullt spel** — Information och länkar till stöd

## ⚠️ Requirements Needing Confirmation

> **Flagged items requiring Game Lounge confirmation:**

1. **Svenska Spel data access** — API access for odds/statistics
2. **Sports provider contracts** — Odds API provider agreements
3. **Historical tipster data** — Migration of existing tipster profiles
4. **Swedish compliance** — Full legal review of content and disclaimers
5. **Storyblok space setup** — CMS configuration and content models
6. **Affiliate tracking** — Commission structures and tracking pixels

## 📊 Performance Targets

- LCP: ≤2.5s
- INP: ≤200ms
- CLS: ≤0.10
- Concurrent users: 1,000+

## 📝 License

Proprietary — MrBet.se / Game Lounge
