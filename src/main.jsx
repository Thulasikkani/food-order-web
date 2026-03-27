import { createElement, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Navbar from './components/Navbar'
import Body from './components/body'
import App from './components/app'

createRoot(document.getElementById('root')).render(<App/>)