import React, { useState, useEffect } from 'react';

const TIPS = [
  'Carry a reusable water bottle 💧',
  'Walk or cycle for short trips 🚶‍♀️🚴',
  'Use public transport or carpool 🚌🚗',
  'Choose vegetarian meals sometimes 🍲',
  'Bring your own bag — avoid plastics 🛍️',
  'Buy locally & support small businesses 🏪',
  'Repair or upcycle instead of throwing away ♻️',
  'Switch to renewable energy if possible ☀️',
  'Plant a tree with friends 🌳',
];

export default function Home({ friends, expenses }) {
  const totalExpenses = expenses.reduce((s, e) => s + e.amount, 0);
  const totalGreen = friends.reduce((s, f) => s + f.points, 0);
  const topFriend = [...friends].sort((a,b) => b.points - a.points)[0];

  const [tipIndex, setTipIndex] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setTipIndex(i => (i + 1) % TIPS.length), 3500);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="home-grid">
      <div className="hero card">
        <h2 className="hero-title">Welcome to <span className="neon">EcoShare</span></h2>
        <p className="hero-sub">Split expenses fairly — earn Green Points for sustainable choices and level up your eco rank.</p>

        <div className="tip-rotor card-tiny">
          <div className="tip-label">Quick Tip</div>
          <div className="tip-text">{TIPS[tipIndex]}</div>
        </div>

        <div className="hero-stats">
          <div className="stat">
            <div className="s-label">Total Spent</div>
            <div className="s-value">₹{totalExpenses.toFixed(2)}</div>
          </div>
          <div className="stat">
            <div className="s-label">Total Green Points</div>
            <div className="s-value">{totalGreen} pts</div>
          </div>
          <div className="stat">
            <div className="s-label">Top Eco Friend</div>
            <div className="s-value">{topFriend ? `${topFriend.name} (${topFriend.points} pts)` : '—'}</div>
          </div>
        </div>

        <div className="cta-row">
          <a href="/add" className="btn big">Add Expense</a>
          <a href="/friends" className="btn">View Friends</a>
        </div>
      </div>

      <div className="recent card">
        <h3>Recent Activity</h3>
        <div className="recent-list">
          {expenses.length === 0 && <div className="empty">No activity yet — add an expense to show green points in action.</div>}
          {expenses.map(exp => (
            <div key={exp.id} className="recent-item">
              <div className="rtop">
                <div className="rdesc">{exp.desc}</div>
                <div className="ramount">₹{exp.amount.toFixed(2)}</div>
              </div>
              <div className="rmeta">{exp.category} • {exp.optionLabel} • +{exp.totalEcoPoints} pts</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
