import { useEffect, useState, type CSSProperties } from "react";
import {
  FiArrowDown,
  FiArrowUpRight,
  FiCalendar,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";
import projectPhoto from "../assets/site/faculty-event.webp";
import smallProjectPhoto from "../assets/site/faculty-event-small.webp";
import rideAwardsPhoto from "../assets/site/IMG_2254.webp";
import recognitionPhoto from "../assets/site/gallerynew3.webp";
import teachingPhoto from "../assets/site/image8.webp";
import { associationName, membershipUrl } from "../utils/constant";

const slides = [
  {
    src: rideAwardsPhoto,
    caption: "RIDE Grand Finale prize presentation",
    alt: "A plaque is presented on stage at the RIDE Grand Finale at IIT Madras.",
    position: "50% 75%",
    transformOrigin: "center bottom",
  },
  {
    src: recognitionPhoto,
    caption: "Recognising faculty contributions",
    alt: "Faculty members gather to present a certificate.",
    position: "54% 48%",
  },
  {
    src: teachingPhoto,
    caption: "Engineering education talks",
    alt: "Attendees listen to a speaker at the front of a lecture hall.",
    position: "50% 60%",
  },
  {
    src: projectPhoto,
    srcSet: `${smallProjectPhoto} 800w, ${projectPhoto} 1600w`,
    caption: "Student project presentations",
    alt: "Students demonstrate an engineering project to an auditorium audience.",
    position: "57% 48%",
  },
];

const slideInterval = 2_000;
const slideshowStyle = {
  "--hero-slide-duration": `${slideInterval}ms`,
} as CSSProperties;

const HeroSlideshow = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (hovered) return;

    const timer = window.setTimeout(() => {
      setActiveIndex((activeIndex + 1) % slides.length);
    }, slideInterval);
    return () => window.clearTimeout(timer);
  }, [activeIndex, hovered]);

  const step = (direction: number) => {
    setActiveIndex(
      (index) => (index + direction + slides.length) % slides.length,
    );
  };

  return (
    <div
      className="hero-photo"
      style={slideshowStyle}
      data-hovered={hovered}
      role="group"
      aria-roledescription="slideshow"
      aria-label="TNECFWA gallery highlights"
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setHovered(true);
      }}
      onPointerLeave={() => setHovered(false)}
      onKeyDown={(event) => {
        if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey)
          return;
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          step(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}
    >
      {slides.map(({ src, srcSet, alt, position, transformOrigin }, index) => (
        <img
          key={src}
          src={src}
          srcSet={srcSet}
          sizes={srcSet ? "(min-width: 760px) 51vw, 100vw" : undefined}
          className="hero-slide-image"
          style={{ objectPosition: position, transformOrigin }}
          data-active={index === activeIndex}
          aria-hidden={index !== activeIndex}
          loading={index === activeIndex ? "eager" : "lazy"}
          alt={alt}
        />
      ))}

      <div className="hero-slide-bar">
        <p
          className="hero-slide-caption"
          aria-live={hovered ? "polite" : "off"}
          aria-atomic="true"
        >
          <span className="visually-hidden">
            Image {activeIndex + 1} of {slides.length}.{" "}
          </span>
          {slides[activeIndex].caption}
        </p>
        <div
          className="hero-slide-controls"
          role="group"
          aria-label="Slideshow controls"
        >
          <button
            className="hero-slide-button"
            type="button"
            aria-label="Previous image"
            onClick={() => step(-1)}
          >
            <FiChevronLeft aria-hidden="true" />
          </button>
          <span className="hero-slide-position" aria-hidden="true">
            {activeIndex + 1} / {slides.length}
          </span>
          <button
            className="hero-slide-button"
            type="button"
            aria-label="Next image"
            onClick={() => step(1)}
          >
            <FiChevronRight aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
};

const Hero = ({ currentEventTitle }: { currentEventTitle?: string }) => (
  <section className="hero" aria-labelledby="hero-title">
    <div className="hero-copy">
      <p className="eyebrow hero-eyebrow">
        Engineering education in Tamil Nadu
      </p>
      <h1 id="hero-title">
        A collective voice for Engineering Faculty<span>.</span>
      </h1>
      <p className="hero-description">
        The {associationName} brings educators together to advance faculty
        welfare, academic freedom, and engineering education.
      </p>
      <div className="hero-actions">
        <a className="button button-gold" href={membershipUrl}>
          Join the association <FiArrowUpRight aria-hidden="true" />
        </a>
        <a className="text-link hero-link" href="#about">
          About us <FiArrowDown aria-hidden="true" />
        </a>
      </div>
      {currentEventTitle && (
        <a className="text-link hero-event-link" href="#current-events">
          <FiCalendar aria-hidden="true" /> View {currentEventTitle}{" "}
          <FiArrowDown aria-hidden="true" />
        </a>
      )}
    </div>

    <HeroSlideshow />
  </section>
);

export default Hero;
