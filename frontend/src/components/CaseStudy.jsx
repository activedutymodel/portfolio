// CaseStudy.jsx: the Claim²Away case study, shown inside its card.

function CaseStudy() {
  return (
    // <details> is a built-in click-to-open toggle (no JavaScript needed).
    // "toggle" = shared heading style; "case-study" = this section's own styles.
    <details className="toggle case-study">
      {/* <summary> is the clickable heading people see while it's closed */}
      <summary>Case study</summary>

      {/* Each h4 + p pair is one part of the case study */}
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
      <p>
        Automated Django tests check that users can never see or change someone
        else's claim, and that common SQL injection attacks on login, sign-up, and
        the claims API are rejected or stored as plain text. They also cover the
        automatic claim status, which users can't set themselves, and that a
        failed PDF service never marks a packet as generated. On the public
        contact form, they test validation, a hidden bot trap, and rate limiting.
      </p>
    </details>
  );
}

export default CaseStudy;