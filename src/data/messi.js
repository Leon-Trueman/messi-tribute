// Verified data for the tribute. Rule: a number is shown only when at least two independent
// sources agree on it. Anything that could not be matched is left out (or null), never estimated.
// Sources were checked on CHECKED_ON; see SOURCES for exactly what each one confirmed.

export const STATS_AS_OF = '21 November 2026'; // latest match covered by the sources
export const CHECKED_ON = '28 November 2026';

export const SOURCES = [
  {
    id: 'wiki',
    name: 'Wikipedia: Lionel Messi (Career statistics, Honours)',
    url: 'https://en.wikipedia.org/wiki/Lionel_Messi',
    note: 'Club table "as of match played 21 November 2026": league and all-competition goals per season; honours.',
  },
  {
    id: 'wiki-achievements',
    name: 'Wikipedia: List of career achievements by Lionel Messi',
    url: 'https://en.wikipedia.org/wiki/List_of_career_achievements_by_Lionel_Messi',
    note: "Ballon d'Or years and trophy list.",
  },
  {
    id: 'statscrew',
    name: 'StatsCrew: Lionel Messi scoring table',
    url: 'https://www.statscrew.com/worldfootball/stats/p-messilio001',
    note: 'League appearances and goals per season, La Liga 2004–05 to Ligue 1 2022–23.',
  },
  {
    id: 'espn-stats',
    name: 'ESPN: Lionel Messi MLS stats',
    url: 'https://www.espn.com/soccer/player/stats/_/id/45843/lionel-messi',
    note: 'MLS regular-season goals 2023–2026; 2026 starts + sub appearances.',
  },
  {
    id: 'espn-900',
    name: 'ESPN: "Lionel Messi hits 900th career goal" (18 Mar 2026)',
    url: 'https://www.espn.com/soccer/story/_/id/47220729/',
    note: 'Club totals for Barcelona and PSG; Inter Miami 2024 and 2025 all-competition totals; 2023 Leagues Cup.',
  },
  {
    id: 'espn-honours',
    name: 'ESPN: Lionel Messi career stats, accolades, honors (19 Mar 2026)',
    url: 'https://global.espn.com/football/story/_/id/40624256/lionel-messi-soccer-career-stats-accolades-honors',
    note: 'Trophy counts per competition.',
  },
  {
    id: 'espn-ballon',
    name: "ESPN: Who has won the Ballon d'Or? All-time winners list (26 Oct 2026)",
    url: 'https://global.espn.com/football/story/_/id/42055052/ballon-dor-winners-list-messi-ronaldo-ronaldinho-more',
    note: "Ballon d'Or years.",
  },
  {
    id: 'khelnow',
    name: 'Khel Now: Lionel Messi trophies and individual honours (updated 2 Apr 2025)',
    url: 'https://khelnow.com/football/2022-12-world-football-lionel-messi-trophies-individual',
    note: 'Seasons of La Liga, Champions League and Ligue 1 titles; World Cup and Copa América years.',
  },
  {
    id: 'aljazeera-mls',
    name: 'Al Jazeera: Messi, Inter Miami defeat Vancouver to win first MLS Cup title (7 Dec 2025)',
    url: 'https://www.aljazeera.com/sports/2025/12/7/lionel-messi-inter-miami-defeat-vancouver-to-win-first-mls-cup-title',
    note: 'MLS Cup 2025.',
  },
  {
    id: 'mls',
    name: 'MLSsoccer.com: Lionel Messi player page',
    url: 'https://www.mlssoccer.com/players/lionel-messi/',
    note: '"league-best 26 goals" in 2026 (MLS Golden Boot).',
  },
];

// League appearances and goals per season (league only, not cups).
// apps = null where the two sources could not be matched (shown as "not verified").
const LEAGUE = (season, club, league, apps, goals, sources) => ({ season, club, league, apps, goals, sources });

export const leagueSeasons = [
  LEAGUE('2004–05', 'Barcelona', 'La Liga', 7, 1, ['wiki', 'statscrew']),
  LEAGUE('2005–06', 'Barcelona', 'La Liga', 17, 6, ['wiki', 'statscrew']),
  LEAGUE('2006–07', 'Barcelona', 'La Liga', 26, 14, ['wiki', 'statscrew']),
  LEAGUE('2007–08', 'Barcelona', 'La Liga', 28, 10, ['wiki', 'statscrew']),
  LEAGUE('2008–09', 'Barcelona', 'La Liga', 31, 23, ['wiki', 'statscrew']),
  LEAGUE('2009–10', 'Barcelona', 'La Liga', 35, 34, ['wiki', 'statscrew']),
  LEAGUE('2010–11', 'Barcelona', 'La Liga', 33, 31, ['wiki', 'statscrew']),
  LEAGUE('2011–12', 'Barcelona', 'La Liga', 37, 50, ['wiki', 'statscrew']),
  LEAGUE('2012–13', 'Barcelona', 'La Liga', 32, 46, ['wiki', 'statscrew']),
  LEAGUE('2013–14', 'Barcelona', 'La Liga', 31, 28, ['wiki', 'statscrew']),
  LEAGUE('2014–15', 'Barcelona', 'La Liga', 38, 43, ['wiki', 'statscrew']),
  LEAGUE('2015–16', 'Barcelona', 'La Liga', 33, 26, ['wiki', 'statscrew']),
  LEAGUE('2016–17', 'Barcelona', 'La Liga', 34, 37, ['wiki', 'statscrew']),
  LEAGUE('2017–18', 'Barcelona', 'La Liga', 36, 34, ['wiki', 'statscrew']),
  LEAGUE('2018–19', 'Barcelona', 'La Liga', 34, 36, ['wiki', 'statscrew']),
  LEAGUE('2019–20', 'Barcelona', 'La Liga', 33, 25, ['wiki', 'statscrew']),
  LEAGUE('2020–21', 'Barcelona', 'La Liga', 35, 30, ['wiki', 'statscrew']),
  LEAGUE('2021–22', 'Paris Saint-Germain', 'Ligue 1', 26, 6, ['wiki', 'statscrew']),
  LEAGUE('2022–23', 'Paris Saint-Germain', 'Ligue 1', 32, 16, ['wiki', 'statscrew']),
  LEAGUE('2023', 'Inter Miami', 'MLS', null, 1, ['wiki', 'espn-stats']),
  LEAGUE('2024', 'Inter Miami', 'MLS', null, 20, ['wiki', 'espn-stats']),
  LEAGUE('2025', 'Inter Miami', 'MLS', 28, 29, ['wiki', 'espn-stats', 'espn-900']),
  LEAGUE('2026', 'Inter Miami', 'MLS', 31, 26, ['wiki', 'espn-stats', 'mls']),
];

