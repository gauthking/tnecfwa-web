// import poster from "../assets/upcomingevent.png";
import poster2 from "../assets/iitm.jpg";

const UpcomingEvents = () => {
  return (
    <section className="border-t border-[#014824]/10">
      <div className="section-shell section-stack">
        <header className="section-title-row section-title-center">
          <h1 className="section-title">Upcoming Events</h1>
        </header>

        <div className="surface-panel mx-auto flex max-w-4xl flex-col items-center gap-8 px-6 py-8 text-center md:px-10 md:py-10">
          <img
            src={poster2}
            className="w-full max-w-[300px] rounded-[1.75rem] border-4 border-[#92AF92] shadow-lg shadow-[#014824]/10 md:max-w-[450px]"
            alt="Upcoming event poster"
          />
          <a href="https://beige-lidia-31.tiiny.site/" className="brand-button">
            View RIDE Rules
          </a>
        </div>
      </div>
    </section>
  );
};

export default UpcomingEvents;
