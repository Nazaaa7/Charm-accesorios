// src/main.jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { ThemeProvider } from './contexts/themeToggle.jsx'
import { CartProvider } from './contexts/cartContext.jsx' 
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider>
      <CartProvider> 
        <App />
      </CartProvider>
    </ThemeProvider>
  </React.StrictMode>,
)