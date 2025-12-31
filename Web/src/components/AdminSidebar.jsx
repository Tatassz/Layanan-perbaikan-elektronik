
import React from "react";
import "./AdminSidebar.css";

export default function AdminSidebar({ activeMenu, onChangeMenu }) {
  const cls = (key) =>
    key === activeMenu ? "admin-nav-item active" : "admin-nav-item";

  return (
    <aside className="admin-sidebar">
      <div className="admin-sidebar-logo">
        <span className="admin-logo-icon">⚡</span>
        <span className="admin-logo-text">Syncron Admin</span>
      </div>

      <nav className="admin-sidebar-nav">
        <button
          type="button"
          className={cls("dashboard")}
          onClick={() => onChangeMenu("dashboard")}
        >
          <span>📊</span>
          <span>Dashboard</span>
        </button>

        <button
          type="button"
          className={cls("orders")}
          onClick={() => onChangeMenu("orders")}
        >
          <span>📝</span>
          <span>Data Pesanan</span>
        </button>
      </nav>

      <div className="admin-sidebar-footer">
        <p className="admin-footer-title">ADMIN</p>
        <p className="admin-footer-name">Tatas Buana</p>
        <button className="admin-btn-logout" type="button">
          Keluar
        </button>
      </div>
    </aside>
  );
}
