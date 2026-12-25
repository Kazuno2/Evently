
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getEventContent } from "../data/eventContent";

function EventDetails() {
  const { id } = useParams();

  const [event, setEvent] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchEvent() {
      try {
        setIsLoading(true);
        setError("");
        setEvent(null);

        const response = await fetch(
          `https://jsonplaceholder.typicode.com/posts/${id}`
        );

        if (!response.ok) {
          throw new Error("Event not found.");
        }

        const data = await response.json();

        if (!data.id) {
          throw new Error("Event not found.");
        }

        setEvent(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    }

    fetchEvent();
  }, [id]);

  if (isLoading) {
    return <p>Loading event details...</p>;
  }

  if (error || !event) {
    return (
      <section className="event-details-page">
        <h1>Oops!</h1>
        <p>{error || "Event not found."}</p>
        <Link to="/" className="back-link">
          ← Back to Discover Events
        </Link>
      </section>
    );
  }

  const content = getEventContent(event.id);

  return (
    <section className="event-details-page">
      <Link to="/" className="back-link">
        ← Back to Discover Events
      </Link>

      <div className="event-details-content">
        <span className="event-category">{content.category}</span>

        <h1>{content.title}</h1>

        <p>{content.description}</p>

        <div className="event-information">
          <p>
            <strong>Event ID:</strong> {event.id}
          </p>

          <p>
            <strong>Organizer ID:</strong> {event.userId}
          </p>
        </div>

        <Link to="/create" className="event-link">
          Create Your Own Event →
        </Link>
      </div>
    </section>
  );
}

export default EventDetails;
