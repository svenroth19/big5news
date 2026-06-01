import type { VercelRequest, VercelResponse } from '@vercel/node';

// Proxy-Funktion fuer Spielresultate und -plaene
export default async function handler(req: VercelRequest, res: VercelResponse) {
  const { league, season, round, team, last } = req.query;
  const params = new URLSearchParams();
  if (league) params.append('league', String(league));
  if (season) params.append('season', String(season));
  if (round)  params.append('round', String(round));
  if (team)   params.append('team', String(team));
  if (last)   params.append('last', String(last));

  try {
    const response = await fetch(
      `https://v3.football.api-sports.io/fixtures?${params.toString()}`,
      { headers: { 'x-apisports-key': process.env.API_FOOTBALL_KEY! } }
    );
    const data = await response.json();
    res.status(200).json(data);
  } catch {
    res.status(500).json({ error: 'API nicht erreichbar' });
  }
}
