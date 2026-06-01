// Statische Fallback-Daten fuer alle 5 Ligen.
// Werden automatisch verwendet, wenn ein API-Call fehlschlaegt.
import type { StandingEntry, MatchResult, Transfer, Team } from '../types/football';

// Hilfsfunktion: Team-Objekt erstellen
const t = (id: number, name: string, shortName: string, initials: string, color: string): Team => ({
  id, name, shortName, initials, color,
});

// ── Premier League (ID: 39) ──────────────────────────────────────────────────

const PL_TEAMS = {
  mancity:   t(50,  'Manchester City',    'Man City',    'MC', '#6CABDD'),
  arsenal:   t(42,  'Arsenal',            'Arsenal',     'AR', '#EF0107'),
  liverpool: t(40,  'Liverpool',          'Liverpool',   'LI', '#C8102E'),
  chelsea:   t(49,  'Chelsea',            'Chelsea',     'CH', '#034694'),
  tottenham: t(47,  'Tottenham',          'Spurs',       'TH', '#132257'),
  newcastle: t(34,  'Newcastle United',   'Newcastle',   'NU', '#241F20'),
  manu:      t(33,  'Manchester United',  'Man United',  'MU', '#DA291C'),
  brighton:  t(51,  'Brighton',           'Brighton',    'BH', '#0057B8'),
  aston:     t(66,  'Aston Villa',        'Aston Villa', 'AV', '#95BFE5'),
  west:      t(76,  'West Ham',           'West Ham',    'WH', '#7A263A'),
  wolves:    t(39,  'Wolverhampton',      'Wolves',      'WO', '#FDB913'),
  everton:   t(45,  'Everton',            'Everton',     'EV', '#003399'),
  brentford: t(55,  'Brentford',          'Brentford',   'BR', '#E30613'),
  fulham:    t(36,  'Fulham',             'Fulham',      'FU', '#FFFFFF'),
  crystal:   t(52,  'Crystal Palace',     'C. Palace',   'CP', '#1B458F'),
  nottm:     t(65,  'Nottm Forest',       'Forest',      'NF', '#DD0000'),
  bournem:   t(35,  'Bournemouth',        'Bournemouth', 'BO', '#DA291C'),
  luton:     t(1359,'Luton Town',         'Luton',       'LT', '#F78F1E'),
  burnley:   t(44,  'Burnley',            'Burnley',     'BU', '#6C1D45'),
  sheff:     t(62,  'Sheffield United',   'Sheff Utd',   'SU', '#EE2737'),
};

export const PL_STANDINGS: StandingEntry[] = [
  { rank: 1,  team: PL_TEAMS.mancity,   played: 38, won: 28, drawn: 5,  lost: 5,  goalsFor: 96, goalsAgainst: 45, goalDiff: 51, points: 89, form: 'WWWDW' },
  { rank: 2,  team: PL_TEAMS.arsenal,   played: 38, won: 28, drawn: 5,  lost: 5,  goalsFor: 91, goalsAgainst: 29, goalDiff: 62, points: 89, form: 'WWWWW' },
  { rank: 3,  team: PL_TEAMS.liverpool, played: 38, won: 24, drawn: 10, lost: 4,  goalsFor: 86, goalsAgainst: 41, goalDiff: 45, points: 82, form: 'DWWWW' },
  { rank: 4,  team: PL_TEAMS.aston,     played: 38, won: 20, drawn: 8,  lost: 10, goalsFor: 76, goalsAgainst: 61, goalDiff: 15, points: 68, form: 'LWWWL' },
  { rank: 5,  team: PL_TEAMS.tottenham, played: 38, won: 20, drawn: 6,  lost: 12, goalsFor: 74, goalsAgainst: 61, goalDiff: 13, points: 66, form: 'WWLWW' },
  { rank: 6,  team: PL_TEAMS.chelsea,   played: 38, won: 18, drawn: 9,  lost: 11, goalsFor: 77, goalsAgainst: 63, goalDiff: 14, points: 63, form: 'DWLDW' },
  { rank: 7,  team: PL_TEAMS.newcastle, played: 38, won: 18, drawn: 6,  lost: 14, goalsFor: 85, goalsAgainst: 62, goalDiff: 23, points: 60, form: 'LWWDL' },
  { rank: 8,  team: PL_TEAMS.manu,      played: 38, won: 18, drawn: 6,  lost: 14, goalsFor: 57, goalsAgainst: 58, goalDiff: -1, points: 60, form: 'LLDWW' },
  { rank: 9,  team: PL_TEAMS.west,      played: 38, won: 14, drawn: 10, lost: 14, goalsFor: 60, goalsAgainst: 74, goalDiff: -14,points: 52, form: 'WDLDL' },
  { rank: 10, team: PL_TEAMS.brighton,  played: 38, won: 12, drawn: 15, lost: 11, goalsFor: 55, goalsAgainst: 53, goalDiff: 2,  points: 51, form: 'DDWDD' },
  { rank: 11, team: PL_TEAMS.wolves,    played: 38, won: 13, drawn: 7,  lost: 18, goalsFor: 50, goalsAgainst: 65, goalDiff: -15,points: 46, form: 'LLWDL' },
  { rank: 12, team: PL_TEAMS.fulham,    played: 38, won: 13, drawn: 7,  lost: 18, goalsFor: 55, goalsAgainst: 61, goalDiff: -6, points: 46, form: 'WLWDL' },
  { rank: 13, team: PL_TEAMS.brentford, played: 38, won: 10, drawn: 9,  lost: 19, goalsFor: 56, goalsAgainst: 65, goalDiff: -9, points: 39, form: 'DLLDW' },
  { rank: 14, team: PL_TEAMS.crystal,   played: 38, won: 10, drawn: 9,  lost: 19, goalsFor: 40, goalsAgainst: 63, goalDiff: -23,points: 39, form: 'LWLDL' },
  { rank: 15, team: PL_TEAMS.everton,   played: 38, won: 13, drawn: 10, lost: 15, goalsFor: 40, goalsAgainst: 51, goalDiff: -11,points: 36, form: 'DLDLL' },
  { rank: 16, team: PL_TEAMS.nottm,     played: 38, won: 9,  drawn: 9,  lost: 20, goalsFor: 49, goalsAgainst: 67, goalDiff: -18,points: 36, form: 'WLLDL' },
  { rank: 17, team: PL_TEAMS.bournem,   played: 38, won: 8,  drawn: 12, lost: 18, goalsFor: 54, goalsAgainst: 67, goalDiff: -13,points: 36, form: 'DLDLD' },
  { rank: 18, team: PL_TEAMS.luton,     played: 38, won: 6,  drawn: 8,  lost: 24, goalsFor: 52, goalsAgainst: 85, goalDiff: -33,points: 26, form: 'LLLLL' },
  { rank: 19, team: PL_TEAMS.burnley,   played: 38, won: 5,  drawn: 8,  lost: 25, goalsFor: 35, goalsAgainst: 87, goalDiff: -52,points: 23, form: 'LLLLL' },
  { rank: 20, team: PL_TEAMS.sheff,     played: 38, won: 3,  drawn: 7,  lost: 28, goalsFor: 35, goalsAgainst: 104,goalDiff: -69,points: 16, form: 'LLLLL' },
];

