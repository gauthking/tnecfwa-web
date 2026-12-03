import { useState } from "react";
import { FiArrowRight } from "react-icons/fi";
import vijayaraja from "../assets/site/vijayaraja-k.webp";
import elangovan from "../assets/site/r-r-elangovan.webp";
import jayababu from "../assets/site/a-jayababu.webp";
import asadAhmed from "../assets/site/asad-ahmed-r.webp";
import praveenJoe from "../assets/site/praveen-joe-r.webp";
import karunakaran from "../assets/site/c-s-karunakaran.webp";
import SiteDialog from "./site-dialog";

const offices = {
  president: { image: vijayaraja, name: "Dr Vijayaraja K", role: "President" },
  vicePresident: {
    image: elangovan,
    name: "Prof R R Elangovan",
    role: "Vice President",
  },
  secretary: { image: jayababu, name: "Dr A Jayababu", role: "Secretary" },
  treasurer: { image: asadAhmed, name: "Dr Asad Ahmed R", role: "Treasurer" },
  secretaryCB: {
    image: praveenJoe,
    name: "Dr Praveen Joe I R",
    role: "Secretary (CB)",
  },
  jointSecretary: {
    image: karunakaran,
    name: "Prof C S Karunakaran",
    role: "Jt Secretary",
  },
};

const officeBearers = Object.values(offices);

const committeeMembers = [
  offices.president,
  offices.vicePresident,
  offices.secretary,
  offices.secretaryCB,
  offices.jointSecretary,
  { name: offices.treasurer.name, role: "Founder & Treasurer" },
  { name: "Dr Prem Kumar", role: "Former Secretary & EC Member" },
  { name: "Dr S Nadaraja Pillai", role: "Former Secretary & EC Member" },
  { name: "Prof R K Muthuraman", role: "EC Member" },
  { name: "Prof Ramakrishna", role: "EC Member" },
  { name: "Dr. V. Vandana Devi", role: "EC Member" },
  { name: "Dr K Satish Kumar", role: "EC Member" },
  { name: "Dr V K Shanmuganathan", role: "EC Member" },
  { name: "Dr Ravichandran", role: "EC Member" },
  { name: "Prof John Alexander", role: "EC Member" },
  { name: "Dr. Inba Rexy", role: "EC Member" },
  { name: "Dr. F. Fareeza", role: "EC Member" },
  { name: "Dr. Kalyani", role: "EC Member" },
];

const OfficeBearers = () => {
  const [committeeOpen, setCommitteeOpen] = useState(false);

  return (
    <section
      id="leadership"
      className="site-section leadership-section"
      aria-labelledby="leadership-title"
    >
      <div className="site-shell">
        <header className="section-heading section-heading-split">
          <h2 id="leadership-title" className="section-title">
            Office bearers
          </h2>
          <button
            className="text-link"
            type="button"
            aria-haspopup="dialog"
            onClick={() => setCommitteeOpen(true)}
          >
            View Executive Committee <FiArrowRight aria-hidden="true" />
          </button>
        </header>

        <ul className="leadership-grid">
          {officeBearers.map(({ image, name, role }) => (
            <li key={name}>
              <img src={image} alt="" loading="lazy" decoding="async" />
              <h3>{name}</h3>
              <p>{role}</p>
            </li>
          ))}
        </ul>
      </div>

      <SiteDialog
        id="committee-title"
        title="Executive Committee"
        open={committeeOpen}
        onClose={() => setCommitteeOpen(false)}
      >
        <ol className="committee-list">
          {committeeMembers.map(({ name, role }) => (
            <li key={name}>
              <div>
                <strong>{name}</strong>
                <span>{role}</span>
              </div>
            </li>
          ))}
        </ol>
      </SiteDialog>
    </section>
  );
};

export default OfficeBearers;
