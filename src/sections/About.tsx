import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="about-content">
        <div className="about-image">
          <Image
            src="/headshot.jpg"
            alt="Lisa Jorgensen headshot"
            width={150}
            height={150}
            priority
          />
        </div>
        <div className="about-text">
          <h3>About Me</h3>
          <p>
            I’m a full-stack developer with a knack for clean, maintainable code
            and a background in program management. I specialize in creating
            accessible, performant apps using React, TypeScript, and GraphQL,
            blending design precision with a user-first mindset.
          </p>
          <h4>Experience Highlights</h4>
          <ul>
            <li>
              <strong>Adobe</strong> – Program Manager, Global Partner Events –
              Managed 100+ partner-facing events annually with a focus on
              content accessibility and inclusion.
            </li>
            <li>
              <strong>Corner Office Administrative Solutions</strong> – Founder
              – Delivered operations and event strategy solutions to small
              businesses.
            </li>
            <li>
              <strong>House of Lisanity</strong> – Full-stack developer – Built
              production-ready applications like <em>Tracklicant</em>,{" "}
              <em>Eddy Out</em>, and <em>Higher Being</em>.
            </li>
          </ul>
          <h4>Fun Facts</h4>
          <ul>
            <li>World travel adventurer & culture seeker 🌍</li>
            <li>Denver Nuggets fan & unapologetic basketball loyalist 🏀</li>
            <li>Certified personal trainer & CrossFit enthusiast 💪</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