// ── La Liga (ID: 140) ────────────────────────────────────────────────────────

const LL_TEAMS = {
  madrid:    t(541, 'Real Madrid',        'R. Madrid',   'RM', '#00529F'),
  barca:     t(529, 'FC Barcelona',       'Barcelona',   'BA', '#A50044'),
  girona:    t(543, 'Girona',             'Girona',      'GI', '#CC0000'),
  atletico:  t(530, 'Atletico Madrid',    'Atletico',    'AT', '#CB3524'),
  athletic:  t(531, 'Athletic Club',      'Athletic',    'AC', '#EE2523'),
  sociedad:  t(548, 'Real Sociedad',      'R. Sociedad', 'RS', '#006CB4'),
  betis:     t(543, 'Real Betis',         'Betis',       'RB', '#00A650'),
  las_palmas:t(728, 'Las Palmas',         'Las Palmas',  'LP', '#FFC200'),
  getafe:    t(546, 'Getafe',             'Getafe',      'GE', '#0B4EA2'),
  alaves:    t(542, 'Deportivo Alaves',   'Alaves',      'DA', '#1C5A94'),
  sevilla:   t(536, 'Sevilla',            'Sevilla',     'SE', '#D81920'),
  villarreal:t(533, 'Villarreal',         'Villarreal',  'VI', '#FFE000'),
  rayo:      t(728, 'Rayo Vallecano',     'Rayo',        'RV', '#CC0000'),
  mallorca:  t(798, 'Mallorca',           'Mallorca',    'MA', '#EE2523'),
  osasuna:   t(727, 'Osasuna',            'Osasuna',     'OS', '#D81920'),
  cadiz:     t(724, 'Cadiz',              'Cadiz',       'CA', '#F5CB02'),
  celta:     t(541, 'Celta Vigo',         'Celta',       'CV', '#75AADB'),
  granada:   t(715, 'Granada',            'Granada',     'GR', '#EE2523'),
  valencia:  t(532, 'Valencia',           'Valencia',    'VA', '#FF7010'),
  almeria:   t(723, 'Almeria',            'Almeria',     'AL', '#CE1126'),
};

