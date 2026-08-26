type Message = { role: "system" | "user" | "assistant"; content: string };

export async function askGroq(messages: Message[]) {
  if (!process.env.GROQ_API_KEY) throw new Error("GROQ_API_KEY is required for this action.");
  const response = await fetch(`${process.env.GROQ_BASE_URL || "https://api.groq.com/openai/v1"}/chat/completions`, {
    method: "POST",
    headers: { "content-type": "application/json", Authorization: `Bearer ${process.env.GROQ_API_KEY}` },
    body: JSON.stringify({ model: process.env.GROQ_MODEL || "llama-3.3-70b-versatile", temperature: 0.2, max_completion_tokens: 5500, messages }),
    signal: AbortSignal.timeout(45_000),
  });
  const payload = await response.json() as { choices?: Array<{ message?: { content?: string } }>; error?: { message?: string } };
  if (!response.ok) throw new Error(payload.error?.message || `Groq request failed (${response.status})`);
  const content = payload.choices?.[0]?.message?.content;
  if (!content) throw new Error("Groq returned an empty response.");
  return content;
}
