
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="not-found-page">
      <div className="error-glow"></div>

      <div className="error-content">
        <span className="error-label">SYSTEM MESSAGE · EVENTLY</span>

        <h1 className="error-number">404</h1>

        <h2>WELL, THIS IS AWKWARD.</h2>

        <p className="error-description">
          Looks like you've wandered somewhere
          that doesn't exist.
          Even the stars couldn't find this page.
        </p>

        <div className="error-character">
          ༼ つ ◕_◕ ༽つ
        </div>

        <p className="error-help">
          Sending you a little help!
        </p>

        <Link to="/" className="error-home-button">
          Take me home
        </Link>
      </div>
    </section>
  );
}

export default NotFound;
