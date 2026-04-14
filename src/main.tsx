import React from 'react'
import ReactDOM from 'react-dom/client'
import Home from './Home.tsx'
import './index.css'
// Importamos el Provider del contexto 
import { ParticipantesProvider } from './context/ParticipantesContext'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    {/* Envolvemos a Home para que todos los hijos accedan a los datos */}
    <ParticipantesProvider>
      <Home />
    </ParticipantesProvider>
  </React.StrictMode>,
)