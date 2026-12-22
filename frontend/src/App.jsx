// App.jsx: the whole page. It lays out the pieces from top to bottom.

// Components: reusable building blocks, each in its own file
import ProjectCard from "./components/ProjectCard";
import CaseStudy from "./components/CaseStudy";
import Links from "./components/Links";

// Logo images. Importing them lets Vite find and bundle the files.
import c2aLogo from "./assets/c2a-logo.png";
import starLogo from "./assets/star-logo.svg";

function App() {
  return (
    // <main> holds the page's main content (helps screen readers)
    <main>
      {/* Name at the top of the page */}
      <h1>Steph Asauskas</h1>

      {/* One-line intro. <br /> puts the tagline on its own line. */}
      <p>
        Marine Corps veteran, full-stack developer, & full-time snail parent.
        <br />
        Slow pets, quick deploys.
      </p>

      {/* Row of contact links: GitHub, LinkedIn, Résumé */}
      <Links />

      {/* Featured project. Each prop fills in one part of the card. */}
      <ProjectCard
        title="Claim²Away"
        tag="Featured project"
        audience="Veterans filing VA disability claims, especially for several conditions at once. It organizes their evidence by condition, tracks what's still missing, and generates one packet ready for a Fully Developed Claim, so they don't have to pay a consultant just to get organized."
        built="Built solo, end to end: a React frontend, a Django REST API with Google sign-in, a PostgreSQL data model for claims, conditions, and evidence, PDF packet generation, and automated tests. Deployed with Docker on AWS."
        link="https://claimsquaredaway.com"
        linkText="See Claim²Away live"
        logo={c2aLogo}
      >
        {/* Anything between the opening and closing tags is passed in as
            "children". Here it puts the case study inside this card. */}
        <CaseStudy />
      </ProjectCard>

      {/* Team project. No link (the repo is private), so the video carries it. */}
      <ProjectCard
        title="STAR Civilian"
        tag="Team project"
        audience="Veterans translating military experience into civilian careers. It maps their background to target jobs, then generates tailored resumes and STAR interview answers."
        built="On a team of four women veterans, I built every React page (login, sign-up, dashboard, experience, target careers, and resume), plus the progress timeline. On the backend, I built the Django history app. I also wrote the team README and our Git workflow guide."
        video="https://player.vimeo.com/video/1256888667"
        logo={starLogo}
      />
    </main>
  );
}

// Lets main.jsx import App and show it on the page
export default App;