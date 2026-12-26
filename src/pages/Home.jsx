import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Users,
  Code2,
  Lightbulb,
  Heart,
} from "lucide-react";

function Home() {
  const [imageError, setImageError] = useState(false);

  const initiatives = [
    {
      icon: Code2,
      title: "Learn & Build",
      description:
        "Develop technical skills through workshops, coding sessions and hands-on learning.",
    },
    {
      icon: Users,
      title: "Connect",
      description:
        "Meet students, professionals and mentors who share your passion for technology.",
    },
    {
      icon: Lightbulb,
      title: "Explore",
      description:
        "Discover new ideas, emerging technologies and opportunities in computing.",
    },
    {
      icon: Heart,
      title: "Empower",
      description:
        "Create an inclusive community where everyone has the confidence to grow.",
    },
  ];

  return (
    <main className="home-v2">
      {/* HERO SECTION */}

      <section className="hv2-hero">
        <div className="hv2-container hv2-hero-grid">
          <div className="hv2-hero-content">
            <div className="hv2-label">
              ACM-W STUDENT CHAPTER · RAIT
            </div>

            <h1>
              Empowering women
              <br />
              in <span>computing.</span>
            </h1>

            <p>
              We are a community of students who learn,
              create and grow together. At ACM-W RAIT,
              we believe technology is stronger when
              everyone has a place in shaping it.
            </p>

            <div className="hv2-actions">
              <Link to="/about" className="hv2-primary">
                Get to know us
                <ArrowRight size={18} />
              </Link>

              <Link to="/events" className="hv2-secondary">
                Explore events
              </Link>
            </div>
          </div>

          <div className="hv2-hero-visual">
            <div className="hv2-image-frame">
              {!imageError ? (
                <img
                  src="/images/home-community.jpg"
                  alt="Students learning and collaborating in technology"
                  onError={() => setImageError(true)}
                />
              ) : (
                <div className="hv2-image-fallback">
                  <Users size={60} />
                  <p>Learn. Connect. Grow.</p>
                </div>
              )}
            </div>

            <div className="hv2-image-caption">
              Building the future of technology, together.
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}

      <section className="hv2-intro">
        <div className="hv2-container hv2-intro-grid">
          <div>
            <div className="hv2-label">
              WELCOME TO ACM-W RAIT
            </div>

            <h2>
              More than a
              <br />
              student chapter.
            </h2>
          </div>

          <div>
            <p>
              ACM-W supports, celebrates and advocates
              for the engagement of women in computing.
              Our RAIT student chapter brings this mission
              to life through technical events, learning
              opportunities and community initiatives.
            </p>

            <Link to="/about" className="hv2-text-link">
              Learn more about our chapter
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* INITIATIVES */}

      <section className="hv2-initiatives">
        <div className="hv2-container">
          <div className="hv2-section-heading">
            <div>
              <div className="hv2-label">
                WHAT WE DO
              </div>

              <h2>Learning beyond the classroom.</h2>
            </div>

            <p>
              Opportunities to develop skills,
              discover new interests and make
              meaningful connections.
            </p>
          </div>

          <div className="hv2-card-grid">
            {initiatives.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  className="hv2-card"
                  key={item.title}
                >
                  <div className="hv2-card-icon">
                    <Icon size={24} />
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* EVENTS */}

      <section className="hv2-events">
        <div className="hv2-container hv2-events-inner">
          <div>
            <div className="hv2-label">
              BE A PART OF SOMETHING MORE
            </div>

            <h2>There's always something new to learn.</h2>

            <p>
              From technical workshops and competitions
              to talks and community activities, discover
              what ACM-W RAIT has to offer.
            </p>
          </div>

          <Link to="/events" className="hv2-primary">
            View our events
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* TEAM */}

      <section className="hv2-team">
        <div className="hv2-container hv2-team-inner">
          <div>
            <div className="hv2-label">
              THE PEOPLE BEHIND ACM-W
            </div>

            <h2>Meet our community.</h2>

            <p>
              A team of curious, passionate and
              hardworking students coming together
              to make a difference.
            </p>
          </div>

          <Link to="/team" className="hv2-text-link">
            Meet the team
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Home;