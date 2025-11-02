import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import NavMenu from './components/NavMenu.jsx';

export default function App() {
  return (
    <div className="shell">
      <header className="topbar">
        <div className="logo">🧪 SCP Archive</div>
        <nav className="links">
          <Link className="pill" to="/">Public</Link>
          <Link className="pill" to="/admin">Admin</Link>
        </nav>
      </header>

      <div className="content">
        <aside className="sidebar card"><NavMenu /></aside>
        <section className="main card"><Outlet /></section>
      </div>

      <footer className="foot">supa-scps · React + Supabase</footer>
    </div>
  );
}
