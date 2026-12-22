// main.jsx: the starting point. Vite runs this file first, and it
// puts your React app onto the page.

// StrictMode: a development-only helper that warns about common mistakes.
// It adds nothing to the live site.
import { StrictMode } from 'react'

// createRoot: connects React to a spot in the HTML page
import { createRoot } from 'react-dom/client'

// Loads your styles for the whole site
import './index.css'

// Your page (App.jsx)
import App from './App.jsx'

// Finds <div id="root"> in index.html and renders <App /> inside it.
// Everything you see on the page starts here.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)