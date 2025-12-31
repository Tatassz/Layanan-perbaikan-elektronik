import React from "react";
import "./Profile.css";

export default function Profile() {
  const user = {
    nama: "John Doe",
    email: "johndoe@example.com",
    nomor: "08123456789",
  };

  const handleEdit = () => {
    alert("Fitur edit profile masih dalam pengembangan 😊");
  };

  const handleLogout = () => {
    alert("Anda berhasil logout");
    window.location.href = "/login"; // arahkan ke halaman login
  };

  return (
    <div className="profile-container">
      <div className="profile-card">
        <div className="profile-avatar">
          <img
            src="https://via.placeholder.com/100"
            alt="avatar"
            className="avatar-img"
          />
        </div>
        <h2 className="profile-name">{user.nama}</h2>
        <p className="profile-email">{user.email}</p>
        <p className="profile-phone">{user.nomor}</p>

        <div className="profile-actions">
          <button className="btn-edit" onClick={handleEdit}>
            Edit Profile
          </button>
          <button className="btn-logout" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
