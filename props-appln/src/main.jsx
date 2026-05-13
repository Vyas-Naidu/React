import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import StateEx1 from './components/StateEx1.jsx'

createRoot(document.getElementById('root')).render(
  <StateEx1></StateEx1>,
)