export const LL_STANDINGS: StandingEntry[] = [
  { rank: 1,  team: LL_TEAMS.madrid,     played: 38, won: 29, drawn: 8,  lost: 1,  goalsFor: 87, goalsAgainst: 26, goalDiff: 61, points: 95, form: 'WWWWW' },
  { rank: 2,  team: LL_TEAMS.barca,      played: 38, won: 26, drawn: 7,  lost: 5,  goalsFor: 79, goalsAgainst: 44, goalDiff: 35, points: 85, form: 'WWDWW' },
  { rank: 3,  team: LL_TEAMS.girona,     played: 38, won: 25, drawn: 6,  lost: 7,  goalsFor: 85, goalsAgainst: 46, goalDiff: 39, points: 81, form: 'WWLWW' },
  { rank: 4,  team: LL_TEAMS.atletico,   played: 38, won: 24, drawn: 7,  lost: 7,  goalsFor: 70, goalsAgainst: 43, goalDiff: 27, points: 79, form: 'DWWWD' },
  { rank: 5,  team: LL_TEAMS.athletic,   played: 38, won: 19, drawn: 8,  lost: 11, goalsFor: 61, goalsAgainst: 43, goalDiff: 18, points: 65, form: 'WWLWL' },
  { rank: 6,  team: LL_TEAMS.sociedad,   played: 38, won: 16, drawn: 12, lost: 10, goalsFor: 51, goalsAgainst: 39, goalDiff: 12, points: 60, form: 'DWWDD' },
  { rank: 7,  team: LL_TEAMS.betis,      played: 38, won: 14, drawn: 12, lost: 12, goalsFor: 58, goalsAgainst: 56, goalDiff: 2,  points: 54, form: 'WLDWL' },
  { rank: 8,  team: LL_TEAMS.las_palmas, played: 38, won: 14, drawn: 8,  lost: 16, goalsFor: 46, goalsAgainst: 54, goalDiff: -8, points: 50, form: 'WDLWL' },
  { rank: 9,  team: LL_TEAMS.getafe,     played: 38, won: 14, drawn: 6,  lost: 18, goalsFor: 37, goalsAgainst: 48, goalDiff: -11,points: 48, form: 'LLWWD' },
  { rank: 10, team: LL_TEAMS.alaves,     played: 38, won: 13, drawn: 6,  lost: 19, goalsFor: 44, goalsAgainst: 62, goalDiff: -18,points: 45, form: 'LWLLL' },
  { rank: 11, team: LL_TEAMS.sevilla,    played: 38, won: 12, drawn: 9,  lost: 17, goalsFor: 52, goalsAgainst: 62, goalDiff: -10,points: 45, form: 'DLLWW' },
  { rank: 12, team: LL_TEAMS.villarreal, played: 38, won: 12, drawn: 8,  lost: 18, goalsFor: 55, goalsAgainst: 61, goalDiff: -6, points: 44, form: 'WLDLL' },
  { rank: 13, team: LL_TEAMS.rayo,       played: 38, won: 11, drawn: 9,  lost: 18, goalsFor: 42, goalsAgainst: 61, goalDiff: -19,points: 42, form: 'LDDLL' },
  { rank: 14, team: LL_TEAMS.mallorca,   played: 38, won: 10, drawn: 12, lost: 16, goalsFor: 32, goalsAgainst: 50, goalDiff: -18,points: 42, form: 'DLDLD' },
  { rank: 15, team: LL_TEAMS.osasuna,    played: 38, won: 10, drawn: 10, lost: 18, goalsFor: 37, goalsAgainst: 59, goalDiff: -22,points: 40, form: 'DLLDW' },
  { rank: 16, team: LL_TEAMS.cadiz,      played: 38, won: 7,  drawn: 11, lost: 20, goalsFor: 35, goalsAgainst: 59, goalDiff: -24,points: 32, form: 'LDDLL' },
  { rank: 17, team: LL_TEAMS.celta,      played: 38, won: 7,  drawn: 10, lost: 21, goalsFor: 45, goalsAgainst: 73, goalDiff: -28,points: 31, form: 'LLLWL' },
  { rank: 18, team: LL_TEAMS.granada,    played: 38, won: 6,  drawn: 7,  lost: 25, goalsFor: 36, goalsAgainst: 74, goalDiff: -38,points: 25, form: 'LLLLL' },
  { rank: 19, team: LL_TEAMS.valencia,   played: 38, won: 4,  drawn: 10, lost: 24, goalsFor: 33, goalsAgainst: 73, goalDiff: -40,points: 22, form: 'LDLLL' },
  { rank: 20, team: LL_TEAMS.almeria,    played: 38, won: 4,  drawn: 9,  lost: 25, goalsFor: 33, goalsAgainst: 70, goalDiff: -37,points: 21, form: 'LLLLL' },
];

// ── Bundesliga (ID: 78) ──────────────────────────────────────────────────────

const BL_TEAMS = {
  bayer:     t(168, 'Bayer Leverkusen',   'Leverkusen',  'BL', '#E32221'),
  bayern:    t(157, 'Bayern Muenchen',    'Bayern',      'BM', '#DC052D'),
  stuttgart: t(172, 'VfB Stuttgart',      'Stuttgart',   'VB', '#E32221'),
  dortmund:  t(165, 'Borussia Dortmund',  'Dortmund',    'BD', '#FDE100'),
  leipzig:   t(173, 'RB Leipzig',         'Leipzig',     'RB', '#DD0741'),
  frankfurt: t(169, 'Eintracht Frankfurt','Frankfurt',   'EF', '#E1000F'),
  gladbach:  t(163, 'B. Moenchengladbach','Gladbach',    'BG', '#000000'),
  heidenheim:t(680, 'Heidenheim',         'Heidenheim',  'HE', '#DA0916'),
  wolfsburg: t(161, 'VfL Wolfsburg',      'Wolfsburg',   'WO', '#65B32E'),
  werder:    t(162, 'Werder Bremen',      'Bremen',      'WB', '#1D9C4E'),
  freiburg:  t(160, 'SC Freiburg',        'Freiburg',    'SF', '#E4200B'),
  augsburg:  t(170, 'FC Augsburg',        'Augsburg',    'FA', '#BA3733'),
  hoffenheim:t(167, 'TSG Hoffenheim',     'Hoffenheim',  'TH', '#1265A4'),
  mainz:     t(164, 'FSV Mainz 05',       'Mainz 05',    'FM', '#C3161C'),
  cologne:   t(192, '1. FC Koeln',        'Koeln',       'FC', '#FC4F00'),
  bochum:    t(176, 'VfL Bochum',         'Bochum',      'VB', '#004F9E'),
  union:     t(182, '1. FC Union Berlin', 'Union Berlin','UB', '#EB1923'),
  darmstadt: t(706, 'Darmstadt 98',       'Darmstadt',   'DA', '#0055A4'),
};

