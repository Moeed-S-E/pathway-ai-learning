# Import the Unified Pathway n8n Backend

Import [`n8n/pathway-mern-backend.json`](../n8n/pathway-mern-backend.json) through the n8n editor’s **Import from File** action. It is one workflow containing two independent Webhook trigger branches.

| Branch | Production webhook URL to copy | Called by Express route | Required n8n response |
|---|---|---|---|
| **Ingest Webhook** | `/webhook/pathway-ingest` | `POST /api/ingest` | `{ "context": "...", "chunkCount": 0 }` |
| **Retrieve Webhook** | `/webhook/pathway-retrieve` | `POST /api/chat` | `{ "context": "..." }` |

After import, configure this workflow’s environment variables or replace the two HTTP Request credential blocks with secure n8n credentials:

```dotenv
PATHWAY_EMBEDDING_URL=https://your-embedding-provider/v1/embeddings
PATHWAY_EMBEDDING_API_KEY=your_embedding_key
PATHWAY_EMBEDDING_MODEL=your_embedding_model
PATHWAY_QDRANT_URL=https://your-qdrant-instance
PATHWAY_QDRANT_API_KEY=your_qdrant_key
PATHWAY_QDRANT_COLLECTION=pathway_chunks
```

Create the Qdrant collection before activating the workflow. Its vector dimension must match the configured embedding model. Activate the workflow, then copy its two **production** URLs to Pathway’s `.env` file:

```dotenv
N8N_INGEST_WEBHOOK_URL=https://your-n8n.example/webhook/pathway-ingest
N8N_RETRIEVAL_WEBHOOK_URL=https://your-n8n.example/webhook/pathway-retrieve
```

> The retrieval branch filters every vector query by `sourceSetId`. Keep that filter: it prevents documentation belonging to one learner’s source set from being returned for another source set.

The workflow export intentionally has no embedded credentials. n8n supports importing workflow JSON directly through the editor. [1]

## Reference

[1] [n8n workflow import and export](https://docs.n8n.io/build/manage-workflows/export-and-import)
