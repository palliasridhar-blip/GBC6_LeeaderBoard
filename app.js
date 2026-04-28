/* ============================================================
   GBC LEADERBOARD — RENDERING LOGIC
   You typically don't need to edit this file. Edit data.js instead.
   ============================================================ */

(function () {
  // Build derived dataset with computed totals
  const data = PARTICIPANTS.map(p => ({
    name: p.name,
    days: p.days.slice(),
    total: p.days.reduce((a, b) => a + b, 0),
  }));

  const numDays = Math.max(...data.map(p => p.days.length), 0);

  /* ---------- Sort & rank ---------- */
  // Sort by total desc, tiebreak by best single day desc
  const ranked = [...data].sort((a, b) => {
    if (b.total !== a.total) return b.total - a.total;
    const aBest = a.days.length ? Math.max(...a.days) : 0;
    const bBest = b.days.length ? Math.max(...b.days) : 0;
    return bBest - aBest;
  });

  // Assign ranks (ties share the same rank)
  let lastTotal = null, lastRank = 0;
  ranked.forEach((p, i) => {
    if (p.total !== lastTotal) { lastRank = i + 1; lastTotal = p.total; }
    p.rank = lastRank;
  });

  /* ---------- Title resolver ---------- */
  function getTitle(total) {
    for (const t of TITLES) {
      if (total >= t.min) return t;
    }
    return null;
  }

  /* ---------- Header: days completed ---------- */
  document.getElementById('days-completed').textContent = `${numDays} / ${TOTAL_DAYS}`;

  /* ---------- Stats strip ---------- */
  const totals = data.map(d => d.total);
  const avg = totals.length ? (totals.reduce((a, b) => a + b, 0) / totals.length).toFixed(1) : '0';
  const high = totals.length ? Math.max(...totals) : 0;
  const allDayScores = data.flatMap(d => d.days);
  const highestSingleDay = allDayScores.length ? Math.max(...allDayScores) : 0;

  const stats = [
    { label: 'PARTICIPANTS', val: data.length, sub: 'Active cohort' },
    { label: 'TOP SCORE',    val: high,         sub: ranked[0] ? ranked[0].name : '—' },
    { label: 'AVERAGE',      val: avg,          sub: 'Across all' },
    { label: 'HIGHEST DAY',  val: highestSingleDay, sub: 'Single-day record' },
  ];
  document.getElementById('stats').innerHTML = stats.map(s => `
    <div class="stat">
      <div class="stat-label">${s.label}</div>
      <div class="stat-value">${s.val}</div>
      <div class="stat-sub">${s.sub}</div>
    </div>
  `).join('');

  /* ---------- Podium (top 3) ---------- */
  const top3 = ranked.slice(0, 3);
  // Visual order: 2nd, 1st, 3rd
  const podiumOrder = [top3[1], top3[0], top3[2]];
  const podiumCls = ['second', 'first', 'third'];
  const medals = [
    { dot: 'silver', label: '2ND PLACE' },
    { dot: 'gold',   label: '1ST PLACE' },
    { dot: 'bronze', label: '3RD PLACE' },
  ];
  const rankNum = ['02', '01', '03'];
  document.getElementById('podium').innerHTML = podiumOrder.map((p, i) => {
    if (!p) return '<div class="podium-card"></div>';
    const best = p.days.length ? Math.max(...p.days) : 0;
    return `
      <div class="podium-card ${podiumCls[i]}">
        <div class="podium-rank">${rankNum[i]}</div>
        <div class="podium-medal"><span class="dot ${medals[i].dot}"></span>${medals[i].label}</div>
        <div class="podium-name">${p.name}</div>
        <div class="podium-score"><b>${p.total}</b>pts &middot; best day ${best}</div>
      </div>
    `;
  }).join('');

  /* ---------- Full standings table ---------- */
  const tableEl = document.getElementById('table');
  const headEl = document.getElementById('table-head');

  // Build table head dynamically based on number of completed days
  const dayHeadCells = Array.from({ length: numDays }, (_, i) =>
    `<div style="text-align:center">D${i + 1}</div>`
  ).join('');
  headEl.innerHTML = `
    <div>#</div>
    <div>Participant</div>
    ${dayHeadCells}
    <div style="text-align:right">Total</div>
  `;

  // Set grid template columns to match: rank + name + N days + total
  const gridCols = `60px 1fr ${'90px '.repeat(numDays).trim()} 110px`;
  document.querySelectorAll('.row').forEach(r => {
    r.style.gridTemplateColumns = gridCols;
  });

  const maxTotal = Math.max(...totals, 1);
  ranked.forEach(p => {
    const title = getTitle(p.total);
    const rankCls = p.rank <= 3 ? `r${p.rank}` : '';
    const dayCells = p.days.map(d => {
      const cls = d === 0 ? 'zero' : (d >= 38 ? 'high' : '');
      return `<div class="day ${cls}">${d}</div>`;
    }).join('');
    const pct = p.total / maxTotal;
    const row = document.createElement('div');
    row.className = `row data ${rankCls}`;
    row.style.gridTemplateColumns = gridCols;
    row.innerHTML = `
      <div class="rank">${String(p.rank).padStart(2, '0')}</div>
      <div class="name">
        ${p.name}
        ${title ? `<span class="badge ${title.cls}">${title.label}</span>` : ''}
      </div>
      ${dayCells}
      <div>
        <div class="total">${p.total}</div>
        <div class="bar-mini"><i style="transform: scaleX(${pct})"></i></div>
      </div>
    `;
    tableEl.appendChild(row);
  });

  /* ---------- Daily breakdown ---------- */
  const daysEl = document.getElementById('days');
  for (let dayIdx = 0; dayIdx < numDays; dayIdx++) {
    const dayData = data
      .map(p => ({ name: p.name, score: p.days[dayIdx] || 0 }))
      .sort((a, b) => b.score - a.score);
    const dayMax = Math.max(...dayData.map(d => d.score), 1);
    const dayAvg = (dayData.reduce((a, b) => a + b.score, 0) / dayData.length).toFixed(1);
    const card = document.createElement('div');
    card.className = 'day-card';
    card.innerHTML = `
      <div class="day-head">
        <div class="day-title">DAY ${dayIdx + 1}</div>
        <div class="day-avg">AVG <b>${dayAvg}</b></div>
      </div>
      ${dayData.map((d, i) => {
        const w = d.score / dayMax;
        const cls   = i === 0 && d.score > 0 ? 'top1' : '';
        const nmCls = i < 3 && d.score > 0 ? 'top' : '';
        const scCls = d.score === 0 ? 'zero' : '';
        return `
          <div class="day-row ${cls}">
            <span class="nm ${nmCls}">${d.name}</span>
            <span class="day-bar"><i style="transform: scaleX(${w})"></i></span>
            <span class="sc ${scCls}">${d.score}</span>
          </div>
        `;
      }).join('')}
    `;
    daysEl.appendChild(card);
  }
})();
