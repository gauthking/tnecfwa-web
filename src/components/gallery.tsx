import { useState } from "react";
import { FiArrowLeft, FiArrowRight, FiChevronDown, FiMaximize2 } from "react-icons/fi";
import awards from "../assets/site/IMG_2254.webp";
import certificate from "../assets/site/gallerynew3.webp";
import auditorium from "../assets/site/IMG_2282.webp";
import presentation from "../assets/site/faculty-event.webp";
import auditoriumStage from "../assets/site/IMG_2167.webp";
import tribute from "../assets/site/IMG_2207.webp";
import panelDiscussion from "../assets/site/IMG_2283.webp";
import gallery1 from "../assets/site/gallerynew1.webp";
import gallery2 from "../assets/site/gallerynew2.webp";
import gallery4 from "../assets/site/gallerynew4.webp";
import gallery5 from "../assets/site/gallerynew5.webp";
import gallery6 from "../assets/site/gallerynew6.webp";
import gallery7 from "../assets/site/gallerynew7.webp";
import gallery8 from "../assets/site/gallerynew8.webp";
import photo1 from "../assets/site/image1.webp";
import photo2 from "../assets/site/image2.webp";
import photo3 from "../assets/site/image3.webp";
import photo4 from "../assets/site/image4.webp";
import photo5 from "../assets/site/image5.webp";
import photo6 from "../assets/site/image6.webp";
import photo7 from "../assets/site/image7.webp";
import photo8 from "../assets/site/image8.webp";
import photo9 from "../assets/site/image9.webp";
import event1 from "../assets/site/upcomingevent1.webp";
import event2 from "../assets/site/upcomingevent2.webp";
import event3 from "../assets/site/upcomingevent3.webp";
import event4 from "../assets/site/upcomingevent4.webp";
import event5 from "../assets/site/upcomingevents5.webp";
import SiteDialog from "./site-dialog";

const images = [
  { src: awards, caption: "Award presentation at A.M.M. Arunachalam Auditorium" },
  { src: certificate, caption: "Certificate presentation at a faculty gathering" },
  { src: auditorium, caption: "Attendees at A.M.M. Arunachalam Auditorium" },
  { src: presentation, caption: "Students demonstrating an engineering project" },
  { src: auditoriumStage, caption: "Project presentation on stage at A.M.M. Arunachalam Auditorium" },
  { src: tribute, caption: "Attendees lighting a lamp beside a commemorative portrait" },
  { src: panelDiscussion, caption: "Speakers seated on stage at A.M.M. Arunachalam Auditorium" },
  { src: gallery1, caption: "Faculty gathered for a certificate presentation" },
  { src: gallery2, caption: "An award recipient with faculty members" },
  { src: gallery4, caption: "Faculty group portrait outside an institute building" },
  { src: gallery5, caption: "A speaker addressing attendees in a classroom" },
  { src: gallery6, caption: "Faculty members presenting a certificate" },
  { src: gallery7, caption: "Certificate handover at the front of a classroom" },
  { src: gallery8, caption: "Faculty members meeting around a table" },
  { src: photo1, caption: "Portrait from the association’s gallery" },
  { src: photo2, caption: "Invitation to a TNECFWA general body meeting" },
  { src: photo3, caption: "Event programme on higher education and research" },
  { src: photo4, caption: "Group photograph after a programme at Periyar Maniammai Institute" },
  { src: photo5, caption: "Speakers with attendees at an institute programme" },
  { src: photo6, caption: "Audience attending a talk in a lecture hall" },
  { src: photo7, caption: "A speaker beside the Periyar Maniammai Institute lectern" },
  { src: photo8, caption: "Engineering education talk in a lecture hall" },
  { src: photo9, caption: "Poster for the Future Lunar Missions webinar" },
  { src: event1, caption: "Poster for the Digital Technology in Aviation webinar" },
  { src: event2, caption: "Poster for a talk on manufacturing precision medical products" },
  { src: event3, caption: "Faculty awards and conference poster" },
  { src: event4, caption: "Poster for the High Volume Precision Medicine Product webinar" },
  { src: event5, caption: "Poster for the Expanding Humanity’s Footprint in Space webinar" },
];

const Gallery = () => {
  const [expanded, setExpanded] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activeImage = activeIndex === null ? undefined : images[activeIndex];

  const step = (direction: number) => {
    setActiveIndex((index) =>
      index === null ? index : (index + direction + images.length) % images.length
    );
  };

  const renderImage = (image: (typeof images)[number], index: number) => (
    <li key={image.src}>
      <button className="gallery-image" type="button" aria-haspopup="dialog" onClick={() => setActiveIndex(index)}>
        <span className="gallery-thumbnail">
          <img src={image.src} alt="" loading="lazy" decoding="async" />
          <span className="gallery-expand"><FiMaximize2 aria-hidden="true" /></span>
        </span>
        <span className="gallery-caption">{image.caption}</span>
      </button>
    </li>
  );

  return (
    <section id="gallery" className="site-section gallery-section" aria-labelledby="gallery-title">
      <div className="site-shell">
        <header className="section-heading section-heading-split">
          <h2 id="gallery-title" className="section-title">Gallery</h2>
          <button
            className="text-link gallery-toggle"
            type="button"
            aria-expanded={expanded}
            aria-controls="gallery-archive"
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? "Show fewer images" : `View all ${images.length} images`}
            <FiChevronDown aria-hidden="true" />
          </button>
        </header>

        <ul className="gallery-featured">{images.slice(0, 3).map(renderImage)}</ul>
        <ul className="gallery-archive" id="gallery-archive" hidden={!expanded}>
          {expanded && images.slice(3).map((image, index) => renderImage(image, index + 3))}
        </ul>
      </div>

      <SiteDialog
        id="gallery-dialog-title"
        title="Gallery"
        open={activeIndex !== null}
        onClose={() => setActiveIndex(null)}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            step(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}
        wide
      >
        {activeImage && activeIndex !== null && (
          <figure className="lightbox">
            <img src={activeImage.src} alt={activeImage.caption} />
            <figcaption className="lightbox-controls">
              <div aria-live="polite">
                <p>{activeImage.caption}</p>
                <small>{activeIndex + 1} of {images.length}</small>
              </div>
              <div className="lightbox-buttons">
                <button className="icon-button" type="button" onClick={() => step(-1)} aria-label="Previous image">
                  <FiArrowLeft aria-hidden="true" />
                </button>
                <button className="icon-button" type="button" onClick={() => step(1)} aria-label="Next image">
                  <FiArrowRight aria-hidden="true" />
                </button>
              </div>
            </figcaption>
          </figure>
        )}
      </SiteDialog>
    </section>
  );
};

export default Gallery;
