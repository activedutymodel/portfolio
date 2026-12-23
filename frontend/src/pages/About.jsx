// About.jsx: who I am, beyond the projects
import headshot from "../assets/about-headshot.jpg";
import stephJapan from "../assets/about-japan.jpg";
import modeling from "../assets/about-modeling.jpg";
import marines from "../assets/about-marines.jpg";
import codePlatoon from "../assets/about-code-platoon.jpg";
import snail from "../assets/about-snail.jpg";
import snailHand from "../assets/about-snail-hand.jpg";

function About() {
  return (
    <>
      <h1>About me</h1>

      {/* Headshot first: the first impression */}
      <img src={headshot} alt="Portrait of Steph Asauskas" className="
      about-headshot" />

      <section className="about">
        <p>
          Before I wrote my first line of code, I had walked the runway at New
          York Fashion Week, appeared in a Japanese music video, and served as a
          Marine Corps Sergeant. While stationed in Okinawa, I balanced military
          service with modeling, coaching softball, and studying finance. My years
          in the creative industry shaped my eye for visual detail and
          storytelling, perspectives I now bring to designing and developing
          software.
        </p>

        <figure className="about-figure">
          <div className="photo-pair">
            <img src={stephJapan} alt="Steph in Nara, Japan" loading="lazy" />
            <img src={modeling} alt="Steph modeling in sunlight by the ocean" 
            loading="lazy" />
          </div>
          <figcaption>Nara, Japan, and modeling in Okinawa</figcaption>
        </figure>

        <p>
          One of the most meaningful experiences of my military career was
          leading a COVID-19 contact-tracing team, where I saw firsthand the
          impact that thoughtful leadership, reliable information, and
          well-designed processes can have on people's lives. After five years
          of service, I separated from the Marine Corps in 2023.
        </p>

        <figure className="about-figure">
          <img src={marines} alt="Sergeant Asauskas in her military uniform, 
          smiling and holding her promotion warrant" loading="lazy" />
          <figcaption>Sergeant, United States Marine Corps</figcaption>
        </figure>

        <p>
          After leaving the military, navigating the VA disability claims
          process gave me a new perspective on how technology could make
          complicated systems more accessible. That experience eventually
          inspired Claim²Away, a full-stack application I built to help veterans
          organize their evidence and approach the claims process with more
          confidence.
        </p>

        <p>
          I transitioned from finance to software engineering through Code
          Platoon, where I learned to turn ideas into functional applications.
          I'm particularly drawn to building technology that makes difficult
          tasks easier, protects the people who use it, and solves problems
          worth solving.
        </p>

        <figure className="about-figure">
          <img src={codePlatoon} alt="Steph holding her Code Platoon certificate 
          of completion" loading="lazy" />
          <figcaption>Graduating from Code Platoon, December 2026</figcaption>
        </figure>

        <p>
          As I continue developing my skills, I'm excited to explore
          cybersecurity, artificial intelligence, and autonomous systems. I want
          to understand not only how technology works, but how to make it more
          secure, reliable, and genuinely useful.
        </p>

        <p>
          Outside of technology, I have a fascination with malacology (the study
          of mollusks). It all started when I discovered a tiny garden snail on
          one of my houseplants in 2025. I named him Udon, and what began as
          caring for one unexpectedly charming little creature turned into a
          genuine passion for understanding snails, their behavior, and the
          ecosystems they inhabit. Although Udon is no longer with me, his little
          legacy lives on through my growing collection of snails and the miniature
          ecosystems I build for them.
        </p>

        <figure className="about-figure">
          <div className="photo-pair">
            <img src={snailHand} alt="A garden snail eating a piece of carrot on 
            Steph's hand" loading="lazy" />
            <img src={snail} alt="A garden snail climbing the rim of a glass 
            terrarium with moss and cork" loading="lazy" />
          </div>
          <figcaption>One of my pet garden snails, Nabo</figcaption>
        </figure>
      </section>
    </>
  );
}

export default About;