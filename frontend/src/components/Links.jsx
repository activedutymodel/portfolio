// Links.jsx: the row of contact links under the intro.
import { Link } from "react-router-dom";
import { track } from "../track";

function Links() {
  return (
    <nav className="links" aria-label="Contact and profiles">
      <a href="https://github.com/activedutymodel" onClick={() => track("github")}>GitHub</a>
      <a href="https://www.linkedin.com/in/stephanieasauskas" onClick={() => track("linkedin")}>LinkedIn</a>
      {/* NEW: goes to the /resume page instead of straight to the PDF.
          The PDF lookup moved into Resume.jsx. */}
      <Link to="/resume">Résumé</Link>
      <a href="#contact">Contact</a>
    </nav>
  );
}

export default Links;