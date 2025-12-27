import React, { useState, useEffect } from 'react';

const CATEGORIES = [
  { key: 'food', label: 'Food' },
  { key: 'travel', label: 'Travel' },
  { key: 'shopping', label: 'Shopping' },
  { key: 'sustainable', label: 'Sustainable product' },
  { key: 'utilities', label: 'Utilities' },
  { key: 'fashion', label: 'Fashion' },
];

const SUSTAINABLE_OPTIONS = [
  { key: 'walk', label: 'Walk', pts: 5, desc: 'Walking reduces emissions and improves health.' },
  { key: 'bike', label: 'Cycle', pts: 4, desc: 'Cycling is quick, cheap & green.' },
  { key: 'bus', label: 'Bus / Train', pts: 3, desc: 'Public transport lowers per-person emissions.' },
  { key: 'carpool', label: 'Carpool', pts: 3, desc: 'Share rides to reduce trips.' },
  { key: 'paper_bag', label: 'Paper/Reusable Bag', pts: 2, desc: 'Avoid single-use plastics.' },
  { key: 'recycle', label: 'Recycle / Upcycle', pts: 4, desc: 'Give items another life.' },
  { key: 'local_buy', label: 'Buy Local / Eco Store', pts: 6, desc: 'Support local & reduce transport footprint.' },
  { key: 'veg_meal', label: 'Vegetarian Meal', pts: 4, desc: 'Veg meals have lower carbon footprint.' },
  { key: 'eco_fashion', label: 'Eco-friendly Clothing', pts: 7, desc: 'Sustainable fashion reduces waste.' },
  { key: 'renew_power', label: 'Use Renewable Energy', pts: 8, desc: 'Switching to renewables reduces carbon.' },
  { key: 'plant_tree', label: 'Plant a Tree', pts: 10, desc: 'Long-term carbon removal & community benefit.' },
  { key: 'no_single_use', label: 'Avoid Single-use Items', pts: 3, desc: 'Reduce disposable waste.' },
];

export default function AddExpense({ friends, addFriend, onAddExpense }) {
  const [desc, setDesc] = useState('');
  const [amount, setAmount] = useState('');
  const [payerId, setPayerId] = useState(friends[0]?.id || null);
  const [participants, setParticipants] = useState(friends.map(f => f.id));
  const [category, setCategory] = useState('food');
  const [selectedOption, setSelectedOption] = useState('walk');
  const [awardToAll, setAwardToAll] = useState(true);
  const [newFriend, setNewFriend] = useState('');

  useEffect(() => {
    setParticipants(friends.map(f => f.id));
    if (!friends.find(f => f.id === payerId)) setPayerId(friends[0]?.id || null);
  }, [friends]);

  const toggleParticipant = (id) => {
    setParticipants(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!desc.trim() || !amount || isNaN(+amount)) return alert('Enter valid description and amount.');
    const optionObj = SUSTAINABLE_OPTIONS.find(o => o.key === selectedOption) || { pts: 0, label: 'None' };
    const categoryBonus = category === 'sustainable' ? 6 : 0;
    const totalEcoPoints = optionObj.pts + categoryBonus;
    const expense = {
      desc,
      amount: +amount,
      payerId,
      participants,
      category,
      optionKey: selectedOption,
      optionLabel: optionObj.label,
      totalEcoPoints,
      awardToAll,
    };
    onAddExpense(expense);
    setDesc('');
    setAmount('');
  };

  const handleAddFriend = (e) => {
    e.preventDefault();
    if (!newFriend.trim()) return;
    addFriend(newFriend.trim());
    setNewFriend('');
  };

  return (
    <div className="add-grid">
      <section className="card form">
        <h2>Add Expense <span className="mini">• Earn green points</span></h2>
        <form onSubmit={handleSubmit} className="exp-form">
          <label>What was bought / done
            <input value={desc} onChange={e => setDesc(e.target.value)} placeholder="E.g., Lunch, Ride, Grocery" />
          </label>

          <label>Amount (₹)
            <input value={amount} onChange={e => setAmount(e.target.value)} placeholder="e.g., 300" />
          </label>

          <label>Payer
            <select value={payerId} onChange={e => setPayerId(+e.target.value)}>
              {friends.map(f => <option key={f.id} value={f.id}>{f.name}</option>)}
            </select>
          </label>

          <fieldset className="participants">
            <legend>Participants</legend>
            <div className="chips">
              {friends.map(f => (
                <button key={f.id} type="button" className={participants.includes(f.id) ? 'chip on' : 'chip'} onClick={() => toggleParticipant(f.id)}>
                  {f.name}
                </button>
              ))}
            </div>
          </fieldset>

          <label>Category
            <select value={category} onChange={e => setCategory(e.target.value)}>
              {CATEGORIES.map(c => <option key={c.key} value={c.key}>{c.label}</option>)}
            </select>
          </label>

          <label>Choose sustainable option (awards points)
            <div className="options-grid">
              {SUSTAINABLE_OPTIONS.map(o => (
                <button
                  type="button"
                  key={o.key}
                  className={selectedOption === o.key ? 'opt-btn active' : 'opt-btn'}
                  onClick={() => setSelectedOption(o.key)}
                >
                  <div>
                    <div className="opt-label">{o.label}</div>
                    <div className="opt-desc">{o.desc}</div>
                  </div>
                  <div className="opt-pts">+{o.pts}</div>
                </button>
              ))}
            </div>
          </label>

          <label className="award-row">
            <input type="checkbox" checked={awardToAll} onChange={e => setAwardToAll(e.target.checked)} />
            <span>Award points to <strong>all participants</strong> (otherwise to payer only)</span>
          </label>

          <div className="actions">
            <button className="btn neon" type="submit">Add & Award Points</button>
          </div>
        </form>
      </section>

      <aside className="card side">
        <h3>Manage Friends</h3>
        <form onSubmit={handleAddFriend} className="add-f">
          <input value={newFriend} onChange={e => setNewFriend(e.target.value)} placeholder="Friend name" />
          <button className="btn">Add</button>
        </form>

        <div className="friend-list">
          <h4>Current</h4>
          {friends.map(f => (
            <div className="friend-item" key={f.id}>
              <div className="name">{f.name}</div>
              <div className="meta">Pts: {f.points} • Bal: ₹{f.balance.toFixed(2)}</div>
            </div>
          ))}
        </div>

        <div className="hint">Try selecting <strong>Plant a Tree</strong> or <strong>Eco-friendly Clothing</strong> for higher points.</div>
      </aside>
    </div>
  );
}
