// AdminDashboard.jsx
import React, { useState } from "react";
import {
  FileText,
  Apple,
  Users,
  TrendingUp,
  Settings,
  LogOut,
  Menu,
  X,
  Download,
  Plus,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import "./AdminDashboard.css";

const userData = [
  { id: "U001", age: 14, deficiencies: "Iron, Vitamin D", lastUpdate: "2025-11-05", status: "Active" },
  { id: "U002", age: 12, deficiencies: "Calcium", lastUpdate: "2025-11-04", status: "Active" },
  { id: "U003", age: 16, deficiencies: "Vitamin B12", lastUpdate: "2025-11-03", status: "Inactive" },
  { id: "U004", age: 13, deficiencies: "Iron", lastUpdate: "2025-11-06", status: "Active" },
  { id: "U005", age: 15, deficiencies: "Vitamin D, Calcium", lastUpdate: "2025-11-05", status: "Active" },
];

const deficiencyTrends = [
  { nutrient: "Iron", count: 45 },
  { nutrient: "Vitamin D", count: 38 },
  { nutrient: "Calcium", count: 32 },
  { nutrient: "Vitamin B12", count: 28 },
  { nutrient: "Zinc", count: 22 },
  { nutrient: "Vitamin C", count: 15 },
];

export default function AdminDashboard({ onNavigate }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const SidebarContent = () => (
    <div className="sidebar-content">
      <div className="sidebar-header">
        <div className="sidebar-title">Admin Panel</div>
        <div className="sidebar-subtitle">NutriBalance</div>
      </div>
      <nav className="sidebar-nav">
        <button className="sidebar-item active">
          <FileText size={18} />
          <span>Manage Nutritional Data</span>
        </button>
        <button className="sidebar-item">
          <Apple size={18} />
          <span>Update Dietary Recommendations</span>
        </button>
        <button className="sidebar-item">
          <Users size={18} />
          <span>Track User Health Data</span>
        </button>
        <button className="sidebar-item">
          <TrendingUp size={18} />
          <span>Analytics</span>
        </button>
        <button className="sidebar-item">
          <Settings size={18} />
          <span>Settings</span>
        </button>
      </nav>
      <div className="sidebar-footer">
        <button onClick={() => onNavigate("login")} className="logout-btn stylish-logout">
          <LogOut size={18} /> <span>Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="admin-container">
      <aside className="sidebar-desktop">
        <SidebarContent />
      </aside>
      {sidebarOpen && (
        <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)}>
          <aside className="sidebar-mobile" onClick={e => e.stopPropagation()}>
            <div className="sidebar-mobile-header">
              <span>Admin Menu</span>
              <button onClick={() => setSidebarOpen(false)}>
                <X size={20} />
              </button>
            </div>
            <SidebarContent />
          </aside>
        </div>
      )}
      <div className="main-content">
        <div className="mobile-header">
          <button onClick={() => setSidebarOpen(true)}>
            <Menu size={20} />
          </button>
          <span>Admin Panel</span>
        </div>
        <div className="dashboard">
          <div className="section-header">
            <h1>Admin Dashboard</h1>
            <p>Monitor and manage user health data</p>
          </div>
          <div className="cards-grid">
            <div className="card card-users">
              <h4><Users size={20} /> Total Users</h4>
              <div className="card-value">1,234</div>
              <div className="card-note green">↑ 12% this month</div>
            </div>
            <div className="card card-active">
              <h4><Apple size={20} /> Active Users</h4>
              <div className="card-value">892</div>
              <div className="card-note blue">72% engagement</div>
            </div>
            <div className="card card-alerts">
              <h4><TrendingUp size={20} /> Deficiency Alerts</h4>
              <div className="card-value">156</div>
              <div className="card-note red">⚠ Requires attention</div>
            </div>
            <div className="card card-updates">
              <h4><FileText size={20} /> Updated Entries</h4>
              <div className="card-value">2,847</div>
              <div className="card-note gray">This week</div>
            </div>
          </div>
          <div className="table-card">
            <div className="table-header">
              <h3>User Health Data</h3>
              <div className="table-actions">
                <button className="btn-outline">
                  <Plus size={14} /> Add Nutrient Info
                </button>
                <button className="btn-primary">
                  <Download size={14} /> Export Data
                </button>
              </div>
            </div>
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>User ID</th>
                    <th>Age</th>
                    <th>Key Deficiencies</th>
                    <th>Last Update</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {userData.map((user) => (
                    <tr key={user.id}>
                      <td className="text-blue">{user.id}</td>
                      <td>{user.age}</td>
                      <td>{user.deficiencies}</td>
                      <td>{user.lastUpdate}</td>
                      <td>
                        <span
                          className={`badge ${
                            user.status === "Active" ? "badge-green" : "badge-gray"
                          }`}
                        >
                          {user.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="chart-card">
            <h3>Nutrient Deficiency Trends</h3>
            <p className="chart-desc">Most common deficiencies across all users</p>
            <div className="chart-container">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={deficiencyTrends}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                  <XAxis dataKey="nutrient" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="count" fill="#2ECC71" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}