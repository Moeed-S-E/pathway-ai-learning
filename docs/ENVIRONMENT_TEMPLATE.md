# Local Environment Template

Copy [`pathway.env.template`](pathway.env.template) to a private `.env` file in the project root. Do not commit that file or paste real secrets into documentation.

```dotenv
# Optional for local preview. Required to persist source sets, roadmaps, and task completion.
DATABASE_URL=mysql://USER:PASSWORD@HOST:3306/pathway

# Required for live Groq roadmap generation and source-grounded chat.
GROQ_API_KEY=gsk_replace_with_your_key
GROQ_BASE_URL=https://api.groq.com/openai/v1
GROQ_MODEL=llama-3.3-70b-versatile

# Required for live n8n ingestion and retrieval. Use production webhook URLs, not test URLs.
N8N_INGEST_WEBHOOK_URL=https://your-n8n.example/webhook/pathway-ingest
N8N_RETRIEVAL_WEBHOOK_URL=https://your-n8n.example/webhook/pathway-retrieve

# Optional only when the n8n Webhook nodes use header authentication.
# The server sends: Authorization: Bearer <N8N_WEBHOOK_AUTH_TOKEN>
N8N_WEBHOOK_AUTH_HEADER=Authorization
N8N_WEBHOOK_AUTH_TOKEN=replace_with_a_long_random_secret
```

Run `cp docs/pathway.env.template .env`, edit the values, then restart `pnpm dev`; the server reads environment values when it starts.
