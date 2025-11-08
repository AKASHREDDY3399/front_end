import React, { useState } from 'react';
import './UserDashboard.css';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  BarChart,
  Bar
} from 'recharts';

// Sample Chart Data
const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

const pieData = [
  { name: 'Completed', value: 45 },
  { name: 'Pending', value: 25 },
  { name: 'In Progress', value: 30 },
  { name: 'Blocked', value: 10 }
];

const lineData = [
  { name: 'Jan', tasks: 40, reports: 24 },
  { name: 'Feb', tasks: 30, reports: 13 },
  { name: 'Mar', tasks: 20, reports: 98 },
  { name: 'Apr', tasks: 27, reports: 39 },
  { name: 'May', tasks: 18, reports: 48 },
  { name: 'Jun', tasks: 23, reports: 38 },
  { name: 'Jul', tasks: 34, reports: 43 }
];

const barData = [
  { name: 'Mon', completed: 12, pending: 8 },
  { name: 'Tue', completed: 15, pending: 10 },
  { name: 'Wed', completed: 8, pending: 12 },
  { name: 'Thu', completed: 10, pending: 9 },
  { name: 'Fri', completed: 18, pending: 6 }
];

export default function UserDashboard({ onNavigate }) {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="dashboard-container">
      {/* Sidebar Navigation */}
      <aside className="sidebar">
        <h2 className="logo">TaskFlow</h2>
        <ul className="nav">
          <li className={activeTab === 'dashboard' ? 'active' : ''}
              onClick={() => setActiveTab('dashboard')}>Dashboard</li>
          <li className={activeTab === 'tasks' ? 'active' : ''}
              onClick={() => setActiveTab('tasks')}>Tasks</li>
          <li className={activeTab === 'reports' ? 'active' : ''}
              onClick={() => setActiveTab('reports')}>Reports</li>
          <li className={activeTab === 'settings' ? 'active' : ''}
              onClick={() => setActiveTab('settings')}>Settings</li>
          <li style={{marginTop: "2em"}}>
            <button onClick={() => onNavigate("landing")}>Log Out</button>
          </li>
        </ul>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {activeTab === 'dashboard' && (
          <section className="tab-content">
            <h1 className="tab-title">Dashboard Overview</h1>
            <div className="cards-grid">
              <div className="card"><h3>Total Tasks</h3><p>120</p></div>
              <div className="card"><h3>Completed</h3><p>85</p></div>
              <div className="card"><h3>Pending</h3><p>25</p></div>
              <div className="card"><h3>In Progress</h3><p>10</p></div>
            </div>

            <div className="chart-section">
              <div className="chart-card">
                <h3>Task Distribution</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie data={pieData} dataKey="value" outerRadius={80} label>
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Legend />
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="chart-card">
                <h3>Monthly Trends</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={lineData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="tasks" stroke="#8884d8" />
                    <Line type="monotone" dataKey="reports" stroke="#82ca9d" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </section>
        )}

        {activeTab === 'tasks' && (
          <section className="tab-content">
            <h1 className="tab-title">Tasks</h1>
            <table className="tasks-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Task Name</th>
                  <th>Status</th>
                  <th>Deadline</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>1</td><td>Design Homepage</td><td>Completed</td><td>Oct 5</td></tr>
                <tr><td>2</td><td>API Integration</td><td>In Progress</td><td>Oct 10</td></tr>
                <tr><td>3</td><td>Testing Module</td><td>Pending</td><td>Oct 15</td></tr>
                <tr><td>4</td><td>Deploy Build</td><td>Pending</td><td>Oct 20</td></tr>
              </tbody>
            </table>
          </section>
        )}

        {activeTab === 'reports' && (
          <section className="tab-content">
            <h1 className="tab-title">Reports</h1>
            <div className="chart-card large">
              <h3>Weekly Performance</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={barData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="completed" fill="#4CAF50" />
                  <Bar dataKey="pending" fill="#FF9800" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>
        )}

        {activeTab === 'settings' && (
          <section className="tab-content">
            <h1 className="tab-title">Settings</h1>
            <form className="settings-form">
              <label>
                Username
                <input type="text" placeholder="Enter username" />
              </label>
              <label>
                Email
                <input type="email" placeholder="Enter email" />
              </label>
              <label>
                Notifications
                <select>
                  <option>Enabled</option>
                  <option>Disabled</option>
                </select>
              </label>
              <button type="submit">Save Changes</button>
            </form>
          </section>
        )}
      </main>
    </div>
  );
}
