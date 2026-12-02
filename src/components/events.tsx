import { useEffect, useRef, useState } from "react";
import {
  FiArrowDown, FiArrowUpRight, FiCalendar, FiChevronDown, FiChevronLeft,
  FiChevronRight, FiMaximize2, FiPause, FiPlay,
} from "react-icons/fi";
import type { EventEntry, getEventSchedule } from "../utils/events";

const slideInterval = 1_000;

const EventDate = ({ event }: { event: EventEntry }) => (
  <p className="event-date">
    <FiCalendar aria-hidden="true" />
    <span>
      {event.dateLabel && `${event.dateLabel} `}
      <time dateTime={event.dateTime}>{event.date}</time>
    </span>
  </p>
);

const EventPoster = ({ event }: { event: EventEntry }) => (
  <a
    className="event-poster"
    href={event.poster}
    target="_blank"
    rel="noreferrer"
    aria-label={`View the full-size poster for ${event.title}, ${event.date} (opens in a new tab)`}
  >
    <img src={event.preview ?? event.poster} alt="" loading="lazy" decoding="async" />
    <span className="poster-expand"><FiMaximize2 aria-hidden="true" /></span>
  </a>
);

const EventAction = ({ action }: { action: NonNullable<EventEntry["action"]> }) => (
  <a className="text-link" href={action.href}>
    {action.label} <FiArrowUpRight aria-hidden="true" />
  </a>
);

const CurrentEventCarousel = ({ events }: { events: EventEntry[] }) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [autoplay, setAutoplay] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [inView, setInView] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const activeIndex = selectedIndex % events.length;
  const hasMultipleEvents = events.length > 1;
  const rotating = hasMultipleEvents && autoplay && !hovered && inView;

  useEffect(() => {
    const stage = stageRef.current;
    if (!hasMultipleEvents || !stage) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    setAutoplay(!motion.matches);
    const stopOnReducedMotion = (change: MediaQueryListEvent) => {
      if (change.matches) setAutoplay(false);
    };
    motion.addEventListener("change", stopOnReducedMotion);

    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.intersectionRatio >= 0.25);
    }, { threshold: 0.25 });
    observer.observe(stage);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", stopOnReducedMotion);
    };
  }, [hasMultipleEvents]);

  useEffect(() => {
    if (!rotating) return;
    const timer = window.setTimeout(() => {
      setSelectedIndex((activeIndex + 1) % events.length);
    }, slideInterval);
    return () => window.clearTimeout(timer);
  }, [activeIndex, events.length, rotating]);

  const select = (index: number) => {
    setAutoplay(false);
    setSelectedIndex((index + events.length) % events.length);
  };

  return (
    <div
      className="event-carousel"
      role={hasMultipleEvents ? "group" : undefined}
      aria-label={hasMultipleEvents ? "Current events" : undefined}
      aria-roledescription={hasMultipleEvents ? "carousel" : undefined}
      onPointerEnter={(pointer) => {
        if (pointer.pointerType === "mouse" || pointer.pointerType === "pen") setHovered(true);
      }}
      onPointerLeave={() => setHovered(false)}
      onFocusCapture={(focus) => {
        if (focus.target.matches(":focus-visible")) setAutoplay(false);
      }}
    >
      {hasMultipleEvents && (
        <div className="event-carousel-controls" role="group" aria-label="Event slideshow controls">
          <button
            className="icon-button"
            type="button"
            aria-label={autoplay ? "Pause event slideshow" : "Start event slideshow"}
            aria-controls="current-event-slide"
            onClick={() => setAutoplay((playing) => !playing)}
          >
            {autoplay ? <FiPause aria-hidden="true" /> : <FiPlay aria-hidden="true" />}
          </button>
          <button className="icon-button" type="button" aria-label="Previous event" aria-controls="current-event-slide" onClick={() => select(activeIndex - 1)}>
            <FiChevronLeft aria-hidden="true" />
          </button>
          <span aria-hidden="true">{activeIndex + 1} / {events.length}</span>
          <button className="icon-button" type="button" aria-label="Next event" aria-controls="current-event-slide" onClick={() => select(activeIndex + 1)}>
            <FiChevronRight aria-hidden="true" />
          </button>
        </div>
      )}

      {hasMultipleEvents && (
        <ul className="event-carousel-index" aria-label="Choose an event">
          {events.map((item, index) => (
            <li key={item.id}>
              <button
                type="button"
                aria-current={index === activeIndex ? "true" : undefined}
                aria-controls="current-event-slide"
                onClick={() => select(index)}
              >
                {item.title}
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className="event-carousel-stage" id="current-event-slide" ref={stageRef} aria-live={rotating ? "off" : "polite"}>
        {events.map((event, index) => (
          <article className="event-feature" key={event.id} data-active={index === activeIndex} aria-hidden={index !== activeIndex}>
            <div className="event-copy">
              <p className="eyebrow">{event.label}</p>
              <h4>{event.title}</h4>
              <EventDate event={event} />
              <p>{event.description}</p>
              {event.action && <EventAction action={event.action} />}
            </div>
            <EventPoster event={event} />
          </article>
        ))}
      </div>
    </div>
  );
};

const EventArchiveGrid = ({ events }: { events: EventEntry[] }) => (
  <ul className="event-archive-grid">
    {events.map((event) => (
      <li key={event.id} className="event-archive-item">
        <article className="event-archive-card">
          <EventPoster event={event} />
          <div className="event-archive-copy">
            <p className="eyebrow">{event.label}</p>
            <h4>{event.title}</h4>
            <EventDate event={event} />
            <p className="event-archive-description">{event.description}</p>
            {event.action && <EventAction action={event.action} />}
          </div>
        </article>
      </li>
    ))}
  </ul>
);

const Events = ({ current, archive }: ReturnType<typeof getEventSchedule>) => (
  <section id="events" className="site-section events-section" aria-labelledby="events-title">
    <div className="site-shell">
      <header className="section-heading section-heading-split">
        <h2 id="events-title" className="section-title">Events</h2>
        <a className="text-link" href="#event-archive">
          Browse the archive <FiArrowDown aria-hidden="true" />
        </a>
      </header>

      <section id="current-events" aria-labelledby="current-events-title">
        <h3 className="event-section-heading" id="current-events-title">Current events</h3>
        {current.length ? <CurrentEventCarousel events={current} /> : <p>There are no active events right now.</p>}
      </section>

      <section id="event-archive" className="event-archive" aria-labelledby="event-archive-title">
        <h3 className="event-section-heading" id="event-archive-title">Event archive</h3>
        <EventArchiveGrid events={archive.slice(0, 3)} />
        {archive.length > 3 && (
          <details className="event-archive-more">
            <summary>Earlier events ({archive.length - 3}) <FiChevronDown aria-hidden="true" /></summary>
            <EventArchiveGrid events={archive.slice(3)} />
          </details>
        )}
      </section>
    </div>
  </section>
);

export default Events;
