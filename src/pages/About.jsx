import { Link } from "react-router-dom";
import {
  ArrowRight,
  Target,
  Eye,
  Users,
  Lightbulb,
  Heart,
  Code2,
} from "lucide-react";

function About() {
  return (
    <main className="about-page">
      {/* HERO SECTION */}

      <section className="about-intro">
        <div className="about-intro-inner">
          <div className="about-intro-text">
            <p className="about-eyebrow">
              ACM-W STUDENT CHAPTER · RAIT
            </p>

            <h1>
              Technology grows when we{" "}
              <span>grow together.</span>
            </h1>

            <p className="about-description">
              ACM-W RAIT is a student community dedicated
              to supporting and empowering women in
              computing. We bring people together to
              learn, create and explore technology.
            </p>

            <Link to="/events" className="about-button">
              Explore our events
              <ArrowRight size={20} />
            </Link>
          </div>

          <div className="about-hero-image">
            <img
              src="/images/about-community.webp"
              alt="Students collaborating on technology"
            />

            <p>
              Learning, building and growing together.
            </p>
          </div>
        </div>
      </section>

      {/* WHO WE ARE */}

      <section className="about-story">
        <div className="about-story-inner">
          <div>
            <p className="about-eyebrow">
              WHO WE ARE
            </p>

            <h2>
              More than a technical community.
            </h2>
          </div>

          <div className="about-story-text">
            <p>
              ACM-W is an initiative by the Association
              for Computing Machinery that celebrates
              and supports women in computing.
            </p>

            <p>
              At Ramrao Adik Institute of Technology,
              our student chapter provides a platform
              to develop technical skills, exchange ideas
              and build meaningful connections.
            </p>
          </div>
        </div>
      </section>

      {/* MISSION AND VISION */}

      <section className="about-purpose">
        <div className="about-purpose-card">
          <Target size={32} />

          <h3>Our Mission</h3>

          <p>
            To create opportunities for students to
            learn, innovate and participate in the
            computing community through workshops,
            events and collaborative experiences.
          </p>
        </div>

        <div className="about-purpose-card">
          <Eye size={32} />

          <h3>Our Vision</h3>

          <p>
            To build an inclusive future where women
            are encouraged to explore technology,
            lead with confidence and make a meaningful
            impact.
          </p>
        </div>
      </section>

      {/* VALUES */}

      <section className="about-values">
        <div className="about-values-inner">
          <p className="about-eyebrow">
            WHAT WE BELIEVE IN
          </p>

          <h2>Our values.</h2>

          <div className="about-values-grid">
            <div className="about-value-card">
              <Users size={28} />
              <h3>Community</h3>
              <p>
                A supportive space where students can
                connect, share ideas and grow together.
              </p>
            </div>

            <div className="about-value-card">
              <Code2 size={28} />
              <h3>Learning</h3>
              <p>
                Hands-on workshops and technical sessions
                that make learning meaningful.
              </p>
            </div>

            <div className="about-value-card">
              <Lightbulb size={28} />
              <h3>Innovation</h3>
              <p>
                Encouraging curiosity, creativity and
                new ideas in technology.
              </p>
            </div>

            <div className="about-value-card">
              <Heart size={28} />
              <h3>Inclusion</h3>
              <p>
                Creating opportunities for everyone
                to participate and thrive.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}

      <section className="about-cta">
        <div>
          <p className="about-eyebrow">
            THE FUTURE STARTS HERE
          </p>

          <h2>Let's grow together.</h2>

          <p>
            Discover the people behind ACM-W RAIT.
          </p>
        </div>

        <Link to="/team" className="about-button">
          Meet our team
          <ArrowRight size={20} />
        </Link>
      </section>
    </main>
  );
}

export default About;