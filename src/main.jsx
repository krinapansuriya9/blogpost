import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Modecontext, { ModecontextProvider } from './Context/Modecontext.jsx'

createRoot(document.getElementById('root')).render(
  // <StrictMode>
  <ModecontextProvider> <App /> </ModecontextProvider>  
  // </StrictMode>
)
