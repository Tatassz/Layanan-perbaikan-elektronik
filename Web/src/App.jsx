// App.jsx
import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Sidebar from "./components/Sidebar"; // sidebar customer

// halaman customer
import Home from "./pages/CustomerWeb/Home";
import Login from "./pages/CustomerWeb/Login";
import Form from "./pages/CustomerWeb/Form";
import History from "./pages/CustomerWeb/History";
import Status from "./pages/CustomerWeb/Status";
import Profile from "./pages/CustomerWeb/Profile";
import Register from "./pages/CustomerWeb/Register";

// halaman admin
import AdminDashboard from "./pages/AdminWeb/Dashboard";
import Orders from "./pages/AdminWeb/Orders";

function App() {
  return (
    <Router>
      <Routes>
        {/* ========== CUSTOMER ========== */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* semua halaman customer pakai Sidebar (customer) */}
        <Route
          path="/*"
          element={
            <div style={{ display: "flex" }}>
              <Sidebar />
              <div style={{ marginLeft: "220px", padding: "20px", flex: 1 }}>
                <Routes>
                  <Route path="/" element={<Navigate to="/home" replace />} />
                  <Route path="/home" element={<Home />} />
                  <Route path="/form" element={<Form />} />
                  <Route path="/history" element={<History />} />
                  <Route path="/status" element={<Status />} />
                  <Route path="/profile" element={<Profile />} />
                </Routes>
              </div>
            </div>
          }
        />

        {/* ========== ADMIN ========== */}
      
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />

        {/* Halaman data pesanan admin */}
        <Route path="/admin/orders" element={<Orders />} />
      </Routes>
    </Router>
  );
}

export default App;