export const BL_STANDINGS: StandingEntry[] = [
  { rank: 1,  team: BL_TEAMS.bayer,      played: 34, won: 28, drawn: 5,  lost: 1,  goalsFor: 89, goalsAgainst: 24, goalDiff: 65, points: 89, form: 'WWWWW' },
  { rank: 2,  team: BL_TEAMS.bayern,     played: 34, won: 24, drawn: 4,  lost: 6,  goalsFor: 94, goalsAgainst: 45, goalDiff: 49, points: 76, form: 'WWWLW' },
  { rank: 3,  team: BL_TEAMS.stuttgart,  played: 34, won: 23, drawn: 3,  lost: 8,  goalsFor: 78, goalsAgainst: 39, goalDiff: 39, points: 72, form: 'WWWLW' },
  { rank: 4,  team: BL_TEAMS.dortmund,   played: 34, won: 18, drawn: 8,  lost: 8,  goalsFor: 68, goalsAgainst: 43, goalDiff: 25, points: 62, form: 'WDWWD' },
  { rank: 5,  team: BL_TEAMS.leipzig,    played: 34, won: 17, drawn: 7,  lost: 10, goalsFor: 68, goalsAgainst: 47, goalDiff: 21, points: 58, form: 'LWDWW' },
  { rank: 6,  team: BL_TEAMS.frankfurt,  played: 34, won: 16, drawn: 5,  lost: 13, goalsFor: 51, goalsAgainst: 47, goalDiff: 4,  points: 53, form: 'WLLWW' },
  { rank: 7,  team: BL_TEAMS.gladbach,   played: 34, won: 13, drawn: 8,  lost: 13, goalsFor: 60, goalsAgainst: 53, goalDiff: 7,  points: 47, form: 'LDWWD' },
  { rank: 8,  team: BL_TEAMS.heidenheim, played: 34, won: 13, drawn: 6,  lost: 15, goalsFor: 58, goalsAgainst: 65, goalDiff: -7, points: 45, form: 'WLLWL' },
  { rank: 9,  team: BL_TEAMS.wolfsburg,  played: 34, won: 11, drawn: 11, lost: 12, goalsFor: 50, goalsAgainst: 56, goalDiff: -6, points: 44, form: 'DWDLW' },
  { rank: 10, team: BL_TEAMS.werder,     played: 34, won: 12, drawn: 7,  lost: 15, goalsFor: 47, goalsAgainst: 55, goalDiff: -8, points: 43, form: 'LWDWL' },
  { rank: 11, team: BL_TEAMS.freiburg,   played: 34, won: 10, drawn: 10, lost: 14, goalsFor: 39, goalsAgainst: 51, goalDiff: -12,points: 40, form: 'DLDDW' },
  { rank: 12, team: BL_TEAMS.augsburg,   played: 34, won: 10, drawn: 9,  lost: 15, goalsFor: 39, goalsAgainst: 55, goalDiff: -16,points: 39, form: 'WLDDL' },
  { rank: 13, team: BL_TEAMS.hoffenheim, played: 34, won: 9,  drawn: 11, lost: 14, goalsFor: 49, goalsAgainst: 62, goalDiff: -13,points: 38, form: 'LDDWL' },
  { rank: 14, team: BL_TEAMS.mainz,      played: 34, won: 8,  drawn: 10, lost: 16, goalsFor: 41, goalsAgainst: 65, goalDiff: -24,points: 34, form: 'LLDDD' },
  { rank: 15, team: BL_TEAMS.cologne,    played: 34, won: 7,  drawn: 12, lost: 15, goalsFor: 45, goalsAgainst: 65, goalDiff: -20,points: 33, form: 'DLLWL' },
  { rank: 16, team: BL_TEAMS.bochum,     played: 34, won: 5,  drawn: 8,  lost: 21, goalsFor: 28, goalsAgainst: 76, goalDiff: -48,points: 23, form: 'LLLLL' },
  { rank: 17, team: BL_TEAMS.union,      played: 34, won: 5,  drawn: 7,  lost: 22, goalsFor: 31, goalsAgainst: 68, goalDiff: -37,points: 22, form: 'LLLWL' },
  { rank: 18, team: BL_TEAMS.darmstadt,  played: 34, won: 2,  drawn: 5,  lost: 27, goalsFor: 23, goalsAgainst: 94, goalDiff: -71,points: 11, form: 'LLLLL' },
];

