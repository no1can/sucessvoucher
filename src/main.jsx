import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import AdminPanel from './components/AdminPanel.jsx'
import './index.css'

// Simple path-based routing — no react-router needed
// /admin  => Admin Panel
// /       => Main store
const isAdminRoute = window.location.pathname === '/admin';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {isAdminRoute ? <AdminPanel /> : <App />}
  </React.StrictMode>,
)
