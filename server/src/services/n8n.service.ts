function headers() {
  const output: Record<string, string> = { "content-type": "application/json", "x-pathway-client": "mern" };
  if (process.env.N8N_WEBHOOK_AUTH_TOKEN) output[process.env.N8N_WEBHOOK_AUTH_HEADER || "Authorization"] = `Bearer ${process.env.N8N_WEBHOOK_AUTH_TOKEN}`;
  return output;
}

export async function invokeN8n(url: string | undefined, payload: unknown, label: string) {
  if (!url) throw new Error(`${label} n8n webhook URL is not configured.`);
  const response = await fetch(url, { method: "POST", headers: headers(), body: JSON.stringify(payload), signal: AbortSignal.timeout(30_000) });
  const content = await response.text();
  if (!response.ok) throw new Error(`${label} n8n workflow failed (${response.status}): ${content.slice(0, 180)}`);
  return content ? JSON.parse(content) as unknown : {};
}

export function getContext(payload: unknown) {
  return typeof payload === "object" && payload !== null && "context" in payload ? String((payload as { context: unknown }).context) : "";
}
