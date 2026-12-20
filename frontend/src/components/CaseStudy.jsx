function CaseStudy() {
  return (
    <section>
      <h3>Case study</h3>

      <h4>Problem</h4>
      <p>
        Every VA disability claim needs evidence: medical records, service
        records, buddy statements. With several conditions at once, it's easy
        to lose track of what you have and what's missing. Many veterans pay
        unaccredited consultants just to get organized.
      </p>

      <h4>My role</h4>
      <p>
        Solo build: design, React frontend, Django REST API, PostgreSQL data
        model, and deployment with Docker on AWS EC2.
      </p>

      <h4>Technical decision</h4>
      <p>
        I planned to use ID.me, the login veterans already use on VA.gov, but
        access goes through their sales team. I switched to Google OAuth
        exchanged for a DRF token. Because claim evidence is medical
        information, files are owner-only and every query is filtered to the
        signed-in user.
      </p>

      <h4>What I tested</h4>
      <p>Coming soon.</p>
    </section>
  );
}

export default CaseStudy;