
import { Link } from "react-router-dom";

function EventCard({ event }) {
  return (
    <article className="event-card">
      {event.image && (
        <img
          src={event.image}
          alt={event.title}
          className="event-card-image"
        />
      )}

      <div className="event-card-content">
        <span className="event-category">{event.category}</span>

        <h2>{event.title}</h2>

        <p>{event.description}</p>

        {event.date && <p>📅 {event.date}</p>}
        {event.location && <p>📍 {event.location}</p>}

        <Link to={`/events/${event.id}`} className="event-link">
          View Details →
        </Link>
      </div>
    </article>
  );
}

export default EventCard;
