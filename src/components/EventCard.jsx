
import { Link } from "react-router-dom";

function EventCard({ event }) {
  return (
    <article className="event-card">
      <div className="event-card-content">
        <span className="event-category">{event.category}</span>

        <h2>{event.title}</h2>

        <p>{event.description}</p>

        <Link to={`/events/${event.id}`} className="event-link">
          View Details →
        </Link>
      </div>
    </article>
  );
}

export default EventCard;
