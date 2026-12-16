export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  if (JSON.stringify(req.body || {}).length > 10000) return res.status(413).end();

  const r = await fetch(
    'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': process.env.GEMINI_API_KEY
      },
      body: JSON.stringify(req.body)
    }
  );
  res.status(r.status).json(await r.json());
}