// All-competition totals that two sources agree on.
export const clubTotals = [
  { label: 'Barcelona', detail: 'All competitions, 2004–2021', goals: 672, apps: 778, sources: ['wiki', 'espn-900'] },
  { label: 'Paris Saint-Germain', detail: 'All competitions, 2021–2023', goals: 32, apps: 75, sources: ['wiki', 'espn-900'] },
  { label: 'Inter Miami · 2024', detail: 'All competitions, season 2024', goals: 23, apps: 25, sources: ['wiki', 'espn-900'] },
  { label: 'Inter Miami · 2025', detail: 'All competitions, season 2025', goals: 43, apps: 49, sources: ['wiki', 'espn-900'] },
];

export const notShown = [
  'Assists: the sources we could check use different counting rules and disagree for most seasons, so no assist numbers are shown.',
  'Inter Miami career and overall career totals: the two sources cover different dates, so the totals could not be matched.',
  'League appearances for Inter Miami 2023 and 2024: only one source lists them.',
];

// Trophies. `year` positions the item on the timeline (season end year).
export const TROPHY_TYPES = {
  ballon: "Ballon d'Or",
  worldcup: 'FIFA World Cup',
  copa: 'Copa América',
  ucl: 'Champions League',
  league: 'League title',
  mls: 'MLS & Leagues Cup',
};

const T = (type, label, when, year, sources) => ({ type, label, when, year, sources });
const LIGA = ['wiki', 'khelnow', 'espn-honours'];

export const trophies = [
  T('league', 'La Liga · Barcelona', '2004–05', 2005, LIGA),
  T('league', 'La Liga · Barcelona', '2005–06', 2006, LIGA),
  T('ucl', 'Champions League · Barcelona', '2005–06', 2006, LIGA),
  T('league', 'La Liga · Barcelona', '2008–09', 2009, LIGA),
  T('ucl', 'Champions League · Barcelona', '2008–09', 2009, LIGA),
  T('ballon', "Ballon d'Or", '2009', 2009, ['wiki-achievements', 'espn-ballon']),
  T('league', 'La Liga · Barcelona', '2009–10', 2010, LIGA),
  T('ballon', "Ballon d'Or", '2010', 2010, ['wiki-achievements', 'espn-ballon']),
  T('league', 'La Liga · Barcelona', '2010–11', 2011, LIGA),
  T('ucl', 'Champions League · Barcelona', '2010–11', 2011, LIGA),
  T('ballon', "Ballon d'Or", '2011', 2011, ['wiki-achievements', 'espn-ballon']),
  T('ballon', "Ballon d'Or", '2012', 2012, ['wiki-achievements', 'espn-ballon']),
  T('league', 'La Liga · Barcelona', '2012–13', 2013, LIGA),
  T('league', 'La Liga · Barcelona', '2014–15', 2015, LIGA),
  T('ucl', 'Champions League · Barcelona', '2014–15', 2015, LIGA),
  T('ballon', "Ballon d'Or", '2015', 2015, ['wiki-achievements', 'espn-ballon']),
  T('league', 'La Liga · Barcelona', '2015–16', 2016, LIGA),
  T('league', 'La Liga · Barcelona', '2017–18', 2018, LIGA),
  T('league', 'La Liga · Barcelona', '2018–19', 2019, LIGA),
  T('ballon', "Ballon d'Or", '2019', 2019, ['wiki-achievements', 'espn-ballon']),
  T('copa', 'Copa América · Argentina', '2021', 2021, ['wiki', 'khelnow', 'espn-honours']),
  T('ballon', "Ballon d'Or", '2021', 2021, ['wiki-achievements', 'espn-ballon']),
  T('league', 'Ligue 1 · Paris Saint-Germain', '2021–22', 2022, LIGA),
  T('worldcup', 'FIFA World Cup · Argentina', '2022', 2022, ['wiki', 'khelnow', 'espn-honours']),
  T('league', 'Ligue 1 · Paris Saint-Germain', '2022–23', 2023, LIGA),
  T('ballon', "Ballon d'Or", '2023', 2023, ['wiki-achievements', 'espn-ballon']),
  T('mls', 'Leagues Cup · Inter Miami', '2023', 2023, ['wiki', 'espn-900']),
  T('copa', 'Copa América · Argentina', '2024', 2024, ['wiki', 'khelnow', 'espn-honours']),
  T('mls', 'MLS Cup · Inter Miami', '2025', 2025, ['wiki', 'aljazeera-mls', 'espn-honours']),
];
