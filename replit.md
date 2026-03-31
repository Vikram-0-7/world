# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)
- **AI**: OpenAI gpt-5.2 via Replit AI Integrations (no user key needed)
- **Map**: react-simple-maps with world-atlas topojson

## Structure

```text
artifacts-monorepo/
├── artifacts/              # Deployable applications
│   ├── api-server/         # Express API server
│   └── ai-world-map/       # React + Vite frontend (interactive world map)
├── lib/                    # Shared libraries
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   ├── db/                 # Drizzle ORM schema + DB connection
│   ├── integrations-openai-ai-server/  # OpenAI server-side client
│   └── integrations-openai-ai-react/   # OpenAI React hooks
├── scripts/                # Utility scripts
├── pnpm-workspace.yaml
├── tsconfig.base.json
├── tsconfig.json
└── package.json
```

## Features

### AI World Map (`artifacts/ai-world-map`)

- Interactive full-screen world map with 40+ countries
- Click any country to chat with an AI agent that speaks/thinks like a local
- Each country AI has unique personality, cultural context, tone, and knowledge
- Streaming chat responses (SSE) for real-time message display
- Conversation history persisted in PostgreSQL
- Country search functionality
- Dark oceanic theme with golden continents and AI pins
- Smooth framer-motion animations on chat panel open/close

### API Server (`artifacts/api-server`)

**Routes:**
- `GET /api/healthz` — health check
- `GET /api/countries` — list all countries with AI metadata
- `GET /api/countries/:code` — get country by ISO code
- `GET /api/openai/conversations` — list all chat conversations
- `POST /api/openai/conversations` — create new conversation
- `GET /api/openai/conversations/:id` — get conversation with messages
- `DELETE /api/openai/conversations/:id` — delete conversation
- `GET /api/openai/conversations/:id/messages` — list messages
- `POST /api/openai/conversations/:id/messages` — send message (SSE stream)

**Key files:**
- `artifacts/api-server/src/data/countries.ts` — country data + system prompt builder
- `artifacts/api-server/src/routes/countries.ts` — country routes
- `artifacts/api-server/src/routes/openai.ts` — chat/AI routes

## Agent Architecture

### CountryAgent (`artifacts/api-server/src/agent/country-agent.ts`)
Full agentic loop with OpenAI tool-calling. Tools: `getCountryFacts`, `getFoodInfo`, `getCulturalTraditions`, `getLocalPerspective`, `compareCountries`. Emits typed SSE events: `tool_call`, `tool_result`, `rag_context`, `content`, `done`.

### RAG Layer (`artifacts/api-server/src/agent/rag.ts`)
BM25-style keyword retriever — tokenizes the user query, scores knowledge chunks by term frequency + tag matching, returns top-k relevant chunks injected into the system prompt as "RETRIEVED KNOWLEDGE."

### Knowledge Base (`artifacts/api-server/src/agent/knowledge-base.ts`)
Rich structured knowledge chunks for 25+ countries covering: culture, food, history, festivals, daily life, work, technology, sports, language.

## Database Schema

- `conversations` — chat sessions (id, title, country_code, created_at)
- `messages` — chat messages (id, conversation_id, role, content, created_at)
- `country_clicks` — analytics tracking per-country click events (id, country_code, clicked_at)
- `suggestion_cache` — AI-generated suggested questions per country, cached 24h (id, country_code, suggestions JSON, generated_at, expires_at)

## TypeScript & Composite Projects

Every package extends `tsconfig.base.json` which sets `composite: true`.

- **Always typecheck from the root** — run `pnpm run typecheck`
- **`emitDeclarationOnly`** — only emit `.d.ts` files during typecheck

## Root Scripts

- `pnpm run build` — runs `typecheck` first, then recursively builds
- `pnpm run typecheck` — runs `tsc --build --emitDeclarationOnly`

## Development

- `pnpm --filter @workspace/api-server run dev` — start API server
- `pnpm --filter @workspace/ai-world-map run dev` — start frontend
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API client/zod
- `pnpm --filter @workspace/db run push` — push DB schema changes
