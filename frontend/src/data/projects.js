// Backup copy of the projects. Shown instantly, and kept if the API is down.
const fallbackProjects = [
  {
    id: 1,
    title: "Claim²Away",
    tag: "Featured project",
    audience: "Veterans filing VA disability claims, especially for several conditions at once. It organizes their evidence by condition, tracks what's still missing, and generates one packet ready for a Fully Developed Claim, so they don't have to pay a consultant just to get organized.",
    built: "Built solo, end to end: a React frontend, a Django REST API with Google sign-in, a PostgreSQL data model for claims, conditions, and evidence, PDF packet generation, and automated tests. Deployed with Docker on AWS.",
    link: "https://claimsquaredaway.com",
    link_text: "See Claim²Away live",
    video: "",
  },
  {
    id: 2,
    title: "STAR Civilian",
    tag: "Team project",
    audience: "Veterans translating military experience into civilian careers. It maps their background to target jobs, then generates tailored resumes and STAR interview answers.",
    built: "On a team of four women veterans, I built every React page (login, sign-up, dashboard, experience, target careers, and resume), plus the progress timeline. On the backend, I built the Django history app. I also wrote the team README and our Git workflow guide.",
    link: "",
    link_text: "",
    video: "https://player.vimeo.com/video/1256888667",
  },
];

export default fallbackProjects;