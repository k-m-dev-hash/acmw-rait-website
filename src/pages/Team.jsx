import { Users, Camera, ArrowUpRight } from "lucide-react";
import "./Team.css";
const instagramLink = "https://www.instagram.com/raitacm.w/";

function Team() {
  return (
    <main className="team-page">

      <section className="team-hero">

        <div className="team-hero-content">

          <span className="team-label">
            THE PEOPLE BEHIND ACM-W RAIT
          </span>

          <h1>
            Meet the minds behind the
            <span> community.</span>
          </h1>

          <p>
            Meet the student leaders working together to empower
            women, encourage innovation and build a welcoming
            space in technology.
          </p>

        </div>

        <div className="team-hero-art">

          <Users size={40} strokeWidth={1.5} />

          <p>
            Different perspectives.
            <br />
            Shared purpose.
            <br />
            <strong>One community.</strong>
          </p>

        </div>

      </section>

      <section className="team-committee">

        <div className="team-committee-heading">

          <div>
            <span className="team-section-label">
              OUR PEOPLE
            </span>

            <h2>Core Committee</h2>
          </div>

          <p>
            The people working behind the scenes
            to make ACM-W RAIT possible.
          </p>

        </div>

        <div className="team-coming-card">

          <h3>Meet our committee soon.</h3>

          <p>
            We’re getting ready to introduce the incredible
            people behind ACM-W RAIT. Follow us for updates
            and get to know our team.
          </p>

          <a
            href={instagramLink}
            target="_blank"
            rel="noopener noreferrer"
            className="team-instagram-button"
          >
            <Camera size={20} />
            Follow us on Instagram
            <ArrowUpRight size={18} />
          </a>

        </div>

      </section>

      <section className="team-bottom-section">

        <span>STRONGER TOGETHER</span>

        <h2>Great things begin with a community.</h2>

        <p>
          At ACM-W RAIT, we believe collaboration,
          curiosity and inclusivity can shape the
          future of technology.
        </p>

      </section>

    </main>
  );
}

export default Team;