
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
      <div className="hero-section">
        <span className="hero-tag">DISCOVER SOMETHING NEW</span>
        <h1>Find experiences worth remembering.</h1>
        <p>
          Discover events, explore new experiences, and make
          unforgettable memories with Evently.
        </p>
      </div>

      <div className="events-section">
        <div className="section-heading">
          <div>
            <span className="section-label">EXPLORE</span>
            <h2>Discover Events</h2>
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
