// main.jsx: the starting point. Vite runs this file first.
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// BrowserRouter lets the site have pages (/about, /blog) without full reloads
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* Wrapping App means every page and link inside can use routing */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);