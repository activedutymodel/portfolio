// NavMenu.jsx: the menu icon (top left) that opens a list of pages.
import { useState, useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";


function NavMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null); // points at the menu, to detect clicks outside it

  useEffect(() => {
    if (!isOpen) return;

    // Close when someone presses Escape...
    function handleKey(event) {
      if (event.key === "Escape") setIsOpen(false);
    }
    // ...or clicks anywhere outside the menu
    function handleClick(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) setIsOpen(false);
    }

    document.addEventListener("keydown", handleKey);
    document.addEventListener("mousedown", handleClick);
    // Cleanup: stop listening once the menu closes
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.removeEventListener("mousedown", handleClick);
    };
  }, [isOpen]);

  const close = () => setIsOpen(false);

  return (
    <nav className="nav-menu" ref={menuRef} aria-label="Site">
      <button
        className="menu-button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}        // tells screen readers if it's open
        aria-controls="site-pages"
        aria-label={isOpen ? "Close menu" : "Open menu"}
      >
        {/* Three lines: the "hamburger" icon */}
        <span></span>
        <span></span>
        <span></span>
      </button>

      {isOpen && (
        <ul id="site-pages" className="menu-list">
          {/* NavLink marks the current page as active; click closes the menu */}
          <li><NavLink to="/" end onClick={close}>Home</NavLink></li>
          <li><NavLink to="/about" onClick={close}>About</NavLink></li>
          <li><NavLink to="/resume" onClick={close}>Résumé</NavLink></li>
          <li><NavLink to="/blog" onClick={close}>Blog</NavLink></li>
        </ul>
      )}
    </nav>
  );
}

export default NavMenu;