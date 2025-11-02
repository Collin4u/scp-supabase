import React from 'react';
import { Link, Outlet } from 'react-router-dom';

export default function AdminLayout() {
  return (
    <div>
      <div className="admin-header">
        <h2 className="page">Admin</h2>
        <nav className="admin-nav">
          <Link className="pill" to="/admin">All</Link>
          <Link className="pill" to="/admin/new">Add New</Link>
        </nav>
      </div>
      <div className="card soft"><Outlet /></div>
    </div>
  );
}
