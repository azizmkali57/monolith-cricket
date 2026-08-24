export const heroMatch = {
  id: "ind-aus-t20-1",
  format: "T20 INTERNATIONAL",
  state: "live",
  innings: "2nd Innings",
  teamA: { name: "India", code: "IND", score: "186/4", overs: "16.2 Overs" },
  teamB: { name: "Australia", code: "AUS", score: "174/8", overs: "20 Overs" },
  chaseText: "India need 35 runs from 24 balls",
  crr: "11.39",
  rrr: "8.75",
};

export const liveMatches = [
  {
    id: "ind-aus-t20-1",
    format: "T20",
    state: "live",
    teamA: { code: "IND", score: "186/4" },
    teamB: { code: "AUS", score: "174/8" },
    overs: "16.2 OV",
  },
  {
    id: "eng-sa-odi-1",
    format: "ODI",
    state: "live",
    teamA: { code: "ENG", score: "128/6" },
    teamB: { code: "SA", score: "—" },
    overs: "19.0 OV",
  },
  {
    id: "pak-nz-t20-1",
    format: "T20",
    state: "live",
    teamA: { code: "PAK", score: "98/3" },
    teamB: { code: "NZ", score: "—" },
    overs: "11.3 OV",
  },
  {
    id: "sl-ban-odi-1",
    format: "ODI",
    state: "live",
    teamA: { code: "SL", score: "221/7" },
    teamB: { code: "BAN", score: "—" },
    overs: "20.0 OV",
  },
  {
    id: "wi-afg-t20-1",
    format: "T20",
    state: "live",
    teamA: { code: "WI", score: "45/2" },
    teamB: { code: "AFG", score: "—" },
    overs: "8.0 OV",
  },
];

export const upcomingMatches = [
  {
    id: "ind-eng-t20-2",
    teamA: "India",
    teamB: "England",
    format: "T20I",
    date: "14 Aug 2025",
    time: "7:30 PM IST",
    venue: "Wankhede Stadium, Mumbai",
  },
  {
    id: "aus-sa-odi-2",
    teamA: "Australia",
    teamB: "South Africa",
    format: "ODI",
    date: "16 Aug 2025",
    time: "3:30 PM IST",
    venue: "MCG, Melbourne",
  },
  {
    id: "nz-pak-test-2",
    teamA: "New Zealand",
    teamB: "Pakistan",
    format: "Test",
    date: "18 Aug 2025",
    time: "7:00 PM IST",
    venue: "Eden Park, Auckland",
  },
];

export const scorecard = {
  team: "India",
  score: "186/4",
  overs: "16.2 Overs",
  batting: [
    { name: "Rohit Sharma", onStrike: true, r: 72, b: 48, fours: 7, sixes: 3, sr: "150.0" },
    { name: "Virat Kohli", onStrike: false, r: 51, b: 38, fours: 6, sixes: 1, sr: "134.2" },
  ],
  crr: "11.39",
  rrr: "8.75",
  target: "221",
  recentBalls: ["6", "4", "1", "0", "6", "2", "W", "4"],
  partnership: {
    players: "Rohit Sharma & Virat Kohli",
    runs: 113,
    balls: 78,
  },
};

export const pointsTable = {
  title: "ICC Championship 2025",
  columns: ["Team", "P", "W", "L", "NRR", "Pts"],
  rows: [
    { team: "India", p: 4, w: 4, l: 0, nrr: "+2.81", pts: 8 },
    { team: "Australia", p: 4, w: 3, l: 1, nrr: "+1.92", pts: 6 },
    { team: "England", p: 4, w: 2, l: 2, nrr: "+0.72", pts: 4 },
    { team: "South Africa", p: 4, w: 2, l: 2, nrr: "+0.41", pts: 4 },
    { team: "New Zealand", p: 4, w: 1, l: 3, nrr: "-0.23", pts: 2 },
  ],
};

export const formats = ["All", "Test", "ODI", "T20", "T20 Leagues", "Women", "U19"];