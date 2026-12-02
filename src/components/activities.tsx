import { useEffect, useRef, useState } from "react";
import { FiArrowUpRight, FiChevronLeft, FiChevronRight, FiPause, FiPlay } from "react-icons/fi";
import preview1 from "../assets/site/activity-video-1.webp";
import preview4 from "../assets/site/activity-video-4.webp";
import preview6 from "../assets/site/activity-video-6.webp";
import Media from "./media";

const youtubeId = "tEwqA7utVAA";
const pandemicTitle = "Plight of Faculty during Pandemic";
const videos = [
  {
    number: 1,
    title: pandemicTitle,
    preview: preview1,
    platform: "YouTube",
    url: `https://www.youtube.com/watch?v=${youtubeId}`,
    embed: `https://www.youtube.com/embed/${youtubeId}?autoplay=1`,
  },
  ...[
    {
      number: 4,
      title: pandemicTitle,
      preview: preview4,
      path: "TNECFWA/videos/1865592436948177",
    },
    {
      number: 6,
      title: "TNECFWA and Aditya Birla Group webinar",
      preview: preview6,
      path: "asad.r.39/videos/2948257902091013",
    },
  ].map(({ number, title, preview, path }) => {
    const url = `https://www.facebook.com/${path}/`;
    return {
      number,
      title,
      preview,
      platform: "Facebook",
      url,
      embed: `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url)}&show_text=false&width=560&autoplay=true`,
    };
  }),
];

const previewInterval = 6_000;

const Activities = () => {
  const [selected, setSelected] = useState(0);
  const [playerOpen, setPlayerOpen] = useState(false);
  const [autoAdvance, setAutoAdvance] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [inView, setInView] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<HTMLIFrameElement>(null);
  const video = videos[selected];

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    setAutoAdvance(!motion.matches);

    const stopOnReducedMotion = (event: MediaQueryListEvent) => {
      if (event.matches) setAutoAdvance(false);
    };
    motion.addEventListener("change", stopOnReducedMotion);
    return () => motion.removeEventListener("change", stopOnReducedMotion);
  }, []);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.intersectionRatio >= 0.5);
    }, { threshold: 0.5 });
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!autoAdvance || hovered || !inView || playerOpen) return;

    const timer = window.setTimeout(() => setSelected((selected + 1) % videos.length), previewInterval);
    return () => window.clearTimeout(timer);
  }, [autoAdvance, hovered, inView, playerOpen, selected]);

  useEffect(() => {
    if (playerOpen) playerRef.current?.focus();
  }, [playerOpen]);

  const step = (direction: number) => {
    setPlayerOpen(false);
    setSelected((index) => (index + direction + videos.length) % videos.length);
  };

  return (
    <section id="activities" className="site-section activities-section" aria-labelledby="activities-title">
      <div className="site-shell">
        <header className="section-heading">
          <h2 id="activities-title" className="section-title">Activities &amp; media</h2>
        </header>
        <div className="activities-grid">
          <div
            className="recordings"
            role="group"
            aria-roledescription="carousel"
            aria-labelledby="association-videos-title"
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") setHovered(true);
            }}
            onPointerLeave={() => setHovered(false)}
            onFocusCapture={(event) => {
              if (event.target.matches(":focus-visible")) setAutoAdvance(false);
            }}
          >
            <h3 id="association-videos-title">Association videos</h3>
            <div className="video-frame" id="association-video-slide" ref={frameRef}>
              {playerOpen ? (
                <iframe
                  ref={playerRef}
                  src={video.embed}
                  title={`Video ${video.number} — ${video.title} on ${video.platform}`}
                  allow="autoplay; encrypted-media; picture-in-picture; web-share"
                  allowFullScreen
                />
              ) : (
                <button
                  className="video-play"
                  type="button"
                  aria-label={`Play video ${video.number}: ${video.title}`}
                  onClick={() => setPlayerOpen(true)}
                >
                  <img className="video-preview" src={video.preview} alt="" loading="lazy" decoding="async" />
                  <span className="video-play-icon"><FiPlay aria-hidden="true" /></span>
                  <span className="video-caption">
                    <span className="video-caption-source">Video {video.number} · {video.platform}</span>
                    {video.title}
                  </span>
                </button>
              )}
            </div>
            <div className="video-controls">
              <div className="video-carousel-nav" role="group" aria-label="Video carousel controls">
                <button
                  className="icon-button"
                  type="button"
                  aria-label={autoAdvance ? "Pause preview rotation" : "Start preview rotation"}
                  aria-controls="association-video-slide"
                  disabled={playerOpen}
                  onClick={() => setAutoAdvance((enabled) => !enabled)}
                >
                  {autoAdvance ? <FiPause aria-hidden="true" /> : <FiPlay aria-hidden="true" />}
                </button>
                <button className="icon-button" type="button" aria-label="Previous video" aria-controls="association-video-slide" onClick={() => step(-1)}>
                  <FiChevronLeft aria-hidden="true" />
                </button>
                <span className="video-carousel-position" aria-live={autoAdvance && !hovered ? "off" : "polite"} aria-atomic="true">
                  <span aria-hidden="true">{selected + 1} / {videos.length}</span>
                  <span className="visually-hidden">Video {video.number}, {selected + 1} of {videos.length}. {video.title}</span>
                </span>
                <button className="icon-button" type="button" aria-label="Next video" aria-controls="association-video-slide" onClick={() => step(1)}>
                  <FiChevronRight aria-hidden="true" />
                </button>
              </div>
              <a className="text-link" href={video.url}>
                Open on {video.platform} <FiArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </div>
          <Media />
        </div>
      </div>
    </section>
  );
};

export default Activities;
