import React from "react";
import { Routes, Route, Navigate, NavLink } from "react-router-dom";
import CityExplorer from "./components/CityExplorer";
import Admin from "./components/Admin";

export default function App() {
  const linkStyle = ({ isActive }) => ({
    color: isActive ? "var(--text)" : "var(--text)",
    textDecoration: "none",
    fontWeight: isActive ? 800 : 600,
    padding: "6px 10px",
    borderRadius: 8,
    background: isActive ? "var(--accent-weak)" : "transparent",
    border: "1px solid var(--border)",
  });

  return (
    <>
      <header style={{
        padding: "12px 16px",
        borderBottom: "1px solid var(--border)",
        background: "var(--panel)"
      }}>
        <nav style={{ display: "flex", gap: 12 }}>
          <NavLink to="/" end style={linkStyle}>Home</NavLink>
          <NavLink to="/admin" style={linkStyle}>Admin</NavLink>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<CityExplorer />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