// ── Serie A (ID: 135) ────────────────────────────────────────────────────────

const SA_TEAMS = {
  inter:     t(505, 'Inter Milan',        'Inter',       'IM', '#0068A8'),
  milan:     t(489, 'AC Milan',           'AC Milan',    'AC', '#FB090B'),
  juve:      t(496, 'Juventus',           'Juventus',    'JU', '#000000'),
  atalanta:  t(499, 'Atalanta',           'Atalanta',    'AT', '#1E73BE'),
  bologna:   t(500, 'Bologna',            'Bologna',     'BO', '#CC0000'),
  roma:      t(497, 'Roma',               'Roma',        'RO', '#8B1F2F'),
  lazio:     t(487, 'Lazio',              'Lazio',       'LA', '#87CEEB'),
  fiorentina:t(502, 'Fiorentina',         'Fiorentina',  'FI', '#4B0082'),
  torino:    t(503, 'Torino',             'Torino',      'TO', '#8B0000'),
  napoli:    t(492, 'Napoli',             'Napoli',      'NA', '#00A7E1'),
  monza:     t(595, 'Monza',              'Monza',       'MO', '#CC0000'),
  genoa:     t(495, 'Genoa',              'Genoa',       'GE', '#CC0000'),
  lecce:     t(867, 'Lecce',              'Lecce',       'LE', '#F5C400'),
  cagliari:  t(488, 'Cagliari',           'Cagliari',    'CA', '#CC0000'),
  empoli:    t(511, 'Empoli',             'Empoli',      'EM', '#007BC0'),
  hellas:    t(504, 'Hellas Verona',      'Verona',      'HV', '#001F5B'),
  udinese:   t(494, 'Udinese',            'Udinese',     'UD', '#000000'),
  salernitana:t(514,'Salernitana',        'Salernitana', 'SA', '#8B0000'),
  frosinone: t(867, 'Frosinone',          'Frosinone',   'FR', '#F5C400'),
  sassuolo:  t(498, 'Sassuolo',           'Sassuolo',    'SS', '#00A550'),
};

export const SA_STANDINGS: StandingEntry[] = [
  { rank: 1,  team: SA_TEAMS.inter,      played: 38, won: 29, drawn: 7,  lost: 2,  goalsFor: 89, goalsAgainst: 22, goalDiff: 67, points: 94, form: 'WWWWW' },
  { rank: 2,  team: SA_TEAMS.milan,      played: 38, won: 22, drawn: 7,  lost: 9,  goalsFor: 76, goalsAgainst: 49, goalDiff: 27, points: 73, form: 'WWDWL' },
  { rank: 3,  team: SA_TEAMS.juve,       played: 38, won: 21, drawn: 10, lost: 7,  goalsFor: 62, goalsAgainst: 34, goalDiff: 28, points: 71, form: 'DWWDW' },
  { rank: 4,  team: SA_TEAMS.atalanta,   played: 38, won: 20, drawn: 9,  lost: 9,  goalsFor: 70, goalsAgainst: 45, goalDiff: 25, points: 69, form: 'WWWDL' },
  { rank: 5,  team: SA_TEAMS.bologna,    played: 38, won: 17, drawn: 8,  lost: 13, goalsFor: 55, goalsAgainst: 49, goalDiff: 6,  points: 59, form: 'WDLWW' },
  { rank: 6,  team: SA_TEAMS.roma,       played: 38, won: 17, drawn: 6,  lost: 15, goalsFor: 65, goalsAgainst: 57, goalDiff: 8,  points: 57, form: 'WWLWL' },
  { rank: 7,  team: SA_TEAMS.lazio,      played: 38, won: 16, drawn: 8,  lost: 14, goalsFor: 64, goalsAgainst: 61, goalDiff: 3,  points: 56, form: 'WDLLD' },
  { rank: 8,  team: SA_TEAMS.fiorentina, played: 38, won: 14, drawn: 12, lost: 12, goalsFor: 59, goalsAgainst: 52, goalDiff: 7,  points: 54, form: 'DWWDL' },
  { rank: 9,  team: SA_TEAMS.torino,     played: 38, won: 14, drawn: 7,  lost: 17, goalsFor: 46, goalsAgainst: 54, goalDiff: -8, points: 49, form: 'LWWLL' },
  { rank: 10, team: SA_TEAMS.napoli,     played: 38, won: 12, drawn: 12, lost: 14, goalsFor: 58, goalsAgainst: 55, goalDiff: 3,  points: 48, form: 'DWLDW' },
  { rank: 11, team: SA_TEAMS.monza,      played: 38, won: 13, drawn: 9,  lost: 16, goalsFor: 56, goalsAgainst: 62, goalDiff: -6, points: 48, form: 'WLDWL' },
  { rank: 12, team: SA_TEAMS.genoa,      played: 38, won: 12, drawn: 10, lost: 16, goalsFor: 46, goalsAgainst: 53, goalDiff: -7, points: 46, form: 'WDLLD' },
  { rank: 13, team: SA_TEAMS.lecce,      played: 38, won: 10, drawn: 11, lost: 17, goalsFor: 38, goalsAgainst: 55, goalDiff: -17,points: 41, form: 'DLLDW' },
  { rank: 14, team: SA_TEAMS.cagliari,   played: 38, won: 10, drawn: 9,  lost: 19, goalsFor: 42, goalsAgainst: 69, goalDiff: -27,points: 39, form: 'LLDWL' },
  { rank: 15, team: SA_TEAMS.empoli,     played: 38, won: 8,  drawn: 14, lost: 16, goalsFor: 32, goalsAgainst: 55, goalDiff: -23,points: 38, form: 'DDDLL' },
  { rank: 16, team: SA_TEAMS.hellas,     played: 38, won: 8,  drawn: 11, lost: 19, goalsFor: 36, goalsAgainst: 68, goalDiff: -32,points: 35, form: 'DLLDL' },
  { rank: 17, team: SA_TEAMS.udinese,    played: 38, won: 7,  drawn: 14, lost: 17, goalsFor: 38, goalsAgainst: 55, goalDiff: -17,points: 35, form: 'DDLWL' },
  { rank: 18, team: SA_TEAMS.salernitana,played: 38, won: 7,  drawn: 5,  lost: 26, goalsFor: 30, goalsAgainst: 79, goalDiff: -49,points: 26, form: 'LLLLL' },
  { rank: 19, team: SA_TEAMS.frosinone,  played: 38, won: 6,  drawn: 7,  lost: 25, goalsFor: 41, goalsAgainst: 82, goalDiff: -41,points: 25, form: 'LLLLL' },
  { rank: 20, team: SA_TEAMS.sassuolo,   played: 38, won: 4,  drawn: 8,  lost: 26, goalsFor: 36, goalsAgainst: 82, goalDiff: -46,points: 20, form: 'LLLLL' },
];

