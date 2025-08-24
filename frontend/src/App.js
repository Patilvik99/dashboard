import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import DepartmentPage from "./pages/DepartmentPage";
import Login from "./pages/Login";

export default function App() {
  return (
    <div>
      <nav style={{ padding: '12px', background: '#1e3a8a', color: 'white' }}>
        <Link to="/" style={{ color: 'white', fontWeight: 'bold', textDecoration: 'none' }}>सरकारी डॅशबोर्ड</Link>
        <span style={{ marginLeft: 16 }}></span>
        <Link to="/login" style={{ color: 'white' }}>लॉगिन</Link>
      </nav>

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: 16 }}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/department/:dept_name" element={<DepartmentPage />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </div>
    </div>
  );
}
