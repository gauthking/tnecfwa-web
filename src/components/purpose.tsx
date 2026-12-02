import { FiArrowUpRight, FiBookOpen, FiShield, FiUsers } from "react-icons/fi";

const priorities = [
  {
    icon: FiShield,
    title: "Faculty welfare",
    description: "Advocate for academic freedom and better economic conditions for faculty.",
  },
  {
    icon: FiBookOpen,
    title: "Education and research",
    description: "Share teaching practices and strengthen engineering education and research.",
  },
  {
    icon: FiUsers,
    title: "Faculty participation",
    description: "Encourage faculty involvement in college governance and chapter programmes.",
  },
];

const Purpose = () => (
  <section id="about" className="site-section about-section" aria-labelledby="about-title">
    <div className="site-shell">
      <div className="about-intro">
        <div>
          <p className="eyebrow">About the association</p>
          <h2 id="about-title" className="section-title">Our purpose</h2>
        </div>
        <div className="about-description">
          <p>
            We connect faculty from engineering colleges across Tamil Nadu so they can work
            together on issues that affect their profession and the quality of engineering education.
          </p>
          <a className="text-link" href="https://tnecfwa-constitution.tiiny.site/" target="_blank" rel="noreferrer">
            Read the constitution <FiArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </div>

      <ul className="priority-grid">
        {priorities.map(({ icon: Icon, title, description }) => (
          <li key={title}>
            <Icon aria-hidden="true" />
            <h3>{title}</h3>
            <p>{description}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Purpose;
