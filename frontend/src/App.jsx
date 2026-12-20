import ProjectCard from "./components/ProjectCard";
import CaseStudy from "./components/CaseStudy";
import Links from "./components/Links";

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
        built="A full-stack app that helps veterans upload, organize, and track evidence for their claims — built solo with React, Django, and PostgreSQL, with automated tests."
        link="https://claimsquaredaway.com"
      >
        <CaseStudy />
      </ProjectCard>



      <ProjectCard
        title="STAR Civilian (Team project)"
        audience="Veterans translating military experience into civilian careers. It maps their background to target jobs, then generates tailored resumes and STAR interview answers."
        built="On a team of four women veterans, I built every React page (login, sign-up, dashboard, experience, target careers, and resume), plus the progress timeline. On the backend, I built the Django history app. I also wrote the team README and our Git workflow guide."
        video="https://player.vimeo.com/video/1256888667" />

    </main>
  );
}

export default App;