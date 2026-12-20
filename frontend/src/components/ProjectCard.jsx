function ProjectCard({ title, audience, built, link, linkText, video }) {
    return (
        <article className="project-card">
            <h2>{title}</h2>
            <p><strong>Who it's for:</strong> {audience}</p>
            <p><strong>What I built:</strong> {built}</p>
            {video && (
                <iframe
                    src={video}
                    title={`${title} demo video`}
                    width="640"
                    height="360"
                    allow="fullscreen; picture-in-picture"
                    loading="lazy"
                ></iframe>
            )}
            <a href={link}>{linkText}</a>
        </article>
    );
}

export default ProjectCard;