import ProjectCard from "./components/ProjectCard";
import CaseStudy from "./components/CaseStudy";
import Links from "./components/Links";
import c2aLogo from "./assets/c2a-logo.png";
import starLogo from "./assets/star-logo.svg";

function App() {
  return (
    <main>
      <h1>Steph Asauskas</h1>
      <p>Marine Corps veteran, full-stack developer, & full-time snail parent.
        <br />
        Slow pets, quick deploys.</p>

      <Links />

      <ProjectCard
        title="Claim²Away"
        audience="Veterans filing VA disability claims, especially for several 
        conditions at once. It organizes their evidence by condition, tracks 
        what's still missing, and generates one packet ready for a Fully Developed 
        Claim, so they don't have to pay a consultant just to get organized."
        built="Built solo, end to end: a React frontend, a Django REST API with Google 
        sign-in, a PostgreSQL data model for claims, conditions, and evidence, PDF packet generation, and automated tests. Deployed with Docker on AWS."
        link="https://claimsquaredaway.com"
        linkText="See Claim²Away live"
        logo={c2aLogo}
        tag="Featured project"
      >

        <CaseStudy />
      </ProjectCard>



      <ProjectCard
        title="STAR Civilian"
        audience="Veterans translating military experience into civilian careers. It maps their background to target jobs, then generates tailored resumes and STAR interview answers."
        built="On a team of four women veterans, I built every React page (login, sign-up, dashboard, experience, target careers, and resume), plus the progress timeline. On the backend, I built the Django history app. I also wrote the team README and our Git workflow guide."
        video="https://player.vimeo.com/video/1256888667"
        logo={starLogo}
        tag="Team project"
      />

    </main>
  );
}

export default App;