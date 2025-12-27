import React, { useState } from 'react';

export default function Friends({ friends, addFriend }) {
  const [name, setName] = useState('');

  const onAdd = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    addFriend(name.trim());
    setName('');
  };

  return (
    <div className="friends-wrap">
      <div className="left card">
        <h2>Friends</h2>
        <div className="friends-list">
          {friends.map(f => (
            <div key={f.id} className="friend">
              <div>
                <div className="fname">{f.name}</div>
                <div className="fmeta">Green pts: <strong>{f.points}</strong></div>
              </div>
              <div className="balance">₹{f.balance.toFixed(2)}</div>
            </div>
          ))}
        </div>

        <form onSubmit={onAdd} className="add-f">
          <input placeholder="New friend name" value={name} onChange={e => setName(e.target.value)} />
          <button className="btn">Add</button>
        </form>
      </div>

      <div className="right card">
        <h2>Leaderboard</h2>
        <ol className="leaderboard">
          {[...friends].sort((a,b) => b.points - a.points).map(f => (
            <li key={f.id}>
              <span>{f.name}</span>
              <span>{f.points} pts</span>
            </li>
          ))}
        </ol>

        <div className="tips">
          <h4>How to get more green points</h4>
          <ul>
            <li>Walk / Cycle for short trips.</li>
            <li>Use public transport or carpool.</li>
            <li>Bring reusable bags & water bottles.</li>
            <li>Buy local & eco-friendly brands.</li>
            <li>Plant trees & recycle / upcycle items.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
