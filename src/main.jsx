import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import Admin from './Admin.jsx'
import './index.css'

const Page = window.location.pathname === '/admin' ? Admin : App
ReactDOM.createRoot(document.getElementById('root')).render(<React.StrictMode><Page /></React.StrictMode>)
