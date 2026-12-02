import { useState } from "react";
import { FiArrowRight } from "react-icons/fi";
import president from "../assets/site/president.webp";
import vpresident from "../assets/site/vp.webp";
import sec from "../assets/site/secretary.webp";
import tr from "../assets/site/treasurer.webp";
import jtsec from "../assets/site/jtsec.webp";
import SiteDialog from "./site-dialog";

const officeBearers = [
  {
    image: president,
    name: "Dr Vijayaraja K",
    role: "President",
  },
  {
    image: vpresident,
    name: "Prof R R Elangovan",
    role: "Vice President",
  },
  {
    image: sec,
    name: "Dr Nadaraja Pillai",
    role: "Secretary",
  },
  {
    image: tr,
    name: "Dr Asad Ahmed R",
    role: "Treasurer",
  },
  {
    image: jtsec,
    name: "Prof C S Karunakaran",
    role: "Joint Secretary",
  },
];

const ecMembers = [
  "Dr Vijayaraja K, President",
  "Prof R R Elangovan, Vice President",
  "Dr Nadaraja Pillai, Secretary",
  "Prof C S Karunakaran, Jt Secretary",
  "Dr Asad Ahmed R, Founder & Treasurer",
  "Dr Prem Kumar, Former Secretary & EC Member",
  "Dr K Satish Kumar, EC Member",
  "Prof Ramakrishna, EC Member",
  "Dr Shanmuganathan, EC Member",
  "Prof A Jayababu, EC Member",
  "Dr Praveen Joe I R, EC Member",
  "Prof R K Muthuraman, EC Member",
  "Dr Ravichandran, EC Member",
  "Dr Sankaran Arumugam, EC Member",
  "Prof John Alexander, EC Member",
  "Dr F Fareeza, EC Member",
];

const OfficeBearers = () => {
  const [open, setOpen] = useState(false);

  return (
    <section id="leadership" className="site-section leadership-section" aria-labelledby="leadership-title">
      <div className="site-shell">
        <header className="section-heading section-heading-split">
          <h2 id="leadership-title" className="section-title">Office bearers</h2>
          <button className="text-link" type="button" onClick={() => setOpen(true)} aria-haspopup="dialog">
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

      <SiteDialog id="committee-title" title="Executive Committee" open={open} onClose={() => setOpen(false)}>
        <ul className="committee-list">
          {ecMembers.map((member) => {
            const [name, role] = member.split(", ");
            return <li key={name}><strong>{name}</strong><span>{role}</span></li>;
          })}
        </ul>
      </SiteDialog>
    </section>
  );
};

export default OfficeBearers;
