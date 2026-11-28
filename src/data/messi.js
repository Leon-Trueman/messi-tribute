// Verified data for the tribute. Rule: a number is shown only when at least two independent
// sources agree on it. Anything that could not be matched is left out (or null), never estimated.
// Sources were checked on CHECKED_ON; see SOURCES for exactly what each one confirmed.

export const STATS_AS_OF = '21 November 2026'; // latest match covered by the sources
export const CHECKED_ON = '28 November 2026';

export const SOURCES = [
  {
    id: 'wiki',
    topic: 'Stats',
    name: 'Wikipedia: Lionel Messi (Career statistics, Honours)',
    url: 'https://en.wikipedia.org/wiki/Lionel_Messi',
    note: 'Club table "as of match played 21 November 2026": league and all-competition goals per season; honours.',
  },
  {
    id: 'wiki-achievements',
    topic: 'Honours',
    name: 'Wikipedia: List of career achievements by Lionel Messi',
    url: 'https://en.wikipedia.org/wiki/List_of_career_achievements_by_Lionel_Messi',
    note: "Ballon d'Or years and the full trophy list, cross-checked against Khel Now.",
  },
  {
    id: 'statscrew',
    topic: 'Stats',
    name: 'StatsCrew: Lionel Messi scoring table',
    url: 'https://www.statscrew.com/worldfootball/stats/p-messilio001',
    note: 'League appearances and goals per season, La Liga 2004–05 to Ligue 1 2022–23.',
  },
  {
    id: 'espn-stats',
    topic: 'MLS',
    name: 'ESPN: Lionel Messi MLS stats',
    url: 'https://www.espn.com/soccer/player/stats/_/id/45843/lionel-messi',
    note: 'MLS regular-season goals 2023–2026; 2026 starts + sub appearances.',
  },
  {
    id: 'espn-900',
    topic: 'Stats',
    name: 'ESPN: "Lionel Messi hits 900th career goal" (18 Mar 2026)',
    url: 'https://www.espn.com/soccer/story/_/id/47220729/',
    note: 'Club totals for Barcelona and PSG; Inter Miami 2024 and 2025 all-competition totals; 2023 Leagues Cup.',
  },
  {
    id: 'espn-honours',
    topic: 'Honours',
    name: 'ESPN: Lionel Messi career stats, accolades, honors (19 Mar 2026)',
    url: 'https://global.espn.com/football/story/_/id/40624256/lionel-messi-soccer-career-stats-accolades-honors',
    note: "Trophy counts per competition: La Liga, Champions League, Ligue 1, MLS Cup, World Cup and Copa América.",
  },
  {
    id: 'espn-ballon',
    topic: 'Awards',
    name: "ESPN: Who has won the Ballon d'Or? All-time winners list (26 Oct 2026)",
    url: 'https://global.espn.com/football/story/_/id/42055052/ballon-dor-winners-list-messi-ronaldo-ronaldinho-more',
    note: "Ballon d'Or winning years, used for the eight wins from 2009 to 2023.",
  },
  {
    id: 'khelnow',
    topic: 'Honours',
    name: 'Khel Now: Lionel Messi trophies and individual honours (updated 2 Apr 2025)',
    url: 'https://khelnow.com/football/2022-12-world-football-lionel-messi-trophies-individual',
    note: 'Seasons of La Liga, Champions League and Ligue 1 titles; World Cup and Copa América years.',
  },
  {
    id: 'aljazeera-mls',
    topic: 'MLS',
    name: 'Al Jazeera: Messi, Inter Miami defeat Vancouver to win first MLS Cup title (7 Dec 2025)',
    url: 'https://www.aljazeera.com/sports/2025/12/7/lionel-messi-inter-miami-defeat-vancouver-to-win-first-mls-cup-title',
    note: "Report of Inter Miami's first MLS Cup title, won against Vancouver in December 2025.",
  },
  {
    id: 'mls',
    topic: 'MLS',
    name: 'MLSsoccer.com: Lionel Messi player page',
    url: 'https://www.mlssoccer.com/players/lionel-messi/',
    note: "Player page: \"league-best 26 goals\" in 2026, the MLS Golden Boot.",
  },
  {
    id: 'uefa-ballon',
    topic: 'Awards',
    name: "UEFA.com: Ballon d'Or laureates (26 Oct 2026)",
    url: 'https://www.uefa.com/ballondor/news/0292-1c27056169a7-bc88d1fdba43-1000--ballon-d-or-laureates-who-has-won-football-s-most-prestig',
    note: "Ballon d'Or years (2024–2026 went to other players).",
  },
  {
    id: 'fifa-best-stats',
    topic: 'Awards',
    name: "Inside FIFA: The Best FIFA Men's Player in stats (8 Jan 2022)",
    url: 'https://inside.fifa.com/news/the-best-fifa-mens-player-in-stats',
    note: "FIFA's award history: Messi's first FIFA player award in 2009 and The Best in 2019.",
  },
  {
    id: 'wiki-wpoy',
    topic: 'Awards',
    name: 'Wikipedia: FIFA World Player of the Year',
    url: 'https://en.wikipedia.org/wiki/FIFA_World_Player_of_the_Year',
    note: "FIFA World Player of the Year winners list, used for the 2009 award.",
  },
  {
    id: 'wiki-best',
    topic: 'Awards',
    name: "Wikipedia: The Best FIFA Men's Player",
    url: 'https://en.wikipedia.org/wiki/The_Best_FIFA_Men%27s_Player',
    note: "The Best FIFA Men's Player winners list: Messi in 2019, 2022 and 2023.",
  },
  {
    id: 'espn-best',
    topic: 'Awards',
    name: "ESPN: Messi beats Haaland to Best FIFA men's award (15 Jan 2024)",
    url: 'https://global.espn.com/football/story/_/id/39315385/lionel-messi-beats-erling-haaland-best-fifa-men-award',
    note: 'Third The Best award; first in 2019, second the year before.',
  },
  {
    id: 'aljazeera-best',
    topic: 'Awards',
    name: 'Al Jazeera: Messi edges Haaland at FIFA awards (16 Jan 2024)',
    url: 'https://www.aljazeera.com/sports/2024/1/16/messi-fifa-best-award-bonmati-2023',
    note: "Report of the 2023 The Best award, presented in January 2024.",
  },
  {
    id: 'espn-goldenshoe',
    topic: 'Awards',
    name: 'ESPN: European Golden Boot winners list (26 May 2025)',
    url: 'https://global.espn.com/soccer/story/_/id/41177877/who-won-most-golden-boots-european-winners-list',
    note: "European Golden Shoe winners list, used for the six Messi seasons.",
  },
  {
    id: 'guinness-goldenshoe',
    topic: 'Awards',
    name: 'Guinness World Records: Most European Golden Shoe wins',
    url: 'https://www.guinnessworldrecords.com/world-records/595514-most-wins-of-the-european-golden-shoe-award',
    note: "Record for the most European Golden Shoe wins: six, from 2009–10 to 2018–19.",
  },
  {
    id: 'fcb-pichichi',
    topic: 'Awards',
    name: 'FC Barcelona: Messi receives 2020/21 Pichichi (29 Nov 2021)',
    url: 'https://www.fcbarcelona.com/en/news/2377471/leo-messi-receives-202021-pichichi-trophy',
    note: "Club report of the 2020/21 Pichichi, with all eight winning seasons.",
  },
  {
    id: 'guinness-pichichi',
    topic: 'Awards',
    name: 'Guinness World Records: Most Pichichi Trophy wins',
    url: 'https://www.guinnessworldrecords.com/world-records/624199-most-wins-of-the-la-liga-top-scorer-award-pichichi-trophy',
    note: "Record for the most Pichichi Trophy wins: eight.",
  },
  {
    id: 'espn-laureus',
    topic: 'Awards',
    name: 'ESPN/Reuters: Messi wins Laureus Sportsman of the Year (8 May 2023)',
    url: 'https://global.espn.com/football/story/_/id/37638680/lionel-messi-wins-laureus-sportsman-year-argentina-take-best-team-award',
    note: "Laureus Sportsman of the Year 2023, and the earlier shared win in 2020.",
  },
  {
    id: 'aljazeera-laureus',
    topic: 'Awards',
    name: 'Al Jazeera: Messi, Hamilton jointly crowned Laureus sportsman (18 Feb 2020)',
    url: 'https://www.aljazeera.com/sports/2020/2/18/messi-hamilton-jointly-crowned-laureus-sportsman-of-the-year',
    note: "Report of the 2020 Laureus Sportsman of the Year award, shared with Lewis Hamilton.",
  },
  {
    id: 'uefa-poy',
    topic: 'Awards',
    name: "UEFA.com: Who has won UEFA Men's Player of the Year? (19 Aug 2019)",
    url: 'https://uefa.com/uefachampionsleague/news/0254-0e99d68ce583-a9362a08b3eb-1000--who-has-won-the-uefa-men-s-player-of-the-year-award',
    note: "UEFA's list of Men's Player of the Year winners: Messi in 2011 and 2015.",
  },
  {
    id: 'wiki-uefa-poy',
    topic: 'Awards',
    name: "Wikipedia: UEFA Men's Player of the Year Award",
    url: 'https://en.wikipedia.org/wiki/UEFA_Men%27s_Player_of_the_Year_Award',
    note: "UEFA Men's Player of the Year winners list: 2010–11 and 2014–15.",
  },
  {
    id: 'wiki-wc-awards',
    topic: 'Awards',
    name: 'Wikipedia: FIFA World Cup awards',
    url: 'https://en.wikipedia.org/wiki/FIFA_World_Cup_awards',
    note: "World Cup awards list: Golden Ball in 2014 and 2022.",
  },
  {
    id: 'bein-goldenball',
    topic: 'Awards',
    name: 'beIN SPORTS: Messi makes history with second Golden Ball',
    url: 'https://beinsports.com/en-us/articles-video/messi-makes-history-with-second-golden-ball-2',
    note: "Report of the second World Cup Golden Ball in 2022, after 2014.",
  },
  {
    id: 'copaamerica-2021',
    topic: 'Awards',
    name: 'CONMEBOL Copa América: stars of Copa América 2021 (11 Jul 2021)',
    url: 'https://copaamerica.com/news/mejor-jugador-goleador-mejor-arquero-los-destacados-de-la-conmebol-copa-america-2021/?lang=en',
    note: "Copa América 2021 awards: Best Player, and top scorer shared with Luis Díaz.",
  },
  {
    id: 'wiki-copa-2021',
    topic: 'Awards',
    name: 'Wikipedia: 2021 Copa América',
    url: 'https://en.wikipedia.org/wiki/2021_Copa_Am%C3%A9rica',
    note: "Copa América 2021 awards: Best Player (joint with Neymar), top scorers Messi and Díaz.",
  },
  {
    id: 'wiki-iffhs-playmaker',
    topic: 'Awards',
    name: "Wikipedia: IFFHS World's Best Playmaker",
    url: 'https://en.wikipedia.org/wiki/IFFHS_World%27s_Best_Playmaker',
    note: "IFFHS World's Best Playmaker list: yearly wins and Playmaker of the Decade 2011–2020.",
  },
  {
    id: 'iffhs-decade',
    topic: 'Awards',
    name: "IFFHS: World's Best Man Playmaker of the Decade 2011–2020 (11 Jan 2021)",
    url: 'https://portal.iffhs.com/posts/893',
    note: "IFFHS announcement of Playmaker of the Decade 2011–2020, with yearly wins in 2015, 2017 and 2019.",
  },
  {
    id: 'mls-mvp',
    topic: 'MLS',
    name: 'MLSsoccer.com: Messi named 2025 MLS MVP (9 Dec 2025)',
    url: 'https://www.mlssoccer.com/news/inter-miami-cf-forward-lionel-messi-named-2025-landon-donovan-mls-most-valuable-player-for-second-consecutive-season',
    note: "MLS release naming Messi the 2025 MVP, his second in a row, and the 2025 Golden Boot.",
  },
  {
    id: 'mls-goldenboot-2026',
    topic: 'MLS',
    name: 'MLSsoccer.com: Messi wins 2026 MLS Golden Boot',
    url: 'https://www.mlssoccer.com/news/inter-miami-s-lionel-messi-wins-2026-mls-golden-boot-presented-by-audi',
    note: "MLS Golden Boot 2026 with 26 goals.",
  },
  {
    id: 'mls-shield',
    topic: 'MLS',
    name: "MLSsoccer.com: Inter Miami win 2024 Supporters' Shield",
    url: 'https://www.mlssoccer.com/news/inter-miami-win-2024-mls-supporters-shield',
    note: "Inter Miami's 2024 Supporters' Shield.",
  },
  {
    id: 'aljazeera-shield',
    topic: 'MLS',
    name: "Al Jazeera: Messi double helps Inter Miami clinch Supporters' Shield (3 Oct 2024)",
    url: 'https://www.aljazeera.com/sports/2024/10/3/messi-double-helps-inter-miami-edge-columbus-3-2-for-mls-supporters-shield',
    note: "Report of the 2024 Supporters' Shield, clinched with a Messi double.",
  },
  {
    id: 'mls-campeones',
    topic: 'MLS',
    name: "MLSsoccer.com: Messi's 100th Inter Miami goal delivers Campeones Cup",
    url: 'https://www.mlssoccer.com/competitions/campeones-cup/news/lionel-messi-s-100th-inter-miami-goal-delivers-campeones-cup-trophy',
    note: "Campeones Cup 2026 (16 September 2026), delivered by Messi's 100th Inter Miami goal.",
  },
  {
    id: 'yahoo-campeones',
    topic: 'MLS',
    name: 'Yahoo Sports: Messi lifts 48th trophy as Inter Miami win Campeones Cup (17 Sep 2026)',
    url: 'https://sports.yahoo.com/articles/lionel-messi-lifts-record-48th-024900408.html',
    note: "Report of the 2026 Campeones Cup, counted as his 48th trophy by the source.",
  },
  {
    id: 'rsssf-intl',
    topic: 'Internationals',
    name: 'RSSSF: Lionel Messi international goals (updated 7 Oct 2026)',
    url: 'https://www.rsssf.org/miscellaneous/messi-intlg.html',
    note: "International goals list, used only to compare caps and goals (not shown: a one-match difference).",
  },
  // Commentary quotes (shown only when at least two sources print the same words)
  {
    id: 'qt-drury',
    topic: 'Quotes',
    name: "Qatar Tribune: 'Messi has conquered his final peak and shaken hands with paradise' (20 Dec 2022)",
    url: 'https://qatar-tribune.com/article/39931/sports/messi-has-conquered-his-final-peak-and-shaken-hands-with-paradise',
    note: 'Peter Drury, World Cup final: all four sentences (printed with small typos: "pick", "Sante Fe", "into galaxy").',
  },
  {
    id: 'pf-drury',
    topic: 'Quotes',
    name: "Planet Football: Peter Drury on Lionel Messi's World Cup glory (18 Dec 2022)",
    url: 'https://www.planetfootball.com/videos/lionel-messi-peter-drury-world-cup-final-final-peak-spine-tingling-commentary',
    note: 'Peter Drury: "conquered his final peak" and "shaken hands with paradise".',
  },
  {
    id: 'sb-drury',
    topic: 'Quotes',
    name: "SPORTbible: Peter Drury's commentary for Lionel Messi finally winning the World Cup (18 Dec 2022)",
    url: 'https://www.sportbible.com/football/lionel-messi-world-cup-final-commentary-025356-20221218',
    note: 'Peter Drury: "shaken hands with paradise", "the little boy from Rosario, Santa Fe…" and "a galaxy of his own".',
  },
  {
    id: 'si-tyler',
    topic: 'Quotes',
    name: 'Sports Illustrated: One year ago: Messi torched Boateng with Champions League goal (6 May 2016)',
    url: 'https://www.si.com/soccer/2016/05/06/messi-boateng-goal-champions-league-barcelona-bayern',
    note: "Martin Tyler's call of the goal v Bayern Munich, 6 May 2015.",
  },
  {
    id: 'pf-tyler',
    topic: 'Quotes',
    name: "Planet Football: 11 of Martin Tyler's greatest pieces of commentary (17 Jun 2023)",
    url: 'https://www.planetfootball.com/quick-reads/martin-tyler-greatest-pieces-commentary-martial-aguero-macheda',
    note: 'Martin Tyler on the Messi goal v Bayern Munich.',
  },
  {
    id: 'pf-hudson',
    topic: 'Quotes',
    name: "Planet Football: Seven of Ray Hudson's best pieces of commentary about Lionel Messi (14 Jul 2020)",
    url: 'https://www.planetfootball.com/quick-reads/seven-of-ray-hudsons-best-pieces-of-commentary-about-lionel-messi',
    note: 'Ray Hudson on Messi\'s El Clásico winner: "…sinks his flaming spear into the hearts of Real Madrid."',
  },
  {
    id: 'paste-hudson',
    topic: 'Quotes',
    name: "Paste Magazine: Hudson and Phil's El Clasico Messi Call Excerpts, Ranked (28 Apr 2017)",
    url: 'https://pastemagazine.com/soccer/hudson-and-phils-el-clasico-messi-call-excerpts-ra',
    note: "Ray Hudson and Phil Schoen's call of Messi's last-kick winner at the Bernabéu, April 2017.",
  },
  // Visual Log captions
  {
    id: 'guinness-91',
    topic: 'Captions',
    name: 'Guinness World Records: Most football goals scored in a calendar year',
    url: 'https://www.guinnessworldrecords.com/world-records/106274-most-football-goals-scored-in-a-calendar-year',
    note: 'The record of 91 goals in calendar year 2012, set on 22 December 2012.',
  },
  {
    id: 'espn-2012',
    topic: 'Captions',
    name: "ESPN: Recapping Messi's record-breaking 2012 (30 May 2014)",
    url: 'https://www.espn.com/soccer/story/_/id/37387746/recapping-messi-record-breaking-2012',
    note: '91 goals in 69 games in 2012, used for the "91 goals" tile.',
  },
  {
    id: 'pf-msn',
    topic: 'Captions',
    name: "Planet Football: Barcelona's XI from the MSN trio's last game together in 2017 (9 Jan 2025)",
    url: 'https://www.planetfootball.com/barcelona/barcelona-messi-neymar-suarez-last-game-together-2017-revisited-where-now',
    note: 'MSN fired Barcelona to the 2014–15 treble and last played together in 2017.',
  },
  {
    id: '90min-msn',
    topic: 'Captions',
    name: '90min: When Lionel Messi, Neymar and Luis Suarez fired Barcelona to the Champions League (6 Jun 2021)',
    url: 'https://www.90min.com/posts/when-lionel-messi-neymar-and-luis-suarez-fired-barcelona-to-the-champions-league',
    note: 'The 2014–15 treble and three seasons together, used for the MSN tile (2014–2017).',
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

// Things that could not be verified in two sources. Shown on the page under "Not shown, on purpose".
export const notShown = [
  'Assists (career, per club, per season): the sources disagree or cover different dates (Wikipedia lists 428 official assists without a date; ESPN gave 303 club assists in June 2023), so no assist numbers are shown.',
  'Career goals and goals + assists: Wikipedia (937, November 2026) and ESPN (900, March 2026) cover different dates.',
  'Senior Argentina caps and goals: Wikipedia says 208 caps / 126 goals (final cap 6 October 2026), RSSSF says 207 / 125 (updated 7 October 2026 but missing that match). They differ by one match.',
  'Hat-tricks: only Wikipedia gives a total (62 career, 11 international).',
  'Inter Miami career totals: the two sources cover different dates.',
  'League appearances for Inter Miami 2023 and 2024: only one source lists them.',
];

// Honours not shown because they are not matched in two sources.
export const honoursNotShown = [
  'Supercopa de España (Barcelona): Wikipedia lists 7 years, Khel Now lists 8, and the years differ between them, so none is counted.',
  "IFFHS World's Best Player 2022, IFFHS Best Playmaker 2016 and 2022: only Wikipedia lists them (the IFFHS post lists 2015, 2017, 2017 and 2019).",
  'IFFHS Best Player of the Decade and IFFHS goal-scorer awards: no second source could be read.',
  'MLS Cup MVP 2025: listed on Wikipedia, but the MLS release does not name it.',
  'World Cup Silver Ball 2026: only one Wikipedia sentence mentions it.',
  'Copa América Best Player 2015, La Liga player awards, Golden Boy and other awards: only one source could be checked.',
];

// ---------- Team trophies (club + national team) ----------
// `year` places the item on the timeline (season end year for leagues and cups).
export const TEAM_TYPES = {
  league: 'League titles',
  cup: 'Domestic cups',
  ucl: 'Champions League',
  intlclub: 'Super Cup & Club World Cup',
  mls: 'Inter Miami cups',
  argentina: 'Argentina',
};

const TT = (type, label, when, year, sources) => ({ kind: 'team', type, label, when, year, sources });
const TWO = ['wiki', 'khelnow'];

export const teamTrophies = [
  // Barcelona
  ...[
    ['2004–05', 2005],
    ['2005–06', 2006],
    ['2008–09', 2009],
    ['2009–10', 2010],
    ['2010–11', 2011],
    ['2012–13', 2013],
    ['2014–15', 2015],
    ['2015–16', 2016],
    ['2017–18', 2018],
    ['2018–19', 2019],
  ].map(([w, y]) => TT('league', 'La Liga · Barcelona', w, y, [...TWO, 'espn-honours'])),
  ...[
    ['2008–09', 2009],
    ['2011–12', 2012],
    ['2014–15', 2015],
    ['2015–16', 2016],
    ['2016–17', 2017],
    ['2017–18', 2018],
    ['2020–21', 2021],
  ].map(([w, y]) => TT('cup', 'Copa del Rey · Barcelona', w, y, TWO)),
  ...[
    ['2005–06', 2006],
    ['2008–09', 2009],
    ['2010–11', 2011],
    ['2014–15', 2015],
  ].map(([w, y]) => TT('ucl', 'Champions League · Barcelona', w, y, [...TWO, 'espn-honours'])),
  ...[2009, 2011, 2015].map((y) => TT('intlclub', 'UEFA Super Cup · Barcelona', String(y), y, TWO)),
  ...[2009, 2011, 2015].map((y) => TT('intlclub', 'FIFA Club World Cup · Barcelona', String(y), y, TWO)),
  // Paris Saint-Germain
  TT('league', 'Ligue 1 · Paris Saint-Germain', '2021–22', 2022, [...TWO, 'espn-honours']),
  TT('league', 'Ligue 1 · Paris Saint-Germain', '2022–23', 2023, [...TWO, 'espn-honours']),
  TT('cup', 'Trophée des Champions · Paris Saint-Germain', '2022', 2022, TWO),
  // Inter Miami
  TT('mls', 'Leagues Cup · Inter Miami', '2023', 2023, ['wiki', 'khelnow', 'espn-900']),
  TT('mls', "Supporters' Shield · Inter Miami", '2024', 2024, ['wiki', 'mls-shield', 'aljazeera-shield']),
  TT('mls', 'MLS Cup · Inter Miami', '2025', 2025, ['wiki', 'aljazeera-mls', 'espn-honours']),
  TT('mls', 'Campeones Cup · Inter Miami', '2026', 2026, ['wiki', 'mls-campeones', 'yahoo-campeones']),
  // Argentina
  TT('argentina', 'FIFA U-20 World Cup · Argentina U20', '2005', 2005, TWO),
  TT('argentina', 'Olympic gold · Argentina U23', '2008', 2008, TWO),
  TT('argentina', 'Copa América · Argentina', '2021', 2021, ['wiki', 'khelnow', 'espn-honours']),
  TT('argentina', 'FIFA World Cup · Argentina', '2022', 2022, ['wiki', 'khelnow', 'espn-honours']),
  TT('argentina', 'Finalissima · Argentina', '2022', 2022, TWO),
  TT('argentina', 'Copa América · Argentina', '2024', 2024, ['wiki', 'khelnow', 'espn-honours']),
];

// ---------- Individual awards ----------
export const AWARD_TYPES = {
  ballon: "Ballon d'Or",
  fifa: 'FIFA player awards',
  goldenshoe: 'European Golden Shoe',
  pichichi: 'Pichichi',
  laureus: 'Laureus',
  uefa: 'UEFA Player of the Year',
  tournament: 'Tournament awards',
  iffhs: 'IFFHS',
  mls: 'MLS awards',
};

const IA = (type, label, when, year, sources) => ({ kind: 'award', type, label, when, year, sources });
// '2009–10' -> ['2009–10', 2010]
const SEASONS = (list) => list.map((w) => [w, Number(w.slice(0, 2) + w.slice(-2))]);

export const individualAwards = [
  ...[2009, 2010, 2011, 2012, 2015, 2019, 2021, 2023].map((y) =>
    IA('ballon', "Ballon d'Or", String(y), y, ['wiki-achievements', 'espn-ballon', 'uefa-ballon']),
  ),
  IA('fifa', 'FIFA World Player of the Year', '2009', 2009, ['wiki-wpoy', 'fifa-best-stats']),
  IA('fifa', "The Best FIFA Men's Player", '2019', 2019, ['wiki-best', 'espn-best', 'fifa-best-stats']),
  IA('fifa', "The Best FIFA Men's Player", '2022', 2022, ['wiki-best', 'espn-best']),
  IA('fifa', "The Best FIFA Men's Player", '2023', 2023, ['wiki-best', 'espn-best', 'aljazeera-best']),
  ...SEASONS(['2009–10', '2011–12', '2012–13', '2016–17', '2017–18', '2018–19']).map(([w, y]) =>
    IA('goldenshoe', 'European Golden Shoe', w, y, ['wiki-achievements', 'espn-goldenshoe', 'guinness-goldenshoe']),
  ),
  ...SEASONS(['2009–10', '2011–12', '2012–13', '2016–17', '2017–18', '2018–19', '2019–20', '2020–21']).map(([w, y]) =>
    IA('pichichi', 'Pichichi (La Liga top scorer)', w, y, ['wiki-achievements', 'fcb-pichichi', 'guinness-pichichi']),
  ),
  IA('laureus', 'Laureus World Sportsman of the Year (shared)', '2020', 2020, ['aljazeera-laureus', 'espn-laureus']),
  IA('laureus', 'Laureus World Sportsman of the Year', '2023', 2023, ['espn-laureus', 'aljazeera-laureus']),
  IA('uefa', "UEFA Men's Player of the Year", '2010–11', 2011, ['uefa-poy', 'wiki-uefa-poy']),
  IA('uefa', "UEFA Men's Player of the Year", '2014–15', 2015, ['uefa-poy', 'wiki-uefa-poy']),
  IA('tournament', 'World Cup Golden Ball', '2014', 2014, ['wiki-wc-awards', 'bein-goldenball']),
  IA('tournament', 'World Cup Golden Ball', '2022', 2022, ['wiki-wc-awards', 'bein-goldenball']),
  IA('tournament', 'Copa América Best Player', '2021', 2021, ['copaamerica-2021', 'wiki-copa-2021']),
  IA('tournament', 'Copa América top scorer (shared)', '2021', 2021, ['copaamerica-2021', 'wiki-copa-2021', 'wiki-achievements']),
  ...[2015, 2017, 2019].map((y) =>
    IA('iffhs', "IFFHS World's Best Playmaker", String(y), y, ['wiki-iffhs-playmaker', 'iffhs-decade']),
  ),
  IA('iffhs', 'IFFHS Playmaker of the Decade', '2011–2020', 2021, ['iffhs-decade', 'wiki-iffhs-playmaker']),
  IA('mls', 'MLS MVP', '2024', 2024, ['mls-mvp', 'wiki-achievements']),
  IA('mls', 'MLS MVP', '2025', 2025, ['mls-mvp', 'wiki-achievements']),
  IA('mls', 'MLS Golden Boot', '2025', 2025, ['mls-mvp', 'wiki-achievements', 'espn-900']),
  IA('mls', 'MLS Golden Boot', '2026', 2026, ['mls-goldenboot-2026', 'wiki-achievements']),
];

// Summary numbers are COUNTED from the verified lists above (never copied from an article).
const count = (list, type) => list.filter((x) => x.type === type).length;
export const summary = {
  teamTotal: teamTrophies.length,
  awardTotal: individualAwards.length,
  ballon: count(individualAwards, 'ballon'),
  goldenShoe: count(individualAwards, 'goldenshoe'),
  theBest: individualAwards.filter((x) => x.label === "The Best FIFA Men's Player").length,
  pichichi: count(individualAwards, 'pichichi'),
};
