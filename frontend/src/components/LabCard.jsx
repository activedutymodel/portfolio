// LabCard.jsx: a smaller card for The Coding Lab section.
// Lab projects reuse the same database fields as the big cards:
//   audience = what it does, built = the tech (separated by "·")

function LabCard({ title, audience, built, link, linkText }) {
  // "React · jsPDF" becomes ["React", "jsPDF"] so each one gets its own little chip
  const tech = built ? built.split("·").map((item) => item.trim()) : [];

  return (
    <article className="lab-card">
      <h3>{title}</h3>
      <p>{audience}</p>

      {/* Only show the chips if there's tech listed */}
      {tech.length > 0 && (
        <ul className="lab-tech" aria-label="Built with">
          {tech.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}

      {/* Only show the link if there is one */}
      {link && (
        <a href={link} target="_blank" rel="noreferrer">
          {linkText || "View project"}
        </a>
      )}
    </article>
  );
}

export default LabCard;