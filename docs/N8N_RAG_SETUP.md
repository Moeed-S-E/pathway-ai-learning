# n8n RAG Setup for the MERN Pathway App

The Express API calls two n8n **production** webhooks. Import the matching JSON files from the project’s `n8n/` directory, configure credentials inside n8n, publish both workflows, and place the production URLs in the server `.env` file.

| Workflow export | Webhook path | Express request | Required response |
|---|---|---|---|
| `pathway-ingest.json` | `pathway-ingest` | `sourceSetId`, `sources`, `learningTarget`, `timeline` | `{ "context": "..." }` |
| `pathway-retrieve.json` | `pathway-retrieve` | `sourceSetId`, `question`, `sources`, `roadmapSummary` | `{ "context": "..." }` |

## Ingestion Flow

The ingestion JSON runs **Webhook → Normalize Sources → Fetch Documentation → Extract and Chunk Documents → Create Chunk Embeddings → Prepare Vector Points → Upsert Qdrant Point → Respond to Pathway**. It stores every Qdrant point with `sourceSetId`, `source`, and `text` payload fields. Its response includes a compact document context for the Groq roadmap request.

Create the Qdrant collection before executing the workflow. Its vector size must match your embedding model. Configure the following inside n8n rather than exposing any value to the React client:

```dotenv
PATHWAY_EMBEDDING_URL=https://your-embedding-provider/v1/embeddings
PATHWAY_EMBEDDING_API_KEY=your_embedding_key
PATHWAY_EMBEDDING_MODEL=your_embedding_model
PATHWAY_QDRANT_URL=https://your-qdrant-instance
PATHWAY_QDRANT_API_KEY=your_qdrant_key
PATHWAY_QDRANT_COLLECTION=pathway_chunks
```

## Retrieval Flow

The retrieval JSON runs **Webhook → Validate Query → Create Query Embedding → Build Filtered Query → Query Qdrant → Format Grounded Context → Respond to Pathway**. It must keep the Qdrant `sourceSetId` filter intact. The Express `/api/chat` route uses the returned context as the evidence boundary for Groq.

> The workflow exports intentionally contain no credential values. n8n supports importing a workflow JSON file through the editor’s **Import from File** action. [1]

## Server Configuration

Copy `docs/pathway.env.template` to `.env`, then set `N8N_INGEST_WEBHOOK_URL` and `N8N_RETRIEVAL_WEBHOOK_URL` to the published workflow endpoints. If Webhook Header authentication is enabled, set the same token in both n8n workflows and in `N8N_WEBHOOK_AUTH_TOKEN`.

## Reference

[1] [n8n workflow import and export](https://docs.n8n.io/build/manage-workflows/export-and-import)
