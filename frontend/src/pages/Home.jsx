// Home.jsx: the main page. Intro, links, featured projects, The Coding Lab, contact form.
import { useState, useEffect } from "react";
import ProjectCard from "../components/ProjectCard";
import LabCard from "../components/LabCard";            // NEW
import CaseStudy from "../components/CaseStudy";
import Links from "../components/Links";
import ContactForm from "../components/ContactForm";
import fallbackProjects from "../data/projects";
import c2aLogo from "../assets/c2a-logo.png";
import starLogo from "../assets/star-logo.svg";
import logo from "../assets/cyber-snail-logo-wide.png";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

// Logos stay in the frontend for now, matched to projects by title
const logos = {
  "Claim²Away": c2aLogo,
  "STAR Civilian": starLogo,
};

function Home() {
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
      .catch(() => { })                     // keep the backup on any failure
      .finally(() => clearTimeout(timeout));

    return () => controller.abort();       // cancel if the page closes first
  }, []);

  // NEW: split the projects into the two sections.
  // Anything not marked "lab" counts as featured, so older data still shows up.
  const featured = projects.filter((project) => project.section !== "lab");
  const lab = projects.filter((project) => project.section === "lab");

  return (
    <>
      <img src={logo} alt="Cyber Snail logo" className="site-logo" />
      <h1>Steph Asauskas</h1>
      <p>
        Marine Corps veteran, full-stack developer, & full-time snail parent.
        <br />
        Slow pets, quick deploys.
      </p>

      <Links />

      {/* Big cards: one per featured project */}
      {featured.map((project) => (
        <ProjectCard
          key={project.id}
          title={project.title}
          tag={project.tag}
          audience={project.audience}
          built={project.built}
          link={project.link}
          linkText={project.link_text}
          video={project.video}
          logo={logos[project.title]}
          trackId={project.title === "Claim²Away" ? "claim2away" : undefined}
        >
          {project.title === "Claim²Away" && <CaseStudy />}
        </ProjectCard>
      ))}

      {/* NEW: The Coding Lab. Only shows if there's at least one lab project */}
      {lab.length > 0 && (
        <section className="lab" aria-labelledby="lab-heading">
          <h2 id="lab-heading">The Coding Lab</h2>
          <p className="lab-intro">Smaller builds where I practice new tools.</p>
          <div className="lab-grid">
            {lab.map((project) => (
              <LabCard
                key={project.id}
                title={project.title}
                audience={project.audience}
                built={project.built}
                link={project.link}
                linkText={project.link_text}
              />
            ))}
          </div>
        </section>
      )}

      <ContactForm />
    </>
  );
}

export default Home;