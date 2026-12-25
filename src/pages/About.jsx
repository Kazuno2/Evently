import { useState } from "react";
import "./About.css";

const goals = [
  {
    id: "discover",
    number: "01",
    title: "Discover",
    subtitle: "Find something exciting.",
    description:
      "Explore events, activities, and experiences that match your interests. Evently makes finding your next memorable experience simple and enjoyable.",
    icon: "✦",
    image:
      "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: "connect",
    number: "02",
    title: "Connect",
    subtitle: "Bring people together.",
    description:
      "Discover opportunities to meet people, share interests, and become part of experiences that create meaningful connections.",
    icon: "♡",
    image:
      "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: "create",
    number: "03",
    title: "Create",
    subtitle: "Make something happen.",
    description:
      "Turn your ideas into experiences. Create events, invite others, and give people opportunities to come together and make memories.",
    icon: "✧",
    image:
      "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1000&q=85",
  },
];

function About() {
  const [flippedCards, setFlippedCards] = useState([]);

  const toggleCard = (id) => {
    setFlippedCards((current) =>
      current.includes(id)
        ? current.filter((cardId) => cardId !== id)
        : [...current, id]
    );
  };

  return (
    <main className="about-page">
      {/* HERO SECTION */}
      <section className="about-hero">
        <div className="about-hero-overlay"></div>

        <div className="about-hero-content">
          <span className="about-eyebrow">THE STORY BEHIND EVENTLY</span>

          <h1>
            More than events.
            <br />
            <span>Experiences that stay.</span>
          </h1>

          <p>
            Every gathering has a story. Every experience has the potential
            to become a memory.
          </p>

          <a href="#our-purpose" className="about-hero-button">
            Discover our purpose <span>↓</span>
          </a>
        </div>
      </section>

      {/* WHY EVENTLY EXISTS */}
      <section className="about-purpose" id="our-purpose">
        <div className="about-purpose-content">
          <span className="about-eyebrow">WHY EVENTLY EXISTS</span>

          <h2>
            Every great memory
            <br />
            <span>starts somewhere.</span>
          </h2>

          <div className="about-heading-line"></div>

          <div className="about-purpose-text">
            <p>
              Finding interesting events should be simple. Creating
              opportunities for people to share experiences should be just
              as easy.
            </p>

            <p>
              Evently is an event discovery and management platform designed
              to make that possible. It brings event exploration and event
              creation together in one place.
            </p>

            <p>
              Our goal is simple: make it easier to find something exciting,
              connect through shared interests, and create experiences worth
              remembering.
            </p>
          </div>
        </div>

        {/* FLIP CARDS */}
        <div className="about-goals">
          <div className="about-goals-heading">
            <span className="about-eyebrow">WHAT WE BELIEVE IN</span>
            <h3>Three ideas. One experience.</h3>
            <p>
              Select a card to discover what each part of Evently means.
            </p>
          </div>

          <div className="about-goals-grid">
            {goals.map((goal) => {
              const isFlipped = flippedCards.includes(goal.id);

              return (
                <button
                  type="button"
                  className={`about-flip-card ${
                    isFlipped ? "is-flipped" : ""
                  }`}
                  key={goal.id}
                  onClick={() => toggleCard(goal.id)}
                  aria-pressed={isFlipped}
                  aria-label={`${goal.title}: ${
                    isFlipped ? "show front" : "show description"
                  }`}
                >
                  <span className="about-flip-inner">
                    {/* FRONT */}
                    <span className="about-card-face about-card-front">
                      <img src={goal.image} alt="" />

                      <span className="about-card-overlay"></span>

                      <span className="about-card-number">
                        {goal.number}
                      </span>

                      <span className="about-card-front-content">
                        <span className="about-card-icon">
                          {goal.icon}
                        </span>

                        <span className="about-card-title">
                          {goal.title}
                        </span>

                        <span className="about-card-subtitle">
                          {goal.subtitle}
                        </span>

                        <span className="about-card-hint">
                          Click to discover <span>↗</span>
                        </span>
                      </span>
                    </span>

                    {/* BACK */}
                    <span className="about-card-face about-card-back">
                      <span className="about-card-number">
                        {goal.number}
                      </span>

                      <span className="about-card-back-icon">
                        {goal.icon}
                      </span>

                      <span className="about-card-back-title">
                        {goal.title}
                      </span>

                      <span className="about-card-description">
                        {goal.description}
                      </span>

                      <span className="about-card-hint">
                        Click to flip back <span>↻</span>
                      </span>
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* CLOSING SECTION */}
      <section className="about-closing">
        <span className="about-eyebrow">YOUR NEXT EXPERIENCE STARTS HERE</span>

        <h2>
          There's always something
          <br />
          <span>worth experiencing.</span>
        </h2>

        <p>
          Find your next event. Create your own. Make a memory.
        </p>

        <a href="/" className="about-hero-button">
          Explore Evently <span>→</span>
        </a>
      </section>

      {/* FOOTER */}
      <footer className="about-footer">
        <div className="about-footer-brand">Evently.</div>

        <p>Designed and developed by Rezan Shemsedin.</p>

        <p>Produced: 25 December 2026</p>

        <a href="mailto:kazunokaisen@gmail.com">
          kazunokaisen@gmail.com
        </a>

        <span className="about-copyright">
          © 2026 Evently. All rights reserved.
        </span>
      </footer>
    </main>
  );
}

export default About;