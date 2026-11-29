// Messi Eras: ten fan-named eras (names and years chosen by the site owner; the names are the fans',
// not official). Each panel carries ONE short fact. Facts are counted from the verified lists in
// messi.js where possible; the others list the two (or more) sources that confirm them (ids in SOURCES).
import { teamTrophies, individualAwards, leagueSeasons } from './messi.js';

const ORD = ['', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth'];
const name = (t) => t.label.split(' · ')[0];
const list = (items) => (items.length > 1 ? `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}` : items[0]);
const titlesIn = (when) =>
  teamTrophies.filter((t) => t.when === when && ['league', 'cup', 'ucl'].includes(t.type)).map(name);
const countUpTo = (type, year) => individualAwards.filter((a) => a.type === type && a.year <= year).length;
const award = (re) => individualAwards.find((a) => re.test(a.label));
const season = (s) => leagueSeasons.find((x) => x.season === s);

const youth = teamTrophies.filter((t) => t.type === 'argentina' && t.year <= 2008);
const best = leagueSeasons.reduce((a, b) => (b.goals > a.goals ? b : a));
const s1819 = season('2018–19');
const silverBall = award(/World Cup Silver Ball/);

// tone: colour block (blau / grana / white alternate). argentina: sky-blue accent band.
export const ERAS = [
  {
    slot: 'era01',
    name: 'The Heir',
    era: '2005–2008',
    fact: `${list(youth.map((t) => `${name(t)} ${t.when}`))} with Argentina's youth teams.`,
    tone: 'blau',
  },
  {
    slot: 'era02',
    name: 'False 9 Messi',
    era: '2009',
    fact: `2008–09: ${list(titlesIn('2008–09'))}, then a ${ORD[countUpTo('ballon', 2009)]} Ballon d'Or in 2009.`,
    tone: 'grana',
  },
  {
    slot: 'era03',
    name: 'Beardless Messi',
    sub: 'Mode Bocah Ajaib',
    subLang: 'id',
    era: 'Before 2016',
    fact: `${best.goals} La Liga goals in ${best.season}, his best league season.`,
    tone: 'white',
  },
  {
    slot: 'era04',
    name: 'Fat Messi',
    era: '2012',
    fact: '91 goals in calendar year 2012, a Guinness World Record.',
    sources: ['guinness-91', 'espn-2012'],
    tone: 'blau',
  },
  {
    slot: 'era05',
    name: 'La Pulga',
    era: '2015',
    fact: `2014–15: ${list(titlesIn('2014–15'))}, and a ${ORD[countUpTo('ballon', 2015)]} Ballon d'Or.`,
    tone: 'grana',
  },
  {
    slot: 'era06',
    name: 'One Man Army',
    sub: '1 vs 11',
    era: '2019',
    fact: `${s1819.goals} La Liga goals in 2018–19, a ${ORD[countUpTo('goldenshoe', 2019)]} Golden Shoe and a ${ORD[countUpTo('ballon', 2019)]} Ballon d'Or.`,
    tone: 'white',
  },
  {
    slot: 'era07',
    name: 'El Capitán',
    nameLang: 'es',
    era: 'Captain · Barcelona & Argentina',
    fact: 'Barcelona captain from 2018–19, and captain of the Argentina side that won the 2021 Copa América.',
    sources: ['sky-captain', 'tnt-captain', 'espn-copa-captain', 'pf-copa-captain'],
    tone: 'blau',
    argentina: true,
  },
  {
    slot: 'era08',
    name: 'Villain Messi',
    sub: '¿Qué mirás, bobo?',
    subLang: 'es',
    era: 'World Cup 2022',
    fact: `Said to Wout Weghorst after the quarter-final against the Netherlands. Argentina went on to win the World Cup.`,
    sources: ['scroll-bobo', 'primerahora-bobo'],
    tone: 'grana',
    argentina: true,
  },
  {
    slot: 'era09',
    name: 'Last Dance',
    era: 'World Cup 2026',
    fact: `Runner-up: Spain 1–0 Argentina after extra time in the final, 19 July 2026. ${silverBall ? 'Silver Ball, ' : ''}eight goals.`,
    sources: ['espn-wc2026-final', 'fft-wc2026', 'si-wc2026-awards'],
    tone: 'white',
    argentina: true,
  },
  {
    slot: 'era10',
    name: 'Ankara Messi',
    era: 'Fan meme · bonus',
    fact: "Named after Joaquim Maria Puyal's call of the solo goal against Getafe, 18 April 2007.",
    sources: ['kym-ankara', 'yahoo-ankara', 'sportsbrief-ankara'],
    tone: 'blau',
    playful: true,
  },
];
