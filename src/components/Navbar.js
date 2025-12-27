import React from 'react';
import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <header className="nav-wrap">
      <div className="nav-inner">
        <nav className="left-nav">
          <NavLink to="/" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>Home</NavLink>
          <NavLink to="/add" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>Add Expense</NavLink>
          <NavLink to="/friends" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>Friends</NavLink>
          <NavLink to="/summary" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>Summary</NavLink>
        </nav>

        <div className="brand-center">
          <div className="brand-emoji">🌱</div>
          <h1 className="brand">EcoShare</h1>
        </div>

        <div className="right-nav">
          <div className="user-badge">You</div>
        </div>
      </div>
    </header>
  );
}