// ── Ligue 1 (ID: 61) ────────────────────────────────────────────────────────

const L1_TEAMS = {
  psg:       t(85,  'Paris Saint-Germain','PSG',         'PS', '#004170'),
  monaco:    t(91,  'AS Monaco',          'Monaco',      'MO', '#CE1126'),
  brest:     t(130, 'Stade Brestois',     'Brest',       'SB', '#E1000F'),
  lille:     t(79,  'Lille',              'Lille',       'LI', '#CC0000'),
  nice:      t(84,  'OGC Nice',           'Nice',        'ON', '#CC0303'),
  lens:      t(116, 'RC Lens',            'Lens',        'RC', '#FFCC00'),
  lyon:      t(80,  'Olympique Lyonnais', 'Lyon',        'OL', '#1E73BE'),
  marseille: t(81,  'Olympique Marseille','Marseille',   'OM', '#009BDB'),
  toulouse:  t(94,  'Toulouse',           'Toulouse',    'TL', '#7B2D8B'),
  reims:     t(93,  'Stade de Reims',     'Reims',       'SR', '#E1000F'),
  rennes:    t(111, 'Stade Rennais',      'Rennes',      'SR', '#CC0000'),
  nantes:    t(83,  'FC Nantes',          'Nantes',      'FN', '#F3C400'),
  montpellier:t(92, 'Montpellier',        'Montpellier', 'MH', '#0000CC'),
  strasbourg:t(95,  'Strasbourg',         'Strasbourg',  'RA', '#0A4DA1'),
  lorient:   t(113, 'FC Lorient',         'Lorient',     'FC', '#F36C21'),
  metz:      t(112, 'FC Metz',            'Metz',        'FC', '#88003C'),
  clermont:  t(512, 'Clermont Foot',      'Clermont',    'CF', '#E1000F'),
  havre:     t(117, 'Le Havre',           'Le Havre',    'HA', '#1E73BE'),
};

