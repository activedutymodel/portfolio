// Resume.jsx: the /resume page. Shows a picture of the résumé, with buttons
// to open the online PDF or the printer-friendly version (with QR codes).
import { useState, useEffect } from "react";
import { track } from "../track";
import preview from "../assets/resume-preview.png";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

function Resume() {
    // Start with the backup copies in frontend/public, then swap in the
    // latest uploads from the admin if the API answers
    const [display, setDisplay] = useState("/resume.pdf");
    const [print, setPrint] = useState("/resume-print.pdf");

    useEffect(() => {
        fetch(`${API_URL}/api/resume/`)
            .then((response) => response.json())
            .then((data) => {
                if (data.display) setDisplay(data.display); // null = nothing uploaded
                if (data.print) setPrint(data.print);
            })
            .catch(() => { }); // API asleep or down: keep the backups
    }, []);

    return (
        <section className="resume-page">
            <h1>Résumé</h1>

            <div className="resume-buttons">
                <a href={display} target="_blank" rel="noreferrer" onClick={() => track("resume")}>
                    Online PDF
                </a>
                <a href={print} target="_blank" rel="noreferrer" onClick={() => track("resume")}>
                    Printer-friendly PDF
                </a>
            </div>
            <p className="resume-note">
                The printer-friendly version is black and white, with QR codes to my portfolio,
                Claim²Away, LinkedIn, and GitHub.
            </p>

            {/* A picture of the résumé: no browser PDF controls, looks the same everywhere.
          The buttons above open the real PDF with working links. */}
            <img
                src={preview}
                alt="Preview of Steph Asauskas's résumé. Use Open PDF above for the full text version."
                className="resume-preview"
            />
        </section>
    );
}

export default Resume;