import { track } from "../track";

function ProjectCard({ title, tag, audience, built, link, linkText, video, logo, trackId, children }) {
  return (
    <article className="project-card">
      {/* NEW: tag sits on its own line, centered at the very top of the card */}
      {tag && (
        <div className="tag-row">
          <span className="tag">{tag}</span>
        </div>
      )}

      <div className="card-top">
        <div>
          <div className="title-row">
            <h2>{title}</h2>
          </div>
          <p><strong>Who it's for:</strong> {audience}</p>
          <p><strong>What I built:</strong> {built}</p>
        </div>
        {logo && <img src={logo} alt="" className="card-logo" />}
      </div>

      {video && (
        <details className="toggle">
          <summary>Demonstration</summary>
          <iframe
            src={video}
            title={`${title} demo video`}
            allow="fullscreen; picture-in-picture"
            loading="lazy"
          ></iframe>
        </details>
      )}

      {link && (
        <a href={link} onClick={() => trackId && track(trackId)}>
          {linkText}
        </a>
      )}

      {children}
    </article>
  );
}

export default ProjectCard;