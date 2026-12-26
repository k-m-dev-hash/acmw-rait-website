import React, { useState } from "react";

const events = [
  {
    id: 1,
    title: "KLEOS 4.0",
    category: "Competition",
    image: "/images/kleos.jpg",
    description:
     " A national-level hackathon where students collaborate, innovate and bring their ideas to life.",
  },
  {
    id: 2,
    title: "Mosaic",
    category: "Community",
    image: "/images/mosaic.jpg",
    description:"A national-level UI/UX competition celebrating creativity, design and innovative thinking.",
  },
  {
    id: 3,
    title: "Tech Decoded",
    category: "Technical",
    image: "/images/tech-decoded.jpg",
    description:
      "RAIT's tech podcast exploring technology, ideas and conversations beyond the classroom.",
  },
  {
    id: 4,
    title: "TYNET 2.0",
    category: "Technical",
    image: "/images/tynet.jpg",
    description:
      "An international women hackathon bringing participants together to innovate, collaborate and showcase their technical skills.",
  },
  {
    id: 5,
    title: "Hour of AI",
    category: "Technical",
    image: "/images/hour-of-ai.jpg",
    description:
      "Exploring artificial intelligence, emerging technologies and their growing impact on our world.",
  },
  {
    id: 6,
    title: "Women's Week",
    category: "Community",
    image: "/images/womens-week.jpg",
    description:
      "Celebrating the strength, achievements and contributions of women through community initiatives.",
  },
];

const filters = [
  "All",
  "Technical",
  "Competition",
  "Community",
];

function Events() {
  const [activeFilter, setActiveFilter] =
    useState("All");

  const filteredEvents =
    activeFilter === "All"
      ? events
      : events.filter(
          (event) =>
            event.category === activeFilter
        );

  return (
    <main className="events-page">
      <section className="events-hero">
  <div className="events-container events-hero-grid">

    <div className="events-hero-content">
      <span className="events-eyebrow">
        ACM-W RAIT CHAPTER
      </span>

      <h1>
  Learn, connect & <span>grow.</span>
</h1>

      <p>
  From hands-on workshops to exciting competitions,
  explore the experiences that bring our community together.
</p>
    </div>

    <div className="events-hero-image">
      <img
        src="/images/events-hero.jpg"
        alt="Students participating in ACM-W RAIT events"
      />
    </div>

  </div>
</section>

      <section className="events-section">
        <div className="events-container">
          <div className="events-section-header">
            <div>
              <span className="events-section-label">
                EXPLORE
              </span>

              <h2>Chapter Events</h2>

              <p>
                A glimpse into the initiatives
                organized by ACM-W RAIT.
              </p>
            </div>
          </div>

          <div className="events-filters">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                className={`events-filter ${
                  activeFilter === filter
                    ? "active"
                    : ""
                }`}
                onClick={() =>
                  setActiveFilter(filter)
                }
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="events-grid">
            {filteredEvents.map((event) => (
              <article
                className="ev-card"
                key={event.id}
              >
                <div className="ev-card-image">
                  <img
                    src={event.image}
                    alt={`${event.title} event poster`}
                  />
                </div>

                <div className="ev-card-body">
                  <span className="ev-category">
                    {event.category}
                  </span>

                  <h3>{event.title}</h3>

                  <p>{event.description}</p>

                  <span className="ev-chapter">
                    ACM-W RAIT
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="events-bottom">
        <div className="events-container">
          <div className="events-bottom-content">
            <h2>There's more to come.</h2>

            <p>
              Stay connected with ACM-W RAIT
              for upcoming workshops,
              competitions and community
              initiatives.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Events;