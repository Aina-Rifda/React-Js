/**
 * Entry Point Utama Aplikasi React (main.jsx)
 * Menginisialisasi DOM container ('root'), mengaktifkan StrictMode untuk pengecekan kode,
 * serta me-render komponen hierarki tertinggi (<App />).
 */
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Mengambil elemen kontainer DOM dengan id 'root' dan membuat React Root
createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* Komponen Utama Aplikasi */}
    <App />
  </StrictMode>,
)
