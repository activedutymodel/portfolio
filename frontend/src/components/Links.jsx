// Links.jsx: the row of contact links under the intro.

function Links() {
  return (
    // <nav> marks a group of links. aria-label tells screen readers what it's for.
    // className="links" connects it to the .links styles in index.css.
    <nav className="links" aria-label="Contact and profiles">
      <a href="https://github.com/activedutymodel">GitHub</a>
      <a href="https://www.linkedin.com/in/stephanieasauskas">LinkedIn</a>

      {/* Starts with / so it points to frontend/public/resume.pdf.
          Tip: "Résumé (PDF)" tells people the link opens a file. */}
      <a href="/resume.pdf">Résumé</a>
    </nav>
  );
}

export default Links;