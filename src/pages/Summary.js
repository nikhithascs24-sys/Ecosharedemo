import React from 'react';

function ProgressBar({ value, max = 220 }) {
  const pct = Math.min(100, Math.round((value / max) * 100));
  return (
    <div className="progress">
      <div className="pbar">
        <div className="fill" style={{ width: `${pct}%` }} />
      </div>
      <div className="pmeta">{value} pts • {pct}% towards Eco Hero</div>
    </div>
  );
}

export default function Summary({ friends, expenses, totalGreen }) {
  const totalSpent = expenses.reduce((s,e) => s + e.amount, 0);
  const top = [...friends].sort((a,b) => b.points - a.points)[0];

  return (
    <div className="summary-grid">
      <div className="card stats">
        <h2>Summary</h2>
        <div className="stat-row">
          <div className="stat">
            <div className="label">Total Spent</div>
            <div className="value">₹{totalSpent.toFixed(2)}</div>
          </div>
          <div className="stat">
            <div className="label">Total Green Points</div>
            <div className="value">{totalGreen} pts</div>
          </div>
        </div>

        <h3 style={{marginTop:18}}>Overall Progress</h3>
        <ProgressBar value={totalGreen} max={220} />

        <h3 style={{marginTop:18}}>Top Friend</h3>
        <div className="top-card">
          <div className="tname">{top ? top.name : '—'}</div>
          <div className="tpts">{top ? `${top.points} pts` : '--'}</div>
        </div>
      </div>

      <div className="card tips">
        <h3>Ways to earn more green points</h3>
        <ul>
          <li>Walk / Cycle for short trips: +5 pts</li>
          <li>Public transport or carpool: +3 pts</li>
          <li>Reusable/paper bags, avoid plastics: +2-4 pts</li>
          <li>Buy local, eco-friendly brands: +6-10 pts</li>
          <li>Choose vegetarian meals occasionally: +4 pts</li>
          <li>Plant trees / community work: +10 pts</li>
        </ul>

        <h3 style={{marginTop:12}}>Demo tips</h3>
        <p>Add a few expenses, pick different sustainable options, then visit Summary to show progress and leaderboard during your demo.</p>
      </div>
    </div>
  );
}
