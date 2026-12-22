function ProjectCard({ title, tag, audience, built, link, linkText, video, logo, children }) {
    return (
        <article className="project-card">
            <div className="card-top">
                <div>
                    <div className="title-row">
                        <h2>{title}</h2>
                        {tag && <span className="tag">{tag}</span>}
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

            {link && <a href={link}>{linkText}</a>}
            {children}
        </article>
    );
}

export default ProjectCard;