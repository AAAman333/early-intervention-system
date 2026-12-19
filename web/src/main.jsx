import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App.jsx'
import { DemoDataProvider } from './data/DemoDataContext.jsx'
import { AdminDataProvider } from './data/AdminDataContext.jsx'
import './styles.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter>
      <DemoDataProvider>
        <AdminDataProvider>
          <App />
        </AdminDataProvider>
      </DemoDataProvider>
    </HashRouter>
  </StrictMode>,
)
