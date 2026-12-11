import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './index.css'
import App from './App.jsx'
import { PanierProvider } from './context/PanierContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <PanierProvider>
        <App />
      </PanierProvider>
    </BrowserRouter>
  </StrictMode>,
)
