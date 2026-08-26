# Conventional MERN Project Structure

Pathway deliberately separates browser code from server code. The root is a **pnpm workspace**, not an application runtime. This keeps development, testing, and deployment responsibilities explicit.

| Location | Layer | Purpose |
|---|---|---|
| `client/` | React + Vite | Renders the learning roadmap workspace and calls only `/api/*`. |
| `client/src/services/` | React service layer | Holds the browser request helper, avoiding direct HTTP logic in shared UI modules. |
| `client/src/types/` | React domain layer | Defines the workspace, roadmap, and task shapes used by the UI. |
| `server/src/config/` | Express configuration | Owns MongoDB connection setup. |
| `server/src/models/` | Mongoose data layer | Defines `SourceSet`, `Roadmap`, `StudyTask`, and `ChatMessage` collections. |
| `server/src/routes/` | Express routing layer | Maps REST endpoint paths to controllers. |
| `server/src/controllers/` | Express controller layer | Parses requests, invokes services/models, and sends HTTP responses. |
| `server/src/services/` | Integration layer | Owns outbound n8n and Groq requests. |
| `server/src/middleware/` | Express middleware | Provides API 404 and error handling. |
| `server/src/utils/` | Server utility layer | Holds Zod validation contracts. |
| `n8n/` | Automation backend | Provides the importable RAG ingest/retrieval backend workflow. |

## Request Flow

The React client sends a request to the relevant REST endpoint. The Express route selects its controller. The controller validates the request with `utils/validation.ts`, then uses a Mongoose model for persistence or a service for n8n/Groq communication. The controller serializes an API response to the React client. This keeps UI code, HTTP concerns, database access, and external API logic independent.

## Development Modes

During normal local preview, `pnpm dev` starts the server package and mounts the client Vite middleware. This lets the managed preview use one HTTP origin while preserving the client/server folder split. For conventional standalone development, start `pnpm dev:client` and `pnpm dev:server` in separate terminals; set `CLIENT_API_PROXY_URL` when you want Vite to proxy browser API calls to the Express URL.

In production, build both packages from the root. The Express server serves the static contents of `client/dist` and continues to own all `/api` routes.
