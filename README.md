# Pathway — Conventional MERN RAG Learning Roadmaps

Pathway is structured as a standard **MERN workspace**. The React/Vite frontend and Express/Mongoose backend are independent applications under `client/` and `server/`; the repository root only coordinates workspace commands, documentation, and n8n workflow exports. The product begins with **zero dummy learning data**.

## Repository Layout

```text
pathway-mern-workspace/
├── client/                         # Independent React + Vite application
│   ├── src/
│   │   ├── services/pathwayApi.ts   # Browser API client
│   │   ├── types/pathway.ts         # Shared client domain types
│   │   ├── App.tsx                  # Learning workspace page
│   │   └── main.tsx                 # React entry point
│   ├── package.json
│   └── vite.config.ts
├── server/                         # Independent Express + MongoDB application
│   ├── src/
│   │   ├── config/                  # Database configuration
│   │   ├── controllers/             # HTTP request handlers
│   │   ├── middleware/              # Error and route middleware
│   │   ├── models/                  # Mongoose schemas
│   │   ├── routes/                  # Express route modules
│   │   ├── services/                # Groq and n8n clients
│   │   ├── utils/                   # Validation contracts
│   │   ├── app.ts                   # Express application composition
│   │   └── server.ts                # HTTP server entry point
│   ├── tests/                       # Server tests
│   └── package.json
├── n8n/                             # Importable n8n workflow JSON
├── docs/                            # Local setup and workflow guides
├── package.json                     # Workspace command coordinator
└── pnpm-workspace.yaml
```

The detailed module reference is in [`docs/PROJECT_STRUCTURE.md`](docs/PROJECT_STRUCTURE.md).

## Local Development

Install dependencies once from the repository root, copy the local configuration template, then run the combined development command.

```bash
pnpm install
cp docs/pathway.env.template .env
pnpm dev
```

`pnpm dev` runs the Express server and mounts the Vite React client for local preview. You can work on either application independently with the following commands.

| Command | Responsibility |
|---|---|
| `pnpm dev:client` | Runs the React/Vite frontend independently. |
| `pnpm dev:server` | Runs the Express/Mongoose API independently. |
| `pnpm check` | Runs TypeScript checks in both applications. |
| `pnpm test` | Runs backend validation tests. |
| `pnpm build` | Builds `client/dist` and `server/dist` independently. |
| `pnpm start` | Starts the built Express server, which serves `client/dist`. |

## Configuration

Copy [`docs/pathway.env.template`](docs/pathway.env.template) to a private root `.env` file. Do not commit real connection strings or API keys.

| Variable | Server responsibility |
|---|---|
| `MONGODB_URI` | Persists source sets, roadmaps, study tasks, and chat messages. |
| `GROQ_API_KEY` | Generates structured roadmaps and grounded chat responses. |
| `N8N_INGEST_WEBHOOK_URL` | Sends source URLs to the n8n ingestion branch. |
| `N8N_RETRIEVAL_WEBHOOK_URL` | Requests source-set-filtered context at chat time. |
| `N8N_WEBHOOK_AUTH_HEADER` / `N8N_WEBHOOK_AUTH_TOKEN` | Optional header authentication for both webhook routes. |

## n8n Backend

Import the single backend export at [`n8n/pathway-mern-backend.json`](n8n/pathway-mern-backend.json). It contains two Webhook trigger branches: `pathway-ingest` for fetch/chunk/embed/Qdrant upsert and `pathway-retrieve` for source-set-filtered query retrieval. The import and environment setup guide is [`docs/N8N_UNIFIED_BACKEND.md`](docs/N8N_UNIFIED_BACKEND.md).

## Express API

| Endpoint | Controller layer | Function |
|---|---|---|
| `GET /api/workspace` | `workspace.controller.ts` | Loads the latest persisted workspace or a stable empty state. |
| `POST /api/ingest` | `ingestion.controller.ts` | Validates URLs, persists a source set, then invokes n8n ingestion. |
| `POST /api/roadmap` | `roadmap.controller.ts` | Uses ingested context with Groq and creates real study tasks. |
| `POST /api/chat` | `chat.controller.ts` | Retrieves relevant source context through n8n and calls Groq. |
| `PATCH /api/tasks/:taskId` | `task.controller.ts` | Persists task completion. |
