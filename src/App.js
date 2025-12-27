import React, { useState, useMemo } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import AddExpense from './pages/AddExpense';
import Friends from './pages/Friends';
import Summary from './pages/Summary';
import './App.css';

function App() {
  const [friends, setFriends] = useState([
    { id: 1, name: 'You', points: 0, balance: 0 },
    { id: 2, name: 'Alex', points: 0, balance: 0 },
  ]);
  const [expenses, setExpenses] = useState([]);

  const addFriend = (name) => {
    if (!name.trim()) return;
    const id = Date.now();
    setFriends(prev => [...prev, { id, name, points: 0, balance: 0 }]);
  };

  const computeAndApplyExpense = (expense) => {
    const id = Date.now();
    const participants = expense.participants.length ? expense.participants : friends.map(f => f.id);
    const perShare = +(expense.amount / participants.length).toFixed(2);

    setFriends(prev => {
      const copy = prev.map(p => ({ ...p }));
      // adjust balances
      participants.forEach(pid => {
        if (pid !== expense.payerId) {
          const idx = copy.findIndex(x => x.id === pid);
          if (idx >= 0) copy[idx].balance -= perShare;
        }
      });
      const payerIdx = copy.findIndex(x => x.id === expense.payerId);
      if (payerIdx >= 0) {
        const othersCount = participants.length - 1;
        copy[payerIdx].balance += +(perShare * othersCount).toFixed(2);
      }

      // award points
      if (expense.awardToAll) {
        participants.forEach(pid => {
          const idx = copy.findIndex(x => x.id === pid);
          if (idx >= 0) copy[idx].points += expense.totalEcoPoints;
        });
      } else {
        const idx = copy.findIndex(x => x.id === expense.payerId);
        if (idx >= 0) copy[idx].points += expense.totalEcoPoints;
      }

      return copy;
    });

    const newExpense = {
      id,
      ...expense,
      participants,
      perShare,
      createdAt: new Date().toISOString()
    };
    setExpenses(prev => [newExpense, ...prev]);
  };

  const totalGreenPoints = useMemo(() => friends.reduce((s, f) => s + f.points, 0), [friends]);

  return (
    <div className="app">
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home friends={friends} expenses={expenses} />} />
          <Route path="/add" element={<AddExpense friends={friends} addFriend={addFriend} onAddExpense={computeAndApplyExpense} />} />
          <Route path="/friends" element={<Friends friends={friends} addFriend={addFriend} />} />
          <Route path="/summary" element={<Summary friends={friends} expenses={expenses} totalGreen={totalGreenPoints} />} />
        </Routes>
      </main>
      <footer className="footer">EcoShare — Neon Edition • Share Smart, Live Green ✨</footer>
    </div>
  );
}

export default App;
