function ProjectCard({ title, audience, built, link, linkText, video, children }) {
  return (
    <article className="project-card">
      <h2>{title}</h2>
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
      {link && <a href={link}>{linkText}</a>}
      {children}
    </article>
  );
}

export default ProjectCard;