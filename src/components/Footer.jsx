import { Link } from "react-router-dom";
import { Heart } from "lucide-react";

function Footer() {
  return (
    <footer className="acmw-footer">
      <div className="acmw-footer-container">

        <div className="acmw-footer-grid">

          <div className="acmw-footer-brand">
            <Link to="/" aria-label="ACM-W RAIT Home">
             <img
  src={`${import.meta.env.BASE_URL}images/acm-logo.png`}
  alt="ACM-W RAIT"
  className="acmw-footer-logo"
/>
            </Link>

            <p>
              Building a community where everyone can
              learn, create and grow in technology.
            </p>
          </div>

          <div className="acmw-footer-links">
            <h3>Explore</h3>

            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/events">Events</Link>
            <Link to="/team">Team</Link>
          </div>

          <div className="acmw-footer-socials">
            <h3>Connect</h3>

            <a
              href="https://www.instagram.com/raitacm.w/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>

            <a
              href="https://www.linkedin.com/company/rait-acm-w-student-chapter/home/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </div>

        </div>

        <div className="acmw-footer-bottom">
          <p>© {new Date().getFullYear()} ACM-W RAIT</p>

          <p className="acmw-footer-credit">
            Made for the curious.
            <Heart size={17} strokeWidth={1.8} />
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;