export const L1_STANDINGS: StandingEntry[] = [
  { rank: 1,  team: L1_TEAMS.psg,        played: 34, won: 26, drawn: 4,  lost: 4,  goalsFor: 86, goalsAgainst: 30, goalDiff: 56, points: 82, form: 'WWWWW' },
  { rank: 2,  team: L1_TEAMS.monaco,     played: 34, won: 23, drawn: 5,  lost: 6,  goalsFor: 75, goalsAgainst: 37, goalDiff: 38, points: 74, form: 'WWWDW' },
  { rank: 3,  team: L1_TEAMS.brest,      played: 34, won: 22, drawn: 4,  lost: 8,  goalsFor: 62, goalsAgainst: 40, goalDiff: 22, points: 70, form: 'WWLWW' },
  { rank: 4,  team: L1_TEAMS.lille,      played: 34, won: 20, drawn: 8,  lost: 6,  goalsFor: 67, goalsAgainst: 32, goalDiff: 35, points: 68, form: 'WDWWW' },
  { rank: 5,  team: L1_TEAMS.nice,       played: 34, won: 20, drawn: 6,  lost: 8,  goalsFor: 57, goalsAgainst: 34, goalDiff: 23, points: 66, form: 'WWWLW' },
  { rank: 6,  team: L1_TEAMS.lens,       played: 34, won: 16, drawn: 6,  lost: 12, goalsFor: 58, goalsAgainst: 48, goalDiff: 10, points: 54, form: 'WLWWL' },
  { rank: 7,  team: L1_TEAMS.lyon,       played: 34, won: 15, drawn: 6,  lost: 13, goalsFor: 63, goalsAgainst: 59, goalDiff: 4,  points: 51, form: 'WLWDL' },
  { rank: 8,  team: L1_TEAMS.marseille,  played: 34, won: 13, drawn: 9,  lost: 12, goalsFor: 53, goalsAgainst: 50, goalDiff: 3,  points: 48, form: 'DWWLD' },
  { rank: 9,  team: L1_TEAMS.toulouse,   played: 34, won: 13, drawn: 7,  lost: 14, goalsFor: 46, goalsAgainst: 52, goalDiff: -6, points: 46, form: 'WLLWW' },
  { rank: 10, team: L1_TEAMS.reims,      played: 34, won: 11, drawn: 10, lost: 13, goalsFor: 45, goalsAgainst: 46, goalDiff: -1, points: 43, form: 'DWLDW' },
  { rank: 11, team: L1_TEAMS.rennes,     played: 34, won: 11, drawn: 9,  lost: 14, goalsFor: 48, goalsAgainst: 53, goalDiff: -5, points: 42, form: 'WLDLW' },
  { rank: 12, team: L1_TEAMS.nantes,     played: 34, won: 10, drawn: 10, lost: 14, goalsFor: 37, goalsAgainst: 52, goalDiff: -15,points: 40, form: 'DLDWL' },
  { rank: 13, team: L1_TEAMS.montpellier,played: 34, won: 8,  drawn: 10, lost: 16, goalsFor: 37, goalsAgainst: 55, goalDiff: -18,points: 34, form: 'LDDLL' },
  { rank: 14, team: L1_TEAMS.strasbourg, played: 34, won: 8,  drawn: 8,  lost: 18, goalsFor: 39, goalsAgainst: 60, goalDiff: -21,points: 32, form: 'LLDWL' },
  { rank: 15, team: L1_TEAMS.lorient,    played: 34, won: 7,  drawn: 8,  lost: 19, goalsFor: 33, goalsAgainst: 62, goalDiff: -29,points: 29, form: 'LLLWL' },
  { rank: 16, team: L1_TEAMS.metz,       played: 34, won: 5,  drawn: 9,  lost: 20, goalsFor: 32, goalsAgainst: 72, goalDiff: -40,points: 24, form: 'LDDLL' },
  { rank: 17, team: L1_TEAMS.clermont,   played: 34, won: 5,  drawn: 8,  lost: 21, goalsFor: 30, goalsAgainst: 66, goalDiff: -36,points: 23, form: 'LDLLL' },
  { rank: 18, team: L1_TEAMS.havre,      played: 34, won: 4,  drawn: 8,  lost: 22, goalsFor: 25, goalsAgainst: 64, goalDiff: -39,points: 20, form: 'LLLLD' },
];

// ── Spielresultate (letzte 3 pro Liga) ──────────────────────────────────────

let matchId = 1;
const m = (
  leagueId: number, matchday: number,
  home: Team, hScore: number,
  away: Team, aScore: number,
  date: string
): MatchResult => ({
  id: matchId++,
  leagueId,
  homeTeam: home,
  awayTeam: away,
  homeScore: hScore,
  awayScore: aScore,
  date,
  status: 'PLAYED',
  matchday,
  stadium: `${home.name} Stadion`,
});

export const FALLBACK_FIXTURES: MatchResult[] = [
  // Premier League (38. Spieltag)
  m(39, 38, PL_TEAMS.arsenal,   2, PL_TEAMS.everton,  1, '2025-05-19T15:00:00Z'),
  m(39, 38, PL_TEAMS.mancity,   3, PL_TEAMS.west,     1, '2025-05-19T15:00:00Z'),
  m(39, 38, PL_TEAMS.liverpool, 2, PL_TEAMS.wolves,   0, '2025-05-19T15:00:00Z'),
  // La Liga (38. Spieltag)
  m(140, 38, LL_TEAMS.madrid,   4, LL_TEAMS.betis,    0, '2025-05-25T20:00:00Z'),
  m(140, 38, LL_TEAMS.barca,    3, LL_TEAMS.alaves,   2, '2025-05-25T20:00:00Z'),
  m(140, 38, LL_TEAMS.atletico, 2, LL_TEAMS.sevilla,  1, '2025-05-25T20:00:00Z'),
  // Bundesliga (34. Spieltag)
  m(78, 34, BL_TEAMS.bayer,    2, BL_TEAMS.augsburg,  1, '2025-05-18T13:30:00Z'),
  m(78, 34, BL_TEAMS.bayern,   4, BL_TEAMS.cologne,   0, '2025-05-18T15:30:00Z'),
  m(78, 34, BL_TEAMS.dortmund, 2, BL_TEAMS.mainz,     1, '2025-05-18T15:30:00Z'),
  // Serie A (38. Spieltag)
  m(135, 38, SA_TEAMS.inter,   5, SA_TEAMS.frosinone, 0, '2025-05-26T19:45:00Z'),
  m(135, 38, SA_TEAMS.milan,   3, SA_TEAMS.cagliari,  1, '2025-05-26T19:45:00Z'),
  m(135, 38, SA_TEAMS.juve,    2, SA_TEAMS.monza,     2, '2025-05-26T19:45:00Z'),
  // Ligue 1 (34. Spieltag)
  m(61, 34, L1_TEAMS.psg,     4, L1_TEAMS.havre,     0, '2025-05-25T20:00:00Z'),
  m(61, 34, L1_TEAMS.monaco,  2, L1_TEAMS.metz,      0, '2025-05-25T20:00:00Z'),
  m(61, 34, L1_TEAMS.brest,   1, L1_TEAMS.lorient,   1, '2025-05-25T20:00:00Z'),
];

