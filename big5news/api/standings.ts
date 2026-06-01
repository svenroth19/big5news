import type { VercelRequest, VercelResponse } from '@vercel/node';

// Proxy-Funktion fuer Ligatabellen – der API-Key bleibt serverseitig
export default async function handler(req: VercelRequest, res: VercelResponse) {
  const { league, season } = req.query;
  try {
    const response = await fetch(
      `https://v3.football.api-sports.io/standings?league=${league}&season=${season}`,
      { headers: { 'x-apisports-key': process.env.API_FOOTBALL_KEY! } }
    );
    const data = await response.json();
    res.status(200).json(data);
  } catch {
    res.status(500).json({ error: 'API nicht erreichbar' });
  }
}
