import React from "react";
import { CreateUserDataContext } from "../hooks/UseUserDataWrapper";
import CustomButton from "./common/custom-btn";
import CompleteDrawer from "./common/drawer";
import { Icons } from "./icons";
import PageContainer from "./page-container";
import { NavbarInfo } from "../utils/constant";
import logo from "../assets/logo.png";

/**
 * MobileNavbar component represents the mobile version of the navigation bar.
 *
 * @returns {React.Element} Returns a JSX element representing the mobile navigation bar.
 */
const MobileNavbar = () => {
  // Access user data context using useContext.
  const { setOpen, open } = React.useContext(CreateUserDataContext);

  /**
   * Toggles the mobile navigation drawer open or closed.
   *
   * @param {boolean} newState - The new state of the mobile navigation drawer.
   */
  const toggleMobileDrawer = (newState: boolean) => {
    setOpen(newState);
  };

  return (
    <div className="relative border-b border-[#014824]/10 bg-[#AEE5D8] shadow-md shadow-[#014824]/10 md:hidden">
      <div className="flex min-w-full items-center justify-between px-4 py-4">
        <a href="/" className="flex items-center gap-3">
          <img src={logo} className="h-10 w-10 object-contain" alt="TNECFWA logo" />
          <h1 className="flex text-2xl font-koulen font-[700] tracking-[0.08em] text-[#014824]">
            TNECFWA
          </h1>
        </a>
      </div>
      {/* Render CompleteDrawer for mobile navigation */}
      <CompleteDrawer
        isOpen={open}
        onClose={() => toggleMobileDrawer(false)}
        position=""
      >
        <PageContainer className="grid min-h-screen h-full place-items-center px-5 py-10">
          <nav className="surface-panel flex w-full max-w-sm flex-col gap-4 p-5">
            {/* Map over NavbarInfo to render navigation links */}
            {NavbarInfo.map((item) => {
              return (
                <a
                  className="flex items-center gap-3 rounded-full border border-[#014824]/10 bg-white/70 px-4 py-3 font-kufam text-base capitalize text-[#014824] shadow-sm"
                  href={item.href}
                  key={item.title}
                  onClick={() => toggleMobileDrawer(false)}
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#014824]/8">
                    <img src={item.src} alt="" className="h-4 w-4 object-contain" />
                  </span>
                  <span className="font-kufam text-base">{item.title}</span>
                </a>
              );
            })}
          </nav>
        </PageContainer>
      </CompleteDrawer>
      {/* Render custom button with hamburger icon */}
      <CustomButton
        className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-[#014824]/10 bg-white/60 text-xl text-[#014824] shadow-sm"
        onClick={() => toggleMobileDrawer(!open)}
      >
        <Icons.Hamburger />
      </CustomButton>
    </div>
  );
};

export default MobileNavbar;
