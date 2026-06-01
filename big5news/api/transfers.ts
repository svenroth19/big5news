import type { VercelRequest, VercelResponse } from '@vercel/node';

// Proxy-Funktion fuer Transferdaten
export default async function handler(req: VercelRequest, res: VercelResponse) {
  const { player, team } = req.query;
  const params = new URLSearchParams();
  if (player) params.append('player', String(player));
  if (team)   params.append('team', String(team));

  try {
    const response = await fetch(
      `https://v3.football.api-sports.io/transfers?${params.toString()}`,
      { headers: { 'x-apisports-key': process.env.API_FOOTBALL_KEY! } }
    );
    const data = await response.json();
    res.status(200).json(data);
  } catch {
    res.status(500).json({ error: 'API nicht erreichbar' });
  }
}
