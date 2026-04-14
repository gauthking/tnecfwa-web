import logo from "../assets/logo.png";

const Hero = () => {
  return (
    <section className="section-shell section-stack">
      <div className="surface-panel px-6 py-14 md:px-12 md:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-10 text-center md:gap-12">
          <div className="flex h-28 w-28 items-center justify-center rounded-full bg-white/70 shadow-md shadow-[#014824]/10 md:h-36 md:w-36">
            <img src={logo} className="w-20 md:w-24" alt="TNECFWA logo" />
          </div>
          <h1 className="font-kumbhsansbold text-3xl leading-tight text-[#0C4428] md:text-5xl lg:text-7xl">
            Tamil Nadu Engineering College Faculty Welfare Association
          </h1>
          <a
            href="https://forms.gle/bsd9nu1eefhNWMHY7"
            className="brand-button"
          >
            Membership Form
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
