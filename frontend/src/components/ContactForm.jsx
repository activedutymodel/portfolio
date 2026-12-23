import { useState } from "react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

function ContactForm() {
  // "idle" | "sending" | "sent" | "error": controls what the form shows
  const [status, setStatus] = useState("idle");

  async function handleSubmit(event) {
    event.preventDefault();               // stop the page from reloading
    setStatus("sending");
    const form = event.target;
    const data = Object.fromEntries(new FormData(form)); // inputs -> object

    try {
      const response = await fetch(`${API_URL}/api/contact/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error();
      form.reset();                       // clear the fields
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <h2 id="contact-title">Get in touch</h2>

      <form onSubmit={handleSubmit}>
        {/* Each label's htmlFor matches its input's id, for screen readers */}
        <label htmlFor="name">Name</label>
        <input id="name" name="name" maxLength="100" required />

        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" required />

        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" rows="5" maxLength="2000" required />

        {/* Bot trap: hidden from people and screen readers, bots fill it in */}
        <input
          name="website"
          tabIndex="-1"
          autoComplete="off"
          className="trap"
          aria-hidden="true"
        />

        <button type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send message"}
        </button>

        {/* role="status" makes screen readers announce the result */}
        <p role="status" className="form-status">
          {status === "sent" && "Thanks! I'll get back to you soon."}
          {status === "error" && "Something went wrong. Please try again, or reach me on LinkedIn."}
        </p>
      </form>
    </section>
  );
}

export default ContactForm;