import illustration1 from "../assets/illustration-1.svg";

const Purpose = () => {
  return (
    <section className="bg-[#5FBF8F]">
      <div className="section-shell section-stack">
        <header className="section-title-row section-title-left">
          <div className="section-title">purpose</div>
        </header>

        <div className="grid items-center gap-10 md:gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <div className="surface-card order-2 p-6 md:p-8 lg:order-1">
            <p className="font-kulimparkregular text-lg leading-8 text-[#0C4428] md:text-2xl md:leading-[2.6rem]">
              The TNECFWA aims to foster collaboration among engineering college
              teachers in Tamil Nadu, promoting higher education and research in
              engineering. Activities include advocating for academic freedom,
              improving faculty economic status, encouraging governance
              participation, disseminating information on education principles,
              and developing chapter programs to advance the profession.
            </p>
          </div>

          <div className="order-1 flex flex-col items-center gap-6 lg:order-2">
            <div className="surface-panel flex w-full justify-center px-4 py-6 md:px-8">
              <img
                src={illustration1}
                className="w-full max-w-[130rem]"
                alt="Purpose illustration"
              />
            </div>
            <a
              href="https://tnecfwa-constitution.tiiny.site/"
              target="_blank"
              rel="noreferrer"
              className="brand-button"
            >
              View Constitution
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Purpose;
