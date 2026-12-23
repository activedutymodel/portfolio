// ProjectCard.jsx: one reusable card. App.jsx uses it once per project,
// passing different props each time.

// Records clicks on the main button (see track.js)
import { track } from "../track";

// The { } pulls each prop out by name. A prop that isn't passed is
// undefined, so the "&&" checks below skip that part of the card.
// trackId: the name a button click is saved under, e.g. "claim2away".
function ProjectCard({ title, tag, audience, built, link, linkText, video, logo, trackId, children }) {
  return (
    // <article> marks a self-contained piece of content
    <article className="project-card">

      {/* Top of the card: text on the left, logo on the right */}
      <div className="card-top">
        <div>
          {/* Title with the pill tag beside it */}
          <div className="title-row">
            <h2>{title}</h2>
            {/* Only shows the pill if a tag was passed */}
            {tag && <span className="tag">{tag}</span>}
          </div>

          <p><strong>Who it's for:</strong> {audience}</p>
          <p><strong>What I built:</strong> {built}</p>
        </div>

        {/* Logo. alt="" because the title already names the project,
            so screen readers skip it instead of repeating the name. */}
        {logo && <img src={logo} alt="" className="card-logo" />}
      </div>

      {/* Video in a click-to-open toggle. The iframe doesn't load
          until someone opens it, so the page loads faster. */}
      {video && (
        <details className="toggle">
          <summary>Demonstration</summary>
          <iframe
            src={video}
            title={`${title} demo video`} // names the video for screen readers
            allow="fullscreen; picture-in-picture"
            loading="lazy"
          ></iframe>
        </details>
      )}

      {/* Main button. Only shows if a link was passed.
          On click, records it, but only if this card has a trackId. */}
      {link && (
        <a href={link} onClick={() => trackId && track(trackId)}>
          {linkText}
        </a>
      )}

      {/* Extra content placed between <ProjectCard> tags, like the case study */}
      {children}
    </article>
  );
}

export default ProjectCard;