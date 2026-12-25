import { useEffect, useState } from "react";
import EventCard from "../components/EventCard";
import { getEventContent } from "../data/eventContent";

function Home() {
  const [events, setEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchEvents() {
      let savedEvents = [];

      try {
        savedEvents = JSON.parse(
          localStorage.getItem("evently-events") || "[]"
        );

        setEvents(savedEvents);

        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts?_limit=8"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch events.");
        }

        const data = await response.json();

        const apiEvents = data.map((event) => ({
          ...event,
          ...getEventContent(event.id),
        }));

        setEvents([...savedEvents, ...apiEvents]);
      } catch (err) {
        if (savedEvents.length === 0) {
          setError(err.message);
        }
      } finally {
        setIsLoading(false);
      }
    }

    fetchEvents();
  }, []);

  return (
    <section className="home-page">
      <section className="hero-section" aria-labelledby="hero-title">
        <img
          className="hero-image"
          src="https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=2200&q=90"
          alt="A live music event illuminated by dramatic stage lights"
        />

        <div className="hero-overlay" aria-hidden="true" />

        <div className="hero-content">
          <span className="hero-tag">DISCOVER SOMETHING NEW</span>

          <h1 id="hero-title">
            Find experiences worth{" "}
            <span className="gradient-word">remembering.</span>
          </h1>

          <p>
            Discover events, explore new experiences, and make
            unforgettable memories with Evently.
          </p>

          <a className="hero-cta" href="#events">
            Explore experiences <span aria-hidden="true">↘</span>
          </a>
        </div>

        <a className="hero-scroll-cue" href="#events" aria-label="Scroll to explore events">
          <span className="scroll-line" />
          <span>SCROLL TO EXPLORE</span>
        </a>
      </section>

      <div className="events-section" id="events">
        <div className="section-heading">
          <div>
            <span className="section-label">YOUR NEXT STORY STARTS HERE</span>
            <h2>Explore events</h2>
          </div>
          <p>Find your next experience.</p>
        </div>

        {isLoading && <p>Loading events...</p>}

        {error && <p className="error-message">{error}</p>}

        {!isLoading && !error && events.length === 0 && (
          <p>No events available right now.</p>
        )}

        {!isLoading && !error && events.length > 0 && (
          <div className="events-grid">
            {events.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default Home;
