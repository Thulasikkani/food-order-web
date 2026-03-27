import { createElement, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Navbar from './components/Navbar'
import Body from './components/Body'
import App from './components/App'

createRoot(document.getElementById('root')).render(<App/>)
