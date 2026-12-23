// useState holds data that can change; useEffect runs code after the page loads
import { useState, useEffect } from "react";
import ProjectCard from "./components/ProjectCard";
import CaseStudy from "./components/CaseStudy";
import Links from "./components/Links";
import fallbackProjects from "./data/projects";
import c2aLogo from "./assets/c2a-logo.png";
import starLogo from "./assets/star-logo.svg";
import ContactForm from "./components/ContactForm";


// Where the API lives. Uses localhost unless VITE_API_URL is set (for deploy).
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

// Logos stay in the frontend for now, matched to projects by title
const logos = {
  "Claim²Away": c2aLogo,
  "STAR Civilian": starLogo,
};

function App() {
  // Start with the backup, so the page shows content instantly
  const [projects, setProjects] = useState(fallbackProjects);

  useEffect(() => {
    // Give up after 5 seconds, in case the server is asleep
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);

    fetch(`${API_URL}/api/projects/`, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("API error");
        return response.json();
      })
      .then((data) => setProjects(data))  // swap in the live data
      .catch(() => {})                     // keep the backup on any failure
      .finally(() => clearTimeout(timeout));

    // Cleanup: cancel the request if the page closes first
    return () => controller.abort();
  }, []); // [] = run once, when the page first loads

  return (
    <main>
      <h1>Steph Asauskas</h1>
      <p>
        Marine Corps veteran, full-stack developer, & full-time snail parent.
        <br />
        Slow pets, quick deploys.
      </p>

      <Links />

      {/* One card per project. map() loops through the list. */}
      {projects.map((project) => (
        <ProjectCard
          key={project.id}                 // React needs a unique key per item
          title={project.title}
          tag={project.tag}
          audience={project.audience}
          built={project.built}
          link={project.link}
          linkText={project.link_text}     // API uses snake_case
          video={project.video}
          logo={logos[project.title]}
          trackId={project.title === "Claim²Away" ? "claim2away" : undefined}
        >
          {/* Only Claim²Away gets the case study */}
          {project.title === "Claim²Away" && <CaseStudy />}
        </ProjectCard>
      ))}

      <ContactForm />
      
    </main>
  );
}

export default App;