import ProjectCard from "./components/ProjectCard";
import CaseStudy from "./components/CaseStudy";

function App() {
  return (
    <main>
      <h1>Steph Asauskas</h1>
      <p>Marine Corps veteran, full-stack developer, & full-time snail parent. 
        Slow pets, quick deploys.</p>

      <ProjectCard
        title="Claim²Away"
        audience="Service Members"
        built="A full-stack app that helps veterans upload, organize, and track evidence for their claims — built solo with React, Django, and PostgreSQL, with automated tests."
        link="https://claimsquaredaway.com"
      />

      <CaseStudy />
    </main>
  );
}

export default App;