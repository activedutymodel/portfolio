import { track } from "../track";

function ProjectCard({ title, tag, audience, built, link, linkText, video, logo, trackId, children }) {
  return (
    <article className="project-card">
      {/* Header row: title (left), tag (center), logo (right) */}
      <div className="card-header">
        <h2>{title}</h2>
        {tag ? <span className="tag">{tag}</span> : <span />}
        {logo ? <img src={logo} alt="" className="card-logo" /> : <span />}
      </div>

      <p><strong>Who it's for:</strong> {audience}</p>
      <p><strong>What I built:</strong> {built}</p>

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