import Activities from "./components/activities";
import Events from "./components/events";
import Gallery from "./components/gallery";
import Hero from "./components/hero";
import OfficeBearers from "./components/officebearers";
import Purpose from "./components/purpose";
import { getEventSchedule } from "./utils/events";

const MainPage = () => {
  const { current, archive } = getEventSchedule();

  return (
    <main id="main-content" tabIndex={-1}>
      <Hero currentEventTitle={current[0]?.shortTitle} />
      <Purpose />
      <Events current={current} archive={archive} />
      <Gallery />
      <OfficeBearers />
      <Activities />
    </main>
  );
};

export default MainPage;
