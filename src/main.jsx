import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
const AdminPanel = React.lazy(() => import('./components/AdminPanel.jsx'))
import './index.css'

// Simple path-based routing — no react-router needed
// /admin  => Admin Panel
// /       => Main store
const isAdminRoute = window.location.pathname === '/admin';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {isAdminRoute ? <React.Suspense fallback={null}><AdminPanel /></React.Suspense> : <App />}
  </React.StrictMode>,
)
