// Links.jsx: the row of contact links under the intro.
import { useState, useEffect } from "react";
import { track } from "../track";


const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

function Links() {
  // Start with the built-in copy, then swap in the latest upload if the API answers
  const [resumeUrl, setResumeUrl] = useState("/resume.pdf");

  useEffect(() => {
    fetch(`${API_URL}/api/resume/`)
      .then((response) => response.json())
      .then((data) => {
        if (data.display) setResumeUrl(data.display); // null = nothing uploaded
      })
      .catch(() => {}); // API asleep or down: keep /resume.pdf
  }, []);

  return (
    <nav className="links" aria-label="Contact and profiles">
      <a href="https://github.com/activedutymodel" onClick={() => track("github")}>GitHub</a>
      <a href="https://www.linkedin.com/in/stephanieasauskas" onClick={() => track("linkedin")}>LinkedIn</a>
      <a href={resumeUrl} onClick={() => track("resume")}>Résumé</a>
      <a href="#contact">Contact</a>
    </nav>
  );
}

export default Links;