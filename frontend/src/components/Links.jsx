import { track } from "../track";


// Links.jsx: the row of contact links under the intro.
function Links() {
  return (
    // <nav> marks a group of links. aria-label tells screen readers what it's for.
    // className="links" connects it to the .links styles in index.css.
    <nav className="links" aria-label="Contact and profiles">
      <a href="https://github.com/activedutymodel" onClick={() => track("github")}>GitHub</a>
      <a href="https://www.linkedin.com/in/stephanieasauskas" onClick={() => track("linkedin")}>LinkedIn</a>

      {/* Starts with / so it points to frontend/public/resume.pdf.
          Tip: "Résumé (PDF)" tells people the link opens a file. */}
      <a href="/resume.pdf" onClick={() => track("resume")}>Résumé</a>
    </nav>
  );
}

export default Links;