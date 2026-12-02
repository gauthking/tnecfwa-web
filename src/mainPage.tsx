import Activities from "./components/activities";
import Events from "./components/events";
import Gallery from "./components/gallery";
import Hero from "./components/hero";
import OfficeBearers from "./components/officebearers";
import Purpose from "./components/purpose";

const MainPage = () => (
  <main id="main-content" tabIndex={-1}>
    <Hero />
    <Purpose />
    <Events />
    <Gallery />
    <OfficeBearers />
    <Activities />
  </main>
);

export default MainPage;
