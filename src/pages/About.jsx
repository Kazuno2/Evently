
function About() {
  return (
    <section className="about-page">
      <div className="about-hero">
        <span className="hero-tag">ABOUT EVENTLY</span>

        <h1>
          Every great memory
          <br />
          starts with <span>an event.</span>
        </h1>

        <p>
          Evently helps people discover experiences, explore
          exciting activities, and create events worth remembering.
          Whether you're looking for inspiration or planning
          something of your own, your next experience starts here.
        </p>
      </div>

      <div className="about-content">
        <div className="about-card">
          <span className="about-icon">✦</span>
          <h2>Discover</h2>
          <p>
            Explore different events and find experiences that
            match your interests.
          </p>
        </div>

        <div className="about-card">
          <span className="about-icon">♡</span>
          <h2>Connect</h2>
          <p>
            Find opportunities to meet people, share interests,
            and enjoy meaningful experiences.
          </p>
        </div>

        <div className="about-card">
          <span className="about-icon">✧</span>
          <h2>Create</h2>
          <p>
            Bring your ideas to life by creating and sharing
            your own events.
          </p>
        </div>
      </div>

      <div className="about-footer">
        <h2>Make room for something memorable.</h2>
        <p>Your next experience is waiting.</p>
      </div>
    </section>
  );
}

export default About;
