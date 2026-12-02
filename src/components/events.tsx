import { FiArrowUpRight, FiCalendar, FiMaximize2 } from "react-icons/fi";
import awardsPoster from "../assets/site/faculty-awards-2027.webp";
import awardsPreview from "../assets/site/faculty-awards-2027-preview.webp";
import voyagerPoster from "../assets/site/voyager-webinar-2026.webp";
import voyagerPreview from "../assets/site/voyager-webinar-2026-preview.webp";
import { email } from "../utils/constant";

const events = [
  {
    hidden: true,
    label: "Call for applications",
    title: "Faculty Awards & Conference on New Age Skills for Teachers",
    dateLabel: "Application deadline",
    dateTime: "2027-01-20",
    date: "20 January 2027",
    description:
      "The conference at MIT Chennai covers teaching methods, accreditation, industry collaboration, and research opportunities.",
    poster: awardsPoster,
    preview: awardsPreview,
    applicationUrl: `mailto:${email}?subject=Faculty%20Awards%20application`,
  },
  {
    label: "Past webinar",
    title: "NASA’s Journey with Voyager",
    dateLabel: "",
    dateTime: "2026-11-24T11:00:00+05:30",
    date: "24 November 2026, 11:00 AM",
    description:
      "A webinar with Prof. R. R. Elangovan, former ISRO scientist and TNECFWA vice president, organised with Crescent’s Department of Aerospace Engineering.",
    poster: voyagerPoster,
    preview: voyagerPreview,
  },
];

const visibleEvents = events.filter((event) => !event.hidden);

const Events = () => (
  <section id="events" className="site-section events-section" aria-labelledby="events-title">
    <div className="site-shell">
      <header className="section-heading">
        <h2 id="events-title" className="section-title">Events</h2>
      </header>

      <div className="event-list">
        {visibleEvents.map(({ label, title, dateLabel, dateTime, date, description, poster, preview, applicationUrl }) => (
          <article className="event-feature" key={title}>
            <div className="event-copy">
              <p className="eyebrow">{label}</p>
              <h3>{title}</h3>
              <p className="event-date">
                <FiCalendar aria-hidden="true" />
                <span>{dateLabel && `${dateLabel} `}<time dateTime={dateTime}>{date}</time></span>
              </p>
              <p>{description}</p>
              {applicationUrl && (
                <a className="text-link" href={applicationUrl}>
                  Email your CV to apply <FiArrowUpRight aria-hidden="true" />
                </a>
              )}
            </div>

            <a className="event-poster" href={poster} target="_blank" rel="noreferrer">
              <img src={preview} alt={`Open the full-size poster for ${title}`} width="560" height="793" loading="lazy" />
              <span className="poster-expand"><FiMaximize2 aria-hidden="true" /></span>
            </a>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Events;
