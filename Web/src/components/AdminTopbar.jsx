// src/pages/AdminWeb/AdminPanel.jsx
import React, { useState } from "react";
import AdminSidebar from "../../components/AdminSidebar";

import Dashboard from "./Dashboard";
import Orders from "./Orders";
import Layanan from "./Layanan";

export default function AdminPanel() {
  const [activeMenu, setActiveMenu] = useState("orders"); // default mau buka Orders dulu

  return (
    <div style={{ display: "flex" }}>
      <AdminSidebar activeMenu={activeMenu} onChangeMenu={setActiveMenu} />

      {/* Konten kanan */}
      <div style={{ marginLeft: "260px", padding: "24px", flex: 1 }}>
        {activeMenu === "dashboard" && <Dashboard />}
        {activeMenu === "orders" && <Orders />}
        {activeMenu === "layanan" && <Layanan />}
      </div>
    </div>
  );
}
