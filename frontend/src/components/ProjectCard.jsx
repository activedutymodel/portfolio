function ProjectCard({ title, audience, built, link, linkText }) {
    return (
        <article>
            <h2>{title}</h2>
            <p><strong>Who it's for:</strong> {audience}</p>
            <p><strong>What I built:</strong> {built}</p>
            <a href={link}>{linkText="View website"}</a>
        </article>
    );
}

export default ProjectCard;