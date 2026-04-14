import Marquee from "react-fast-marquee";

const mediaLinks = [
  {
    href: "https://www.newindianexpress.com/states/tamil-nadu/2023/nov/18/anna-university-hikes-exam-fee-for-engineeringstudents-by50-to-affect-rural-and-migrant-students-2633988.html",
    title:
      "Anna University hikes exam fee for engineering students by 50%,....",
  },
  {
    href: "https://www.newindianexpress.com/cities/chennai/2021/aug/17/expand-industrial-sector-to-ensuresurvival-of-engineers-expert-2345684.html",
    title: "Expand industrial sector to ensure survival of engineers...",
  },
  {
    href: "https://www.vikatan.com/government-and-politics/education/the-controversy-regarding-anna-university-exam-results-getting-withheld?utm_source=mobile&utm_medium=whatsapp",
    title: '"கேமராவைப் பார்த்துக் கொண்டேயிருக்கவேண்டும்!" - அண்ணா...',
  },
];

const Media = () => {
  return (
    <section className="bg-[#b1bdb4] py-5">
      <div className="">
        <div className="surface-panel overflow-hidden px-0 py-3">
          <Marquee pauseOnHover={true} className="text-sm">
            {mediaLinks.map((item) => (
              <a href={item.href} key={item.href}>
                <div className="mx-4 rounded-full bg-[#4d7c71] px-5 py-3 text-xs text-white shadow-md shadow-[#014824]/15 md:text-lg">
                  <span className="font-kulimparkregular">{item.title}</span>
                </div>
              </a>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
};

export default Media;