// Geplantes Topspiel (naechste Woche)
export const NEXT_TOPSPIEL: MatchResult = {
  id: 999,
  leagueId: 39,
  homeTeam: PL_TEAMS.arsenal,
  awayTeam: PL_TEAMS.mancity,
  homeScore: null,
  awayScore: null,
  date: '2025-08-16T16:30:00Z',
  status: 'SCHEDULED',
  matchday: 1,
  stadium: 'Emirates Stadium',
};

// ── Transfers ───────────────────────────────────────────────────────────────

let transferId = 1;
export const FALLBACK_TRANSFERS: Transfer[] = [
  { id: transferId++, player: 'Kylian Mbappe',       position: 'Stuermer',     fromTeam: L1_TEAMS.psg,        toTeam: LL_TEAMS.madrid,    fee: 'Ablösefrei',  date: '2024-07-01', leagueId: 140 },
  { id: transferId++, player: 'Lamine Yamal',         position: 'Fluegelstuermer', fromTeam: LL_TEAMS.barca,   toTeam: LL_TEAMS.barca,     fee: 'Eigengewächs',date: '2024-09-01', leagueId: 140 },
  { id: transferId++, player: 'Archie Gray',          position: 'Mittelfeld',   fromTeam: { id: 1001, name: 'Leeds United', shortName: 'Leeds', initials: 'LU', color: '#FFCD00' }, toTeam: PL_TEAMS.tottenham, fee: '40 Mio. EUR', date: '2024-07-12', leagueId: 39 },
  { id: transferId++, player: 'Jonathan David',       position: 'Stuermer',     fromTeam: L1_TEAMS.lille,      toTeam: SA_TEAMS.juve,      fee: 'Ablösefrei',  date: '2025-06-01', leagueId: 135 },
  { id: transferId++, player: 'Viktor Gyokeres',      position: 'Stuermer',     fromTeam: { id: 1002, name: 'Sporting CP', shortName: 'Sporting', initials: 'SP', color: '#009900' }, toTeam: LL_TEAMS.madrid, fee: '75 Mio. EUR', date: '2025-06-15', leagueId: 140 },
  { id: transferId++, player: 'Florian Wirtz',        position: 'Offensives Mittelfeld', fromTeam: BL_TEAMS.bayer, toTeam: BL_TEAMS.bayern, fee: '105 Mio. EUR',date: '2025-07-01', leagueId: 78 },
  { id: transferId++, player: 'Goncalo Ramos',        position: 'Stuermer',     fromTeam: L1_TEAMS.psg,        toTeam: SA_TEAMS.napoli,    fee: '35 Mio. EUR', date: '2025-06-20', leagueId: 135 },
  { id: transferId++, player: 'Alejandro Garnacho',   position: 'Fluegelstuermer', fromTeam: PL_TEAMS.manu,    toTeam: LL_TEAMS.atletico,  fee: '70 Mio. EUR', date: '2025-01-20', leagueId: 140 },
  { id: transferId++, player: 'Mathys Tel',           position: 'Stuermer',     fromTeam: BL_TEAMS.bayern,     toTeam: PL_TEAMS.tottenham, fee: '55 Mio. EUR', date: '2025-01-31', leagueId: 39 },
  { id: transferId++, player: 'Randal Kolo Muani',    position: 'Stuermer',     fromTeam: L1_TEAMS.psg,        toTeam: SA_TEAMS.juve,      fee: 'Leihe',       date: '2025-01-24', leagueId: 135 },
  { id: transferId++, player: 'Marcus Rashford',      position: 'Fluegelstuermer', fromTeam: PL_TEAMS.manu,    toTeam: LL_TEAMS.barca,     fee: 'Leihe',       date: '2025-01-30', leagueId: 140 },
  { id: transferId++, player: 'Rayan Cherki',         position: 'Offensives Mittelfeld', fromTeam: L1_TEAMS.lyon, toTeam: BL_TEAMS.dortmund, fee: '25 Mio. EUR', date: '2025-07-01', leagueId: 78 },
];

// Tabellenstand nach Liga-ID abrufen
export function getFallbackStandings(leagueId: number): StandingEntry[] {
  switch (leagueId) {
    case 39:  return PL_STANDINGS;
    case 140: return LL_STANDINGS;
    case 78:  return BL_STANDINGS;
    case 135: return SA_STANDINGS;
    case 61:  return L1_STANDINGS;
    default:  return [];
  }
}

// Resultate nach Liga-ID filtern
export function getFallbackFixtures(leagueId: number): MatchResult[] {
  return FALLBACK_FIXTURES.filter((f) => f.leagueId === leagueId);
}
