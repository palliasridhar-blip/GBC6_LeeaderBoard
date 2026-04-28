/* ============================================================
   GBC LEADERBOARD — SCORES DATA
   ------------------------------------------------------------
   This is the ONLY file you need to edit as new days are scored.

   How to update:
   - Each participant has a "days" array.
   - Position 0 = Day 1, position 1 = Day 2, etc.
   - Add new day scores to each participant's array.
   - The total is calculated automatically — you don't need to update it.
   - The total program length is set in TOTAL_DAYS below (default 21).

   Example: when Day 5 is done, change
       days: [31, 39, 35, 35]
   to
       days: [31, 39, 35, 35, 28]
   ============================================================ */

const TOTAL_DAYS = 21;

const PARTICIPANTS = [
  { name: 'Aanvi',     days: [0, 0, 0, 0] },
  { name: 'Aryaman',   days: [31, 39, 35, 35] },
  { name: 'Krrish',    days: [37, 40, 27, 33] },
  { name: 'Mahima',    days: [21, 39, 0, 23] },
  { name: 'Neel',      days: [36, 39, 0, 26] },
  { name: 'Prayuta',   days: [39, 39, 43, 41] },
  { name: 'Ranveer',   days: [36, 39, 25, 30] },
  { name: 'Ridhi',     days: [39, 39, 41, 43] },
  { name: 'Samyuktha', days: [39, 39, 36, 0] },
  { name: 'Soham',     days: [27, 39, 0, 35] },
  { name: 'Sudhanva',  days: [0, 39, 19, 33] },
  { name: 'Viaan',     days: [37, 39, 0, 0] },
  { name: 'Vihan',     days: [36, 39, 31, 38] },
];

/* Title thresholds — adjust these if you want different cutoffs.
   Titles are awarded based on cumulative total points. */
const TITLES = [
  { min: 160, label: 'LEGEND',   cls: 'legend'  },
  { min: 140, label: 'CHAMPION', cls: 'champ'   },
  { min: 100, label: 'FIGHTER',  cls: 'fighter' },
];
