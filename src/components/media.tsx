import { FiArrowUpRight } from "react-icons/fi";

const mediaLinks = [
  {
    href: "https://www.newindianexpress.com/states/tamil-nadu/2023/nov/18/anna-university-hikes-exam-fee-for-engineeringstudents-by50-to-affect-rural-and-migrant-students-2633988.html",
    source: "The New Indian Express",
    title: "Anna University hikes exam fee for engineering students by 50%",
  },
  {
    href: "https://www.newindianexpress.com/cities/chennai/2021/aug/17/expand-industrial-sector-to-ensuresurvival-of-engineers-expert-2345684.html",
    source: "The New Indian Express",
    title: "Expand industrial sector to ensure survival of engineers",
  },
  {
    href: "https://www.vikatan.com/government-and-politics/education/the-controversy-regarding-anna-university-exam-results-getting-withheld?utm_source=mobile&utm_medium=whatsapp",
    source: "Vikatan",
    title: "அண்ணா பல்கலைக்கழகத் தேர்வு முடிவுகள் நிறுத்தி வைப்பு",
    lang: "ta",
  },
];

const Media = () => (
  <div className="press">
    <h3>In the press</h3>
    <ul className="press-list">
      {mediaLinks.map(({ href, source, title, lang }) => (
        <li key={href}>
          <a href={href}>
            <span>
              <span className="press-source">{source}</span>
              <span className="press-title" lang={lang}>{title}</span>
            </span>
            <FiArrowUpRight aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  </div>
);

export default Media;
