import { useRef, useState } from "react";
import { FiArrowUpRight, FiMail, FiMapPin, FiMenu, FiPhone, FiX } from "react-icons/fi";
import { useLocation } from "react-router-dom";
import logo from "../assets/site/association-mark.webp";
import { associationName, email, membershipUrl, navigation, phone } from "../utils/constant";

const MainNavbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const { hash } = useLocation();

  return (
    <header className="site-header" id="top">
      <a className="skip-link" href="#main-content">Skip to content</a>

      <div className="utility-bar">
        <div className="site-shell utility-inner">
          <span><FiMapPin aria-hidden="true" /> Tamil Nadu, India</span>
          <div className="utility-links">
            <a href={`mailto:${email}`}><FiMail aria-hidden="true" /> {email}</a>
            <a href={phone.href}><FiPhone aria-hidden="true" /> {phone.label}</a>
          </div>
        </div>
      </div>

      <div
        className="site-shell header-inner"
        onKeyDown={(event) => {
          if (event.key === "Escape" && menuOpen) {
            setMenuOpen(false);
            menuButton.current?.focus();
          }
        }}
      >
        <a href="./" className="wordmark" aria-label={`${associationName} home`}>
          <img src={logo} width="52" height="52" alt="" />
          <span>
            <strong>TNECFWA</strong>
            <small>{associationName}</small>
          </span>
        </a>

        <button
          type="button"
          ref={menuButton}
          className="menu-toggle"
          aria-controls="site-navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
          <span>{menuOpen ? "Close" : "Menu"}</span>
        </button>

        <nav
          id="site-navigation"
          className="site-navigation"
          aria-label="Main navigation"
          data-open={menuOpen}
        >
          {navigation.map(({ href, label }) => (
            <a
              className="nav-link"
              key={href}
              href={href}
              aria-current={hash === href ? "location" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
          <a className="button button-primary nav-join" href={membershipUrl}>
            Membership <FiArrowUpRight aria-hidden="true" />
          </a>
        </nav>
      </div>
    </header>
  );
};

export default MainNavbar;
