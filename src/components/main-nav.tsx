import { NavbarInfo } from "../utils/constant";
import logo from "../assets/logo.png";
/**
 * MainNavbar component renders the main navigation bar.
 *
 * @returns {JSX.Element} - Returns the JSX element representing the main navigation bar.
 */
const MainNavbar = () => {
  return (
    <header className="hidden w-full border-b border-[#014824]/10 bg-[#AEE5D8] shadow-md shadow-[#014824]/10 md:block">
      <div className="mx-auto flex w-full max-w-[123rem] items-center justify-between gap-8 px-8 py-4 lg:px-12">
        <a href="/" className="flex shrink-0 items-center gap-3">
          <img
            src={logo}
            className="h-12 w-12 object-contain"
            alt="TNECFWA logo"
          />
          <h1 className="font-koulen text-[2rem] font-[700] leading-none tracking-[0.08em] text-[#014824]">
            TNECFWA
          </h1>
        </a>

        <nav className="flex items-center gap-3 lg:gap-4">
          {NavbarInfo.map((item) => {
            return (
              <a
                className="group flex items-center gap-3 rounded-full border border-[#014824]/10 bg-white/50 px-4 py-2 font-kufam text-sm font-medium capitalize text-[#014824] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#014824]/20 hover:bg-white/80 hover:shadow-md lg:px-5 lg:text-base"
                href={item.href}
                key={item.title}
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#014824]/8 transition-colors duration-200 group-hover:bg-[#014824]/14">
                  <img
                    src={item.src}
                    alt=""
                    className="h-4 w-4 object-contain"
                  />
                </span>
                <span className="whitespace-nowrap leading-none">
                  {item.title}
                </span>
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
};

export default MainNavbar;
