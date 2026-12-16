export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  if (JSON.stringify(req.body || {}).length > 10000) return res.status(413).end();

  let status = 503, data = {};
  for (const model of ['gemini-3.8-flash', 'gemini-3.5-flash-lite']) {
    const r = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': process.env.GEMINI_API_KEY
        },
        body: JSON.stringify(req.body)
      }
    );
    status = r.status;
    data = await r.json();
    if (status !== 503 && status !== 429) break;
  }
  res.status(status).json(data);
}
