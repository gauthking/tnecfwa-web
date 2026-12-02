import { useEffect } from "react";
import { Outlet } from "react-router-dom";
import FooterSection from "./components/footerSection";
import MainNavbar from "./components/main-nav";

function App() {
  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1));
    target?.scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <>
      <MainNavbar />
      <Outlet />
      <FooterSection />
    </>
  );
}

export default App;
