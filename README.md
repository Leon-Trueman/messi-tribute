# MESSI 10 · A fan tribute

A one-page, scroll-driven tribute to Lionel Messi built with type, hand-made vectors and verified numbers. **The site draws no logos or crests**; photos only through optional slots (see below; the hero photo shows shirt badges as part of the photo), and no affiliation:

> Fan tribute. Not affiliated with Lionel Messi, any club, federation, or sponsor.

## Concept

- **Hero:** full-viewport kinetic "LIONEL / MESSI" with a giant outlined "10" and a self-made **3D ball** (three.js) that follows the cursor or touch and spins with scroll. The hero is pinned; the rest of the page slides over it while the giant type scales and slides sideways.
- **Marquee:** "BARCELONA · PARIS · MIAMI · ARGENTINA · 10", text only, skewing with scroll speed.
- **Scroll story:** a pinned section where giant chapter names (FC Barcelona, Paris Saint-Germain, Inter Miami CF, 8× Ballon d'Or; one or two lines, names only, no logos) slide horizontally and scale in as you scroll. Each name is sized from its longest line (`min(84vw / em, 38svh)`, em measured in the browser), so it is never cut at 390, 1280 or 1920.
- **Messi Eras:** ten fan-named eras in a pinned horizontal row after the Visual Log (see below).
- **01 Career telemetry:** league goals per season (Barcelona → Paris Saint-Germain → Inter Miami) as an animated bar chart with a live readout, a table view and all-competition totals with count-up numbers.
- **Honours at a glance:** count-up summary cards: total team trophies, total individual awards, Ballon d'Or, European Golden Shoe, The Best FIFA Men's Player, Pichichi (all counted from the verified lists).
- **02 Honours timeline:** two tabs, "Team trophies" and "Individual awards", each filterable by type, by year.
- **03 Abstract shot map:** a Canvas half pitch with a generated set of shots, clearly labelled **illustrative (not real match data)**. Visitors can take their own shot with the mouse or keyboard and get the distance and goal angle (plain geometry).
- **Closing:** "Gracias, 10", the full source list, and the disclaimer in the footer. The base-code credit lives in this README only.

Feel: light FC Barcelona-style theme. White / off-white background with very dark navy text; blau and grana dominate in balance ("LIONEL" blau, "MESSI" grana, a large vertical blaugrana stripe block in the hero, a blau/grana 3D ball, blue chart bars with a grana highlight). Sections alternate with full colour blocks: marquee and career on **blau**, closing on **grana**, footer on blau, everything else on white. A fine film grain (dark inline SVG noise, multiply) and soft blau/grana glows sit on the white. The site itself draws no crest or logo.

Palette (blau is FC Barcelona's current web blue):

| Token | Hex | Use |
| --- | --- | --- |
| `blau` | `#0018B4` | text and fills on white (≈ 11.7:1), blau blocks, stripes, chart bars, 3D ball panels |
| `blau-dark` / `blau-darker` | `#00139A` / `#001084` | cards inside a blau block (white ≈ 13.5:1, gold ≈ 7.5:1) |
| `grana` | `#A50044` | text and fills on white (≈ 7.8:1), grana blocks, stripes, selected chart bar |
| `grana-dark` | `#850038` | lines and accents (≈ 10.2:1 on white): scoreboard cut line, source topic tags |
| `cta` | `#BE1428` | call-to-action red (≈ 6.3:1 on white; white on it ≈ 6.3:1): hero link bar, Replay hover, source card hover |
| `gold` | `#EDBB00` | **only on blau or grana**: on blau ≈ 6.5:1 (any size); on grana ≈ 4.4:1, so only large display text |
| `gold-light` | `#FFD75E` | small accent text on grana (≈ 5.6:1), signature nib |
| `ink` | `#0A1730` | main text on white (≈ 17.8:1) |
| `blau-2` / `blau-3` | `#4A5CCF` / `#7D8BE0` | chart shades for PSG / Inter Miami (≈ 5.6:1 / 3.2:1 against white, graphics only) |

Components use **semantic tokens** (`surface`, `card`, `fg`, `muted`, `line`, `accent`, `accent-2`, `focus`, `on-accent`). They default to the light theme and are switched per section by `.surface-blau`, `.surface-grana` and `.surface-light` (a white panel inside a colour block). On blau: white text (≈ 11.7:1), muted white/82 (≈ 8.1:1), gold accents (≈ 6.5:1) and focus ring. On grana: white text (≈ 7.4:1), muted white/85 (≈ 4.9:1), gold-light accents. Gold is never used on white. Tokens live in [`src/index.css`](src/index.css).

## Data and sources

**Stats as of 27 November 2026** (latest match covered: Inter Miami's playoff exit; Messi did not score in either playoff game). All sources checked on **29 November 2026**.

Rule: a number or honour is shown only when **at least two independent sources agree** (Wikipedia pages count as one source together). Anything that could not be matched is not shown and is listed on the page under "Not shown, on purpose". No results were guessed. Each entry in [`src/data/messi.js`](src/data/messi.js) carries the ids of the sources that confirm it.

### Statistics

| Data | Sources that agree |
| --- | --- |
| League apps + goals per season, Barcelona 2004–05 to PSG 2022–23 | Wikipedia (Career statistics) · StatsCrew |
| MLS goals 2023–2026 | Wikipedia · ESPN MLS stats (2026 also MLSsoccer.com) |
| MLS apps 2025 (28) and 2026 (31) | Wikipedia · ESPN |
| All-competition totals: Barcelona 672 in 778, PSG 32 in 75, Inter Miami 2024 23 in 25, 2025 43 in 49 | Wikipedia · ESPN "900th career goal" (18 Mar 2026) |
| Inter Miami 2026, all competitions: 30 goals (appearances not matched) | Wikipedia (30) · ESPN 2026 tracker (41 in 2026 minus 11 for Argentina) |
| Argentina senior team: 208 caps, 126 goals, 2005–2026 (last match 6 October 2026, 3–0 v Benin) | Wikipedia · ESPN 2026 tracker · The Nation |

### Team trophies (40)

| Trophy | Years / seasons | Sources |
| --- | --- | --- |
| La Liga ×10 | 2004–05, 2005–06, 2008–09, 2009–10, 2010–11, 2012–13, 2014–15, 2015–16, 2017–18, 2018–19 | Wikipedia · Khel Now · ESPN (count) |
| Copa del Rey ×7 | 2008–09, 2011–12, 2014–15, 2015–16, 2016–17, 2017–18, 2020–21 | Wikipedia · Khel Now |
| UEFA Champions League ×4 | 2005–06, 2008–09, 2010–11, 2014–15 | Wikipedia · Khel Now · ESPN (count) |
| UEFA Super Cup ×3 | 2009, 2011, 2015 | Wikipedia · Khel Now |
| FIFA Club World Cup ×3 | 2009, 2011, 2015 | Wikipedia · Khel Now |
| Ligue 1 ×2 | 2021–22, 2022–23 | Wikipedia · Khel Now · ESPN (count) |
| Trophée des Champions ×1 | 2022 (Khel Now labels it 2022–23, the same edition) | Wikipedia · Khel Now |
| Leagues Cup ×1 | 2023 | Wikipedia · Khel Now · ESPN |
| Supporters' Shield ×1 | 2024 | Wikipedia · MLSsoccer.com · Al Jazeera |
| MLS Cup ×1 | 2025 | Wikipedia · Al Jazeera · ESPN (count) |
| Campeones Cup ×1 | 2026 | Wikipedia · MLSsoccer.com · Yahoo Sports |
| FIFA World Cup ×1 | 2022 | Wikipedia · Khel Now · ESPN (count) |
| Copa América ×2 | 2021, 2024 | Wikipedia · Khel Now · ESPN (count) |
| Finalissima ×1 | 2022 | Wikipedia · Khel Now |
| Olympic gold (Argentina U23) ×1 | 2008 | Wikipedia · Khel Now |
| FIFA U-20 World Cup (Argentina U20) ×1 | 2005 | Wikipedia · Khel Now |

### Individual awards (46)

| Award | Years / seasons | Sources |
| --- | --- | --- |
| Ballon d'Or ×8 | 2009, 2010, 2011, 2012, 2015, 2019, 2021, 2023 | Wikipedia · ESPN · UEFA.com |
| FIFA World Player of the Year ×1 | 2009 | Wikipedia · Inside FIFA |
| The Best FIFA Men's Player ×3 | 2019, 2022, 2023 | Wikipedia · ESPN (15 Jan 2024) · Al Jazeera (2023) · Inside FIFA (2019) |
| European Golden Shoe ×6 | 2009–10, 2011–12, 2012–13, 2016–17, 2017–18, 2018–19 | Wikipedia · ESPN · Guinness World Records |
| Pichichi (La Liga top scorer) ×8 | 2009–10, 2011–12, 2012–13, 2016–17, 2017–18, 2018–19, 2019–20, 2020–21 | Wikipedia · FC Barcelona · Guinness World Records |
| Laureus World Sportsman of the Year ×2 | 2020 (shared with Lewis Hamilton), 2023 | ESPN/Reuters · Al Jazeera |
| UEFA Men's Player of the Year ×2 | 2010–11, 2014–15 | UEFA.com · Wikipedia |
| FIFA World Cup Golden Ball ×2 | 2014, 2022 | Wikipedia · beIN SPORTS |
| FIFA World Cup Silver Ball ×1 | 2026 | Sports Illustrated · FourFourTwo · Wikipedia |
| Copa América Best Player ×1 | 2021 (joint with Neymar per Wikipedia) | CONMEBOL Copa América · Wikipedia |
| Copa América top scorer ×1 | 2021 (shared with Luis Díaz) | CONMEBOL Copa América · Wikipedia |
| IFFHS World's Best Playmaker ×4 | 2015, 2017, 2019, 2022 | 2015–2019: Wikipedia · IFFHS; 2022: Mundo Albiceleste · Bolavip |
| IFFHS World's Best Player ×1 | 2022 | Wikipedia · Mundo Albiceleste · Bolavip |
| IFFHS World's Best International Goal Scorer ×1 | 2022 | Mundo Albiceleste · Bolavip |
| IFFHS Playmaker of the Decade ×1 | 2011–2020 (announced 2021) | IFFHS · Wikipedia |
| MLS MVP ×2 | 2024, 2025 | MLSsoccer.com · Wikipedia |
| MLS Golden Boot ×2 | 2025, 2026 | MLSsoccer.com · Wikipedia (2025 also ESPN) |

### How the summary cards are counted

The numbers in "Honours at a glance" are **computed in code** (`summary` in `src/data/messi.js`) from the verified lists above. They are never copied from an article.

- **Total team trophies = 40**: every entry in `teamTrophies`, one per title won, club and national team, including the Olympic gold (U23) and the U-20 World Cup. By type: League titles 12 + Domestic cups 8 + Champions League 4 + Super Cup & Club World Cup 6 + Inter Miami cups 4 + Argentina 6.
- **Total individual awards = 46**: every entry in `individualAwards`, one per award per year. By type: Ballon d'Or 8 + FIFA player awards 4 + European Golden Shoe 6 + Pichichi 8 + Laureus 2 + UEFA Player of the Year 2 + Tournament awards 5 + IFFHS 7 + MLS awards 4.
- Ballon d'Or 8, European Golden Shoe 6, The Best FIFA Men's Player 3, Pichichi 8: entries of that type.

Why the team total is lower than the "48 trophies" reported by MLSsoccer.com and Yahoo Sports (Sept 2026): the **Supercopa de España** titles are left out because the two sources disagree on their number and years. Adding a title means adding a verified entry; the totals update by themselves.

### Not shown, and why

- Assists (career, per club, per season): the sources disagree or cover different dates (Wikipedia lists 428 official assists without a date; ESPN gave 303 club assists in June 2023), so no assist numbers are shown.
- Career goals and goals + assists: Wikipedia (937 = 811 club + 126 Argentina, November 2026) and ESPN (900th goal on 18 March 2026, 911th on 9 June 2026) cover different dates; no second source gives a current total.
- Inter Miami 2026 appearances (all competitions): Wikipedia gives 37 "as of 21 November", ESPN lists 37 Inter Miami games up to 27 November, so the two cannot be matched. The 30 goals agree.
- Hat-tricks: only Wikipedia gives a total (62 career, 11 international).
- Inter Miami career totals: the two sources cover different dates.
- League appearances for Inter Miami 2023 and 2024: only one source lists them.
- Supercopa de España (Barcelona): Wikipedia lists 7 years, Khel Now lists 8, and the years differ between them, so none is counted.
- IFFHS Best Playmaker 2016: only Wikipedia lists it (the IFFHS decade post lists 2015, 2017 and 2019).
- IFFHS Best Player of the Decade, IFFHS goal-scorer awards before 2022 and IFFHS All Time Best Player 2025: no second source could be read.
- MLS Cup MVP 2025: listed on Wikipedia, but the MLS release does not name it.
- World Cup Silver Boot 2026: Sky Sports and Sports Illustrated give his 8 goals (second to Mbappé) but do not name the award; only Wikipedia does.
- FIFPRO Men's World 11 2026 (his 18th selection, Reuters via Cyprus Mail and TSN): a team-of-the-year selection, not counted, like the earlier 17.
- MLS MVP 2026: Messi is a finalist (announced 12 November 2026); the winner has not been announced.
- Copa América Best Player 2015, La Liga player awards, Golden Boy and other awards: only one source could be checked.
- Transfermarkt, FBref, Britannica, worldfootball.net and Squawka could not be used: they block automated access. Some news pages (Goal.com, Fox Sports, BeSoccer, Legit.ng, LatestLY) returned errors.

### Source list

- Wikipedia: Lionel Messi (Career statistics, Honours) [Stats]: https://en.wikipedia.org/wiki/Lionel_Messi
- Wikipedia: List of career achievements by Lionel Messi [Honours]: https://en.wikipedia.org/wiki/List_of_career_achievements_by_Lionel_Messi
- StatsCrew: Lionel Messi scoring table [Stats]: https://www.statscrew.com/worldfootball/stats/p-messilio001
- ESPN: Lionel Messi MLS stats [MLS]: https://www.espn.com/soccer/player/stats/_/id/45843/lionel-messi
- ESPN: "Lionel Messi hits 900th career goal" (18 Mar 2026) [Stats]: https://www.espn.com/soccer/story/_/id/47220729/
- ESPN: Lionel Messi career stats, accolades, honors (19 Mar 2026) [Honours]: https://global.espn.com/football/story/_/id/40624256/lionel-messi-soccer-career-stats-accolades-honors
- ESPN: Who has won the Ballon d'Or? All-time winners list (26 Oct 2026) [Awards]: https://global.espn.com/football/story/_/id/42055052/ballon-dor-winners-list-messi-ronaldo-ronaldinho-more
- Khel Now: Lionel Messi trophies and individual honours (updated 2 Apr 2025) [Honours]: https://khelnow.com/football/2022-12-world-football-lionel-messi-trophies-individual
- Al Jazeera: Messi, Inter Miami defeat Vancouver to win first MLS Cup title (7 Dec 2025) [MLS]: https://www.aljazeera.com/sports/2025/12/7/lionel-messi-inter-miami-defeat-vancouver-to-win-first-mls-cup-title
- MLSsoccer.com: Lionel Messi player page [MLS]: https://www.mlssoccer.com/players/lionel-messi/
- UEFA.com: Ballon d'Or laureates (26 Oct 2026) [Awards]: https://www.uefa.com/ballondor/news/0292-1c27056169a7-bc88d1fdba43-1000--ballon-d-or-laureates-who-has-won-football-s-most-prestig
- Inside FIFA: The Best FIFA Men's Player in stats (8 Jan 2022) [Awards]: https://inside.fifa.com/news/the-best-fifa-mens-player-in-stats
- Wikipedia: FIFA World Player of the Year [Awards]: https://en.wikipedia.org/wiki/FIFA_World_Player_of_the_Year
- Wikipedia: The Best FIFA Men's Player [Awards]: https://en.wikipedia.org/wiki/The_Best_FIFA_Men%27s_Player
- ESPN: Messi beats Haaland to Best FIFA men's award (15 Jan 2024) [Awards]: https://global.espn.com/football/story/_/id/39315385/lionel-messi-beats-erling-haaland-best-fifa-men-award
- Al Jazeera: Messi edges Haaland at FIFA awards (16 Jan 2024) [Awards]: https://www.aljazeera.com/sports/2024/1/16/messi-fifa-best-award-bonmati-2023
- ESPN: European Golden Boot winners list (26 May 2025) [Awards]: https://global.espn.com/soccer/story/_/id/41177877/who-won-most-golden-boots-european-winners-list
- Guinness World Records: Most European Golden Shoe wins [Awards]: https://www.guinnessworldrecords.com/world-records/595514-most-wins-of-the-european-golden-shoe-award
- FC Barcelona: Messi receives 2020/21 Pichichi (29 Nov 2021) [Awards]: https://www.fcbarcelona.com/en/news/2377471/leo-messi-receives-202021-pichichi-trophy
- Guinness World Records: Most Pichichi Trophy wins [Awards]: https://www.guinnessworldrecords.com/world-records/624199-most-wins-of-the-la-liga-top-scorer-award-pichichi-trophy
- ESPN/Reuters: Messi wins Laureus Sportsman of the Year (8 May 2023) [Awards]: https://global.espn.com/football/story/_/id/37638680/lionel-messi-wins-laureus-sportsman-year-argentina-take-best-team-award
- Al Jazeera: Messi, Hamilton jointly crowned Laureus sportsman (18 Feb 2020) [Awards]: https://www.aljazeera.com/sports/2020/2/18/messi-hamilton-jointly-crowned-laureus-sportsman-of-the-year
- UEFA.com: Who has won UEFA Men's Player of the Year? (19 Aug 2019) [Awards]: https://uefa.com/uefachampionsleague/news/0254-0e99d68ce583-a9362a08b3eb-1000--who-has-won-the-uefa-men-s-player-of-the-year-award
- Wikipedia: UEFA Men's Player of the Year Award [Awards]: https://en.wikipedia.org/wiki/UEFA_Men%27s_Player_of_the_Year_Award
- Wikipedia: FIFA World Cup awards [Awards]: https://en.wikipedia.org/wiki/FIFA_World_Cup_awards
- beIN SPORTS: Messi makes history with second Golden Ball [Awards]: https://beinsports.com/en-us/articles-video/messi-makes-history-with-second-golden-ball-2
- CONMEBOL Copa América: stars of Copa América 2021 (11 Jul 2021) [Awards]: https://copaamerica.com/news/mejor-jugador-goleador-mejor-arquero-los-destacados-de-la-conmebol-copa-america-2021/?lang=en
- Wikipedia: 2021 Copa América [Awards]: https://en.wikipedia.org/wiki/2021_Copa_Am%C3%A9rica
- Wikipedia: IFFHS World's Best Playmaker [Awards]: https://en.wikipedia.org/wiki/IFFHS_World%27s_Best_Playmaker
- IFFHS: World's Best Man Playmaker of the Decade 2011–2020 (11 Jan 2021) [Awards]: https://portal.iffhs.com/posts/893
- MLSsoccer.com: Messi named 2025 MLS MVP (9 Dec 2025) [MLS]: https://www.mlssoccer.com/news/inter-miami-cf-forward-lionel-messi-named-2025-landon-donovan-mls-most-valuable-player-for-second-consecutive-season
- MLSsoccer.com: Messi wins 2026 MLS Golden Boot [MLS]: https://www.mlssoccer.com/news/inter-miami-s-lionel-messi-wins-2026-mls-golden-boot-presented-by-audi
- MLSsoccer.com: Inter Miami win 2024 Supporters' Shield [MLS]: https://www.mlssoccer.com/news/inter-miami-win-2024-mls-supporters-shield
- Al Jazeera: Messi double helps Inter Miami clinch Supporters' Shield (3 Oct 2024) [MLS]: https://www.aljazeera.com/sports/2024/10/3/messi-double-helps-inter-miami-edge-columbus-3-2-for-mls-supporters-shield
- MLSsoccer.com: Messi's 100th Inter Miami goal delivers Campeones Cup [MLS]: https://www.mlssoccer.com/competitions/campeones-cup/news/lionel-messi-s-100th-inter-miami-goal-delivers-campeones-cup-trophy
- Yahoo Sports: Messi lifts 48th trophy as Inter Miami win Campeones Cup (17 Sep 2026) [MLS]: https://sports.yahoo.com/articles/lionel-messi-lifts-record-48th-024900408.html
- RSSSF: Lionel Messi international goals (updated 7 Oct 2026) [Internationals]: https://www.rsssf.org/miscellaneous/messi-intlg.html
- ESPN: Messi tracker: all goals, assists, key moments for Miami, Argentina in 2026 (27 Nov 2026) [Stats]: https://www.espn.com/soccer/story/_/id/47978642/lionel-messi-2026-tracker-inter-miami-argentina-games-goals-assists-stats
- ESPN: Columbus eliminates Inter Miami, Messi from MLS playoffs (27 Nov 2026) [MLS]: https://www.espn.com/soccer/story/_/id/50617897/columbus-eliminates-inter-miami-messi-mls-playoffs
- The Nation: Messi caps Argentina career with goal, two assists in emotional farewell (8 Oct 2026) [Internationals]: https://www.nation.com.pk/08-Oct-2026/messi-caps-argentina-career-goal-two-assists-emotional-farewell
- Mundo Albiceleste: Messi named IFFHS Men's World Best Player and Best International Goalscorer (4 Jan 2023) [Awards]: https://mundoalbiceleste.com/2023/01/04/lionel-messi-named-iffhs-mens-world-best-player-and-best-international-goalscorer/
- Mundo Albiceleste: Messi named IFFHS 2022 Men's World Best Playmaker (7 Jan 2023) [Awards]: https://mundoalbiceleste.com/2023/01/07/lionel-messi-named-iffhs-2022-mens-world-best-playmaker/
- Bolavip: Messi wins another prestigious award over Mbappé and Benzema (23 Apr 2023) [Awards]: https://bolavip.com/en/soccer/Lionel-Messi-wins-another-prestigious-award-over-Kylian-Mbappe-and-Karim-Benzema-20230423-0009.html
- Sports Illustrated: 2026 World Cup individual award winners, full list (19 Jul 2026) [Awards]: https://www.si.com/soccer/2026-world-cup-individual-award-winners-full-list
- FourFourTwo: Rodri denies Lionel Messi and claims World Cup Golden Ball (19 Jul 2026) [Awards]: https://fourfourtwo.com/competition/rodri-denies-lionel-messi-and-claims-world-cup-golden-ball-after-spain-prevail-against-argentina
- ESPN: Spain's persistence pays off to win 2026 World Cup as Messi, Argentina exit quietly (19 Jul 2026) [Eras]: https://www.espn.com/soccer/story/_/id/49402253/
- Sky Sports: Lionel Messi named Barcelona captain for 2018/19 season (10 Aug 2018) [Eras]: https://www.skysports.com/football/news/11833/11468691/lionel-messi-named-barcelona-captain-for-201819-season
- TNT Sports (Eurosport): Lionel Messi named new Barcelona captain (10 Aug 2018) [Eras]: https://www.tntsports.co.uk/football/liga/2018-2019/lionel-messi-named-new-barcelona-captain_sto6882892/story.shtml
- ESPN: Messi's Copa America final speech revealed in Netflix documentary (2 Nov 2022) [Eras]: https://global.espn.com/football/story/_/id/37633468/lionel-messi-copa-america-final-speech-revealed-netflix-documentary
- Planet Football: Lionel Messi's spine-tingling team talk before Copa America final (2 Nov 2022) [Eras]: https://www.planetfootball.com/videos/lionel-messi-team-talk-spine-tingling-copa-america-final-2021-video-english-subtitles-netflix
- Scroll.in: 'Qué miras bobo?': Lionel Messi's takedown of Wout Weghorst (1 Jan 2023) [Eras]: https://scroll.in/article/1040459/things-that-made-us-smile-que-miras-bobo-lionel-messis-hilarious-takedown-of-wout-weghorst
- Primera Hora: Wout Weghorst le responde a Messi tras el "qué mirás, bobo" (11 Dec 2022) [Eras]: https://www.primerahora.com/deportes/futbol/notas/wout-weghorst-le-responde-a-messi-tras-el-que-miras-bobo-y-aumenta-la-polemica/
- Know Your Meme: Encara Messi / Ankara Messi [Eras]: https://knowyourmeme.com/memes/encara-messi-ankara-messi
- Yahoo Sports: Discover the origin of 'Ankara Messi' (19 Jul 2026) [Eras]: https://sports.yahoo.com/articles/discover-origin-ankara-messi-viral-191946585.html
- SportsBrief: Ankara Messi: what does this phrase mean, and where did it come from? (1 Jun 2023) [Eras]: https://www.sportsbrief.com/football/41532-ankara-messi-what-phrase-from/
- Qatar Tribune: 'Messi has conquered his final peak and shaken hands with paradise' (20 Dec 2022) [Quotes]: https://qatar-tribune.com/article/39931/sports/messi-has-conquered-his-final-peak-and-shaken-hands-with-paradise
- Planet Football: Peter Drury on Lionel Messi's World Cup glory (18 Dec 2022) [Quotes]: https://www.planetfootball.com/videos/lionel-messi-peter-drury-world-cup-final-final-peak-spine-tingling-commentary
- SPORTbible: Peter Drury's commentary for Lionel Messi finally winning the World Cup (18 Dec 2022) [Quotes]: https://www.sportbible.com/football/lionel-messi-world-cup-final-commentary-025356-20221218
- Sports Illustrated: One year ago: Messi torched Boateng with Champions League goal (6 May 2016) [Quotes]: https://www.si.com/soccer/2016/05/06/messi-boateng-goal-champions-league-barcelona-bayern
- Planet Football: 11 of Martin Tyler's greatest pieces of commentary (17 Jun 2023) [Quotes]: https://www.planetfootball.com/quick-reads/martin-tyler-greatest-pieces-commentary-martial-aguero-macheda
- Planet Football: Seven of Ray Hudson's best pieces of commentary about Lionel Messi (14 Jul 2020) [Quotes]: https://www.planetfootball.com/quick-reads/seven-of-ray-hudsons-best-pieces-of-commentary-about-lionel-messi
- Paste Magazine: Hudson and Phil's El Clasico Messi Call Excerpts, Ranked (28 Apr 2017) [Quotes]: https://pastemagazine.com/soccer/hudson-and-phils-el-clasico-messi-call-excerpts-ra
- Guinness World Records: Most football goals scored in a calendar year [Captions]: https://www.guinnessworldrecords.com/world-records/106274-most-football-goals-scored-in-a-calendar-year
- ESPN: Recapping Messi's record-breaking 2012 (30 May 2014) [Captions]: https://www.espn.com/soccer/story/_/id/37387746/recapping-messi-record-breaking-2012
- Planet Football: Barcelona's XI from the MSN trio's last game together in 2017 (9 Jan 2025) [Captions]: https://www.planetfootball.com/barcelona/barcelona-messi-neymar-suarez-last-game-together-2017-revisited-where-now
- 90min: When Lionel Messi, Neymar and Luis Suarez fired Barcelona to the Champions League (6 Jun 2021) [Captions]: https://www.90min.com/posts/when-lionel-messi-neymar-and-luis-suarez-fired-barcelona-to-the-champions-league

## Photo slots

Slots read from `public/photos/`. When a file is missing, that slot keeps the typography/vector design. `vite.config.js` checks which files exist **at build time**, so a missing photo is never requested (no 404, no console error). Restart `npm run dev` after adding a photo.

| File | Slot | Recommended |
| --- | --- | --- |
| `messi-hero.avif` + `messi-hero.webp` | Hero: shown large in the blaugrana stripe block (replaces the 3D ball), always below the fixed header so face and hair stay fully visible, light parallax, AVIF preloaded, alt text | Made by `npm run photos:hero` from the original `messi-hero.png` (see below) |
| `messi-barcelona` · `messi-paris` · `messi-miami` · `messi-ballondor` (.avif + .webp) | Scroll story chapters, behind the giant words | Made by `npm run photos` from the `.jpg` originals |
| `split-barca` · `split-argentina` (.avif + .webp) | Club / Country split, 4:5 frames | Made by `npm run photos` |
| `log-02-debut-2004` … `log-11-goldenball` (.avif + .webp) | Visual Log tiles (10) | Made by `npm run photos` from the `.png` / `.jpg` originals |
| `era-01-young` … `era-10-ankara` (.avif + .webp) | Messi Eras panels (10), lazy-loaded | Made by `npm run photos` from the `.jpg` originals |
| `messi-closing` (.avif + .webp) | Closing "Gracias, 10" background: **no photo yet**, the closing keeps its typography | Made by `npm run photos` once `messi-closing.jpg` exists (wide landscape 21:9, min 2400×1030) |
| `log-01-worldcup-2022.avif` / `.webp` + `-m.avif` / `-m.webp` | Visual Log centre frame (World Cup 2022), zooms to full screen; lazy-loaded | Made by `npm run photos:log` from the original `log-01-worldcup-2022.png` (see below) |

Story and closing photos are shown greyscale under a strong blau/grana tint, with white text on top.

**Hero photo pipeline:** the original cutout `public/photos/messi-hero.png` (6666×3750, 8.2 MB) is **git-ignored and never shipped** (a Vite step removes it from `dist/`). `npm run photos:hero` ([`scripts/optimize-hero.mjs`](scripts/optimize-hero.mjs), uses the `sharp` devDependency) makes the copy the page uses: trim the transparent border → keep the figure from the hair to just below the crossed arms → pad the sides with transparency to 4:5 → 1200×1500 → AVIF (126 KB) and WebP (210 KB), both transparent and under the 400 KB budget. `<picture>` serves AVIF first with WebP as the fallback; only the AVIF is preloaded (with its type), so nothing downloads twice. Re-run the script after replacing the original. Lighthouse desktop with the photo: Performance 99, Accessibility / Best Practices / SEO 100 (LCP 0.6 s). With the raw 8 MB PNG it was 68–75.

**Visual Log photo pipeline:** the original `public/photos/log-01-worldcup-2022.png` (3840×2160, 5.7 MB) is **git-ignored and never shipped**. `npm run photos:log` ([`scripts/optimize-log.mjs`](scripts/optimize-log.mjs)) makes two crops, each under the 350 KB budget:

- desktop, full frame 2400×1350: AVIF 137 KB, WebP 195 KB;
- mobile (below 640 px), a 7:8 crop from the trophy cup to the back of the head, 1176×1344: AVIF 100 KB, WebP 136 KB. At 390 px the face, the kiss and the trophy stay in the frame.

`<picture>` picks the crop with `media` and AVIF before WebP. The photo is lazy-loaded (it is far below the fold), so it adds nothing to the first load. Alt text: "Lionel Messi kissing the FIFA World Cup trophy, 2022".

**Slot photos pipeline:** `npm run photos` ([`scripts/optimize-photos.mjs`](scripts/optimize-photos.mjs)) makes an AVIF and a WebP copy of every slot photo, each under 350 KB. All originals (`.png` / `.jpg` in `public/photos/`) are git-ignored and removed from `dist/` at build. The originals are small (about 460–736 px wide), so nothing is upscaled: Visual Log tiles are capped at 600 px, split and story photos stay at their original width. Mobile framing uses a focal point per photo (`PHOTO_FOCUS` in `src/data/photos.js`, applied as `object-position`), so faces stay in narrow crops. Every slot photo except the hero is lazy-loaded and has its own alt text (`PHOTO_ALT`).

| Copy | AVIF | WebP |
| --- | --- | --- |
| log-02-debut-2004 (600×1066) | 55 KB | 62 KB |
| log-03-91goals-2012 (461×594) | 37 KB | 43 KB |
| log-04-copa-2021 (600×902) | 65 KB | 88 KB |
| log-05-ballondor-2023 (600×900) | 26 KB | 33 KB |
| log-06-msn (600×749) | 43 KB | 56 KB |
| log-07-bebas (600×801) | 55 KB | 67 KB |
| log-08-laureus (600×600) | 21 KB | 24 KB |
| log-09-goldenshoe (600×709) | 25 KB | 28 KB |
| log-10-iffhs (517×600) | 35 KB | 48 KB |
| log-11-goldenball (600×586) | 30 KB | 40 KB |
| era-01-young (600×903) | 38 KB | 38 KB |
| era-02-false9 (735×912) | 113 KB | 165 KB |
| era-03-beardless (735×1019) | 59 KB | 72 KB |
| era-04-fat (736×920) | 87 KB | 102 KB |
| era-05-lapulga (736×1308) | 69 KB | 76 KB |
| era-06-onemanarmy (735×941) | 62 KB | 68 KB |
| era-07-capitan (682×1024) | 65 KB | 80 KB |
| era-08-villain (736×1104) | 60 KB | 79 KB |
| era-09-wc2026 (736×1308) | 71 KB | 95 KB |
| era-10-ankara (736×921) | 93 KB | 117 KB |
| split-barca (736×1308) | 125 KB | 162 KB |
| split-argentina (736×1103) | 149 KB | 199 KB |
| messi-barcelona (736×440) | 24 KB | 27 KB |
| messi-paris (735×490) | 27 KB | 33 KB |
| messi-miami (735×490) | 26 KB | 35 KB |
| messi-ballondor (736×503) | 39 KB | 50 KB |

**Watermark:** the original `messi-ballondor.jpg` carries a small agency watermark (© AFP/Getty Images) in the bottom-left corner, over the black pedestal. The optimiser cuts the bottom 14 px, which removes it without changing the composition (736×517 → 736×503). The watermark is noted in `PHOTO_CREDITS`.

**Captions** use only checked facts: years and titles from `src/data/messi.js`; "91 goals in one calendar year" (2012, Guinness World Records + ESPN); MSN 2014–2017 with the 2014–15 treble. The log-02 photo (Ronaldinho carrying Messi) is captioned "2004–05 · First season" and does not claim a specific match.

**Badges in photos:** the hero photo shows the Argentina (AFA) badge and a FIFA World Cup patch on the shirt. They are part of the photo and kept as is (owner's decision, not blurred or cropped). The site itself draws no crest or logo.

To measure the page without the optional photos (they stay in place): `MESSI_NO_PHOTOS=1 npm run build`.

**Rights:** only use photos you own or have a license for (for example CC BY / CC BY-SA from Wikimedia Commons, with attribution).

**Credit on the page:** none. The photo credit caption and the photo-credits block were removed at the owner's request; the Sources section lists only the data and quote sources. Alt text: "Lionel Messi in an Argentina shirt with arms crossed".

**Photo credits (record, not rendered):** `PHOTO_CREDITS` in `src/data/photos.js`.

| Photo | Source |
| --- | --- |
| `log-01-worldcup-2022` | Source: [akan saya isi] |
| `log-02-debut-2004` … `log-11-goldenball` | Source: [akan saya isi] (each) |
| `era-01-young` … `era-10-ankara` | Source: [akan saya isi] (each) |
| `split-barca`, `split-argentina` | Source: [akan saya isi] (each) |
| `messi-barcelona`, `messi-paris`, `messi-miami` | Source: [akan saya isi] (each) |
| `messi-ballondor` | Source: [akan saya isi] (watermark on the original: © AFP/Getty Images) |

## Messi Eras

Section 05, after the Visual Log and before the Club / Country split. Label "Fan-named eras"; the names and years are the owner's choice (the names are the fans', not official), told with respect. Each panel: the era photo, the giant name in Big Shoulders, the era in mono and **one** short fact. Facts are counted from the verified lists in `src/data/messi.js` where possible; the others carry their own sources (ids in [`src/data/eras.js`](src/data/eras.js), cards in Sources with the topic "Eras").

| # | Name | Era | Fact | Sources | Photo |
| --- | --- | --- | --- | --- | --- |
| 01 | The Heir | 2005–2008 | FIFA U-20 World Cup 2005 and Olympic gold 2008 with Argentina's youth teams. | counted from `messi.js` | `era-01` ✓ |
| 02 | False 9 Messi | 2009 | 2008–09: La Liga, Copa del Rey and Champions League, then a first Ballon d'Or in 2009. | counted from `messi.js` | `era-02` ✓ |
| 03 | Beardless Messi (“Mode Bocah Ajaib”) | Before 2016 | 50 La Liga goals in 2011–12, his best league season. | counted from `messi.js` | `era-03` ✓ |
| 04 | Fat Messi | 2012 | 91 goals in calendar year 2012, a Guinness World Record. | Guinness World Records · ESPN | `era-04` ✓ |
| 05 | La Pulga | 2015 | 2014–15: La Liga, Copa del Rey and Champions League, and a fifth Ballon d'Or. | counted from `messi.js` | `era-05` ✓ |
| 06 | One Man Army (“1 vs 11”) | 2019 | 36 La Liga goals in 2018–19, a sixth Golden Shoe and a sixth Ballon d'Or. | counted from `messi.js` | `era-06` ✓ |
| 07 | El Capitán | Captain · Barcelona & Argentina | Barcelona captain from 2018–19, and captain of the Argentina side that won the 2021 Copa América. | Sky Sports · TNT Sports (Eurosport) · ESPN · Planet Football | `era-07` ✓ |
| 08 | Villain Messi (“¿Qué mirás, bobo?”) | World Cup 2022 | Said to Wout Weghorst after the quarter-final against the Netherlands. Argentina went on to win the World Cup. | Scroll.in · Primera Hora | `era-08` ✓ |
| 09 | Last Dance | World Cup 2026 | Runner-up: Spain 1–0 Argentina after extra time in the final, 19 July 2026. Silver Ball, eight goals. | ESPN · FourFourTwo · Sports Illustrated | `era-09` ✓ |
| 10 | Ankara Messi | Fan meme · bonus | Named after Joaquim Maria Puyal's call of the solo goal against Getafe, 18 April 2007. | Know Your Meme · Yahoo Sports · SportsBrief | `era-10` ✓ |

- **Motion (from 640 px):** the section is pinned and the row moves left while the page scrolls (scrubbed, like the club story). The pin is 0.55 × the row's travel, so ten panels pass in about five screens of scrolling (≈ 4,100 px at 1280×800). Each name slides in and scales from 0.84 to 1, the era line opens with a clip mask, and the photo drifts the other way inside its frame (parallax: the photo moves slower than the text).
- **Colour blocks:** blau, grana and white alternate. The three Argentina eras (07–09) get a sky-blue band and an "Argentina" chip (`celeste` #75AADB, ink text on it ≈ 7.6:1; never text on white). Ankara Messi is the playful one: the name tilts and a gold "Fan meme" sticker sits on the blau block.
- **Phones (< 640 px):** no pin; a native horizontal swipe row with snap points inside the section (the page itself never scrolls sideways). The row is focusable, so it can be scrolled with the arrow keys.
- **Reduced motion:** a vertical stack at every width, no pin, no parallax.
- **Without a photo** a panel shows its number as a typographic block.
- **Checked, not shown:** the El Capitán dressing-room speech before the 2021 Copa América final. ESPN prints lines of it and Planet Football describes it without quoting it, so no identical wording exists in two sources. "Ankara": the sources agree on the goal (Getafe, Copa del Rey semi-final, 18 April 2007) and the commentator (Joaquim Maria Puyal), but not on the word he said ("encara" per Know Your Meme and SportsBrief, "arranca" per Yahoo Sports), so the panel names neither.

## Club / Country split

Section 06. Barcelona (blau half) and Argentina (white half) side by side, stacked on mobile. Every number is counted from the verified data at render time: 17 seasons, 672 goals / 778 appearances (all competitions, `clubTotals`), 27 Barcelona trophies, Argentina's 208 caps and 126 goals (`international`) and 6 Argentina titles (youth teams included) from `teamTrophies`. The photos open with a scrubbed clip reveal and the giant words slide in. Reduced motion: no reveal.

## Commentary quotes

Section 07, after Messi Eras and the Club / Country split. Rule: a quote is shown only when **at least two sources print the same words**.

| Quote | Who / when | Sources |
| --- | --- | --- |
| "Lionel Messi has conquered his final peak. Lionel Messi has shaken hands with paradise. The little boy from Rosario, Santa Fe, has just pitched up in heaven. He climbs into a galaxy of his own." | Peter Drury, 2022 FIFA World Cup final, after Montiel's penalty | Sentences 1–2: Planet Football (exact) + Qatar Tribune. Sentences 3–4: SPORTbible (exact) + Qatar Tribune. Qatar Tribune prints all four with small typos ("pick", "Sante Fe", "into galaxy"). |
| "It's absolutely world class!" | Martin Tyler, Barcelona v Bayern Munich, Champions League semi-final, 6 May 2015 | Sports Illustrated ("It's astonishing! It's absolutely world-class!") + Planet Football ("…that's ASTONISHING! IT'S ABSOLUTELY WORLD CLASS"). Only the words both print are shown. |
| "…sinks his flaming spear into the hearts of Real Madrid." | Ray Hudson, Real Madrid v Barcelona, El Clásico, Santiago Bernabéu, 23 April 2017 | Planet Football ("The menacing man arrives and sinks his flaming spear…") + Paste Magazine ("Again, the medicine man arrives, and sinks his flaming spear…"). The opening words differ, so only the identical part is shown, next to the log-07 photo. |

**Searched, not shown** (no wording found in two sources): Copa del Rey final v Athletic Club 2015, Barcelona v Liverpool 2019 (free kick), Ecuador v Argentina 2017 (hat-trick). The Ray Hudson El Clásico 2017 line was added later at the owner's request (see the table).

Design: a giant grana quote mark, the Drury call in large blau display type with one sentence per line rising out of a mask (no low-opacity text, so contrast holds throughout), and the Tyler and Hudson calls in two matching blau cards: Tyler's with the MSN-era photo (log-06, Barcelona 2014–2017) on the right, Hudson's with the log-07 photo on the left; on phones the photo sits on top. Reduced motion: shown in full.

## Sources section

Big "SOURCES" title, a "Verified status · Stats as of … · Checked …" badge with a status square, and the rule sentence with a grana bar on the left. Then numbered cards (01–67; the first 8 are shown, the rest open with a "Show all sources (67)" button with `aria-expanded` / `aria-controls`; opening moves focus to card 09, closing keeps focus on the button) in the shot map's style (square corners, blau top rule, no soft shadow): domain in small mono, the source title, one specific sentence about what was taken from it, a topic tag (Stats, Honours, Awards, MLS, Internationals, Quotes, Captions, Eras) and ↗. Everything comes from `SOURCES` in `src/data/messi.js` (66 unique URLs: data, quotes, the Visual Log caption facts and the Messi Eras facts: Guinness + ESPN for 91 goals in 2012, Planet Football + 90min for MSN). Card 67 is "Photos and signature": "Signature reproduced for tribute purposes", and the photo sources are recorded per photo in the project while credits are still being added (no link, nothing invented).

Performance: each card uses `content-visibility: auto` with a size estimate a little taller than any real card, so the ~50 cards at the end of the page are not laid out until they get near the viewport (and a skipped card never overflows into the footer).

## Signature

`public/photos/messi-signature.png` (330×250, git-ignored, not shipped) is vectorised by `npm run signature` ([`scripts/vectorize-signature.mjs`](scripts/vectorize-signature.mjs)): alpha → 4× upscale → threshold → potrace (specks under 40 px² dropped) → `src/data/signature.js` (one compound path for the fill, drawn with `fill-rule="evenodd"` so loops stay open, plus each contour on its own, ordered left to right). `potrace` (GPL-2.0) is a devDependency used only by that script; nothing from it is shipped.

In the closing block it is white on grana, about 26 rem wide. When it enters the viewport it is written on once (≈ 3 s): thick mask strokes follow each contour and reveal the fill, a thin gold-light nib traces ahead and fades out. Paths use `pathLength="1"`, so the hidden start needs no measuring; the path data is a separate 8 KB (gzip) chunk loaded only when the closing section is about one screen away. The SVG is `aria-hidden`, with no "signed by" text. Reduced motion: shown complete.

## Architecture

```
src/
  main.jsx                   fonts (Fontsource, latin subset) + CSS entry
  App.jsx                    sections, Lenis smooth scroll on the GSAP ticker, anchor links with focus
  index.css                  Tailwind v4 @theme tokens, base styles, reduced-motion overrides
  data/messi.js              all numbers, with source ids per entry; SOURCES list; STATS_AS_OF
  data/photos.js             optional photo slot names + alt text; photo(slot) / photoAvif(slot) return a URL or null
  data/eras.js               Messi Eras: ten panels (name, era, one fact counted from messi.js or with its own sources)
  lib/motion.js              prefers-reduced-motion helpers
  components/
    Loader.jsx               iris preloader (GSAP counter ring, mask opens onto the page)
    Nav.jsx                  skip link + section nav
    Hero.jsx                 pinned hero, kinetic headline, giant 10, scroll-scaled type (GSAP + ScrollTrigger)
    Ball3D.jsx               lazy 3D ball host + static SVG fallback (no WebGL)
    Marquee.jsx              text marquee (CSS loop + scroll-velocity skew)
    ScrollStory.jsx          pinned horizontal giant-type chapters (containerAnimation)
    PitchPattern.jsx         hand-drawn SVG pitch
    CareerTelemetry.jsx      bar chart (keyboard roving focus), readout, table view, count-ups
    HonoursSummary.jsx       count-up summary cards (totals counted from the verified lists)
    TrophyTimeline.jsx       honours timeline: Team trophies / Individual awards tabs + type filters
    ShotMap.jsx              Canvas half pitch, illustrative shots (seeded PRNG), aim + shoot
    VisualLog.jsx            zoom parallax: pinned stage, centre frame opens to full screen (clip-path), photo tiles drift out
    Eras.jsx                 Messi Eras: pinned horizontal row (swipe row on phones, stack with reduced motion), parallax photos
    SplitEditorial.jsx       Club / Country split, counted facts, clip reveal
    Commentary.jsx           commentator quotes (two-source rule), masked line reveal
    Photo.jsx                slot photo: AVIF + WebP, lazy, focal point, alt text
    Closing.jsx              closing (optional photo) and the data sources
    Footer.jsx               disclaimer
  three/ballScene.js         three.js scene: faceted icosphere with white/blau/grana panels, ink seams, white cage, pointer/scroll reactive
```

### 3D ball

`three` is loaded with a dynamic `import()` on the visitor's **first interaction** (mouse move, touch, scroll, wheel, key), or after 6 s idle, and only while the hero is near the viewport. It never competes with the first load (separate ~130 KB gzip chunk); the static SVG ball shows until then. The scene pauses when off screen or when the tab is hidden. Without WebGL the static SVG ball stays. The ball is geometry and lighting only, no textures or model files.

Stack: Vite 6, React 18, Tailwind CSS 4, GSAP 3 (ScrollTrigger), Lenis, framer-motion, three.js (lazy); sharp (devDependency, photo optimisation script only). A small Vite plugin in `vite.config.js` preloads the three above-the-fold font files, so the font swap does not shift the hero.

### Visual Log

Section 04, after the shot map and before Messi Eras. While the stage is pinned (160% of the viewport), a GSAP timeline tweens one CSS variable, `--vl-p`, from 1 to 0. The centre frame's `clip-path: inset()` follows it, so the frame opens from a small rounded tile to the full screen without scaling the image (it stays sharp). The image itself goes from 1.2× centred on the kiss to 1×. When open, the whole photo is shown below the header (contained, with a blurred copy of the same file filling the sides). Ten photo tiles (four per side, one above and one below the frame, all inside 3–97 % across and 8–94 % down, so none touches the screen edge or the header; checked for edges and overlaps at 1280×800, 1366×768, 1440×900 and 1920×1080) drift outwards and fade: 2004–05 first season, 91 goals in 2012, MSN 2014–2017, 2× Laureus, Copa América 2021, El Clásico, 8th Ballon d'Or, 6× Golden Shoe, IFFHS Awards, 2× Golden Ball. The four award captions (counts and years) are computed from `individualAwards` in `src/data/messi.js`, so they follow the verified list. A tile without a photo falls back to typography. Below 640 px the frame opens to the full width in the 7:8 crop and the ten tiles follow as a 2-column grid under the stage (only the tile set the screen needs is rendered). With reduced motion there is no pin: the photo is shown open with the tiles in a grid below it (5 columns from 640 px).

Note on log-10: the photo shows the IFFHS World's Best Player 2022 and World's Best International Goal Scorer 2022 trophies, so the tile reads "IFFHS Awards · Best Player 2022 · Best International Goal Scorer 2022 · 4× Playmaker (2015, 2017, 2019, 2022)", all counted from `individualAwards` (both 2022 awards and the 2022 Playmaker were verified on 29 November 2026 in Mundo Albiceleste and Bolavip; Best Player also on Wikipedia). The alt text names the two trophies.

Motion reused from the base: the iris-aperture preloader with a GSAP counter, Lenis wired into `gsap.ticker`, masked kinetic headline reveals and GSAP count-up numbers.

## Accessibility

- Full keyboard use: skip link, section links move focus, chart bars use roving focus (arrow keys, Home/End) with a live readout and a table alternative, filters are `aria-pressed` buttons, and the shot map canvas is focusable (arrows aim, Shift for bigger steps, Enter shoots).
- `prefers-reduced-motion: reduce`: no preloader, no Lenis smooth scroll, no pinning or scroll/entrance animations, no marquee or grain animation, the 3D ball renders one static frame (no rotation, no cursor follow), instant shot replay.
- AA contrast for all text: ink ≈ 17.8:1, muted ≈ 7.6:1, blau ≈ 11.7:1, grana ≈ 7.8:1, grana-dark ≈ 10.2:1, cta ≈ 6.3:1 on white; white ≈ 11.7:1 on blau and ≈ 7.8:1 on grana; gold only on blau (≈ 6.5:1) or as large text on grana (≈ 4.4:1). Rechecked after the blau change (#0018B4) across blocks, charts, shot map, chips and quotes; Lighthouse colour-contrast audit passes.
- Responsive down to 390px with no horizontal scroll.

## Embedding

`vercel.json` sends `Content-Security-Policy: frame-ancestors 'self' https://leon-trueman.vercel.app http://localhost:3000`, so the portfolio can show it in a click-to-load iframe.

## Development

```bash
npm install
npm run dev       # http://localhost:5174
npm run build
npm run preview
npm run photos       # slot photos -> AVIF + WebP
npm run photos:hero  # hero cutout
npm run photos:log   # Visual Log centre photo
npm run signature    # signature PNG -> src/data/signature.js
```

## Credits

- Based on [FerrelHD/leclerc-redline](https://github.com/FerrelHD/leclerc-redline), used with permission. Only source code was imported; no images, video, audio or fonts from the base are in this repository or its history. All F1, driver and team content was removed.
- Fonts: Big Shoulders Display (headings), Archivo (body text, 400 only), JetBrains Mono (numbers, labels, keys; tabular figures). All SIL Open Font License 1.1, self-hosted via Fontsource.
- All graphics are hand-made SVG/Canvas and type. No drawn logos or crests. Photos only via the optional slots (the hero photo shows the AFA badge and a World Cup patch on the shirt, kept as part of the photo).

## License

Not set (base code by FerrelHD, used with permission).
