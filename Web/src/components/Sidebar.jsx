import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AiOutlineHome, AiOutlineForm, AiOutlineHistory } from "react-icons/ai";
import { MdOutlineAssignmentTurnedIn, MdPersonOutline } from "react-icons/md";
import "./Sidebar.css";

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  const menuItems = [
    { path: "/home", label: "Home", icon: <AiOutlineHome size={20} /> },
    {
      path: "/form",
      label: "Form Pemesanan",
      icon: <AiOutlineForm size={20} />,
    },
    {
      path: "/history",
      label: "History",
      icon: <AiOutlineHistory size={20} />,
    },
    {
      path: "/status",
      label: "Status",
      icon: <MdOutlineAssignmentTurnedIn size={20} />,
    },
    { path: "/profile", label: "Profile", icon: <MdPersonOutline size={20} /> },
  ];

  return (
    <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>
      {/* Header + Tombol Hamburger */}
      <div className="sidebar-header">
        {!collapsed && <h2>🔧 Servis Elektronik</h2>}
        <button className="hamburger" onClick={() => setCollapsed(!collapsed)}>
          ☰
        </button>
      </div>

      {/* Menu */}
      <ul className="sidebar-menu">
        {menuItems.map((item) => (
          <li key={item.path}>
            <Link
              to={item.path}
              className={`sidebar-link ${
                location.pathname === item.path ? "active" : ""
              }`}
            >
              <span className="sidebar-icon">{item.icon}</span>
              {!collapsed && <span className="sidebar-text">{item.label}</span>}
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
