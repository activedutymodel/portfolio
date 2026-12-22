function ProjectCard({ title, audience, built, link, linkText, video, logo, children }) {
  return (
    <article className="project-card">
      <div className="card-top">
        <div>
          <h2>{title}</h2>
          <p><strong>Who it's for:</strong> {audience}</p>
          <p><strong>What I built:</strong> {built}</p>
        </div>
        {logo && <img src={logo} alt={`${title} logo`} className="card-logo" />}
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

      {link && <a href={link}>{linkText}</a>}
      {children}
    </article>
  );
}

export default ProjectCard;