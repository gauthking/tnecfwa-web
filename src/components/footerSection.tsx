import { useState } from "react";
import { FiArrowUp, FiArrowUpRight, FiClock, FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import logo from "../assets/site/association-mark.webp";
import qrcode from "../assets/scan.png";
import { associationName, directionsUrl, email, membershipUrl, phone } from "../utils/constant";
import SiteDialog from "./site-dialog";

const mapUrl =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.2458077647957!2d80.22085609999999!3d13.020012699999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a526711d6644da3%3A0x1bebf6ddcee4c479!2sS%20S%20Poly%20Clinic!5e0!3m2!1sen!2sin!4v1704466078537!5m2!1sen!2sin";

const FooterSection = () => {
  const [paymentOpen, setPaymentOpen] = useState(false);
  const [mapOpen, setMapOpen] = useState(false);

  return (
    <footer id="footer" className="site-footer" aria-labelledby="contact-title">
      <div className="site-shell">
        <div className="footer-top">
          <h2 id="contact-title" className="section-title">Contact us</h2>
          <a className="button button-gold" href={membershipUrl}>
            Join the association <FiArrowUpRight aria-hidden="true" />
          </a>
        </div>

        <div className="contact-grid">
          <section aria-labelledby="office-title">
            <h3 id="office-title">Association office</h3>
            <address className="contact-address">
              <div><FiMapPin aria-hidden="true" /><span>64A 22, Alandur Road, Saidapet<br />Chennai, Tamil Nadu 600015, India</span></div>
              <a href={phone.href}><FiPhone aria-hidden="true" /> {phone.label}</a>
              <a href={`mailto:${email}`}><FiMail aria-hidden="true" /> {email}</a>
            </address>
          </section>

          <section aria-labelledby="hours-title">
            <h3 id="hours-title">Office hours</h3>
            <div className="contact-hours">
              <FiClock aria-hidden="true" />
              <div>
                <p>Monday to Friday<br />10:00 AM – 4:00 PM</p>
                <p>Saturday and Sunday<br />Closed</p>
              </div>
            </div>
          </section>

          <section aria-labelledby="visit-title">
            <h3 id="visit-title">Find us</h3>
            <a className="text-link" href={directionsUrl}>
              Get directions <FiArrowUpRight aria-hidden="true" />
            </a>
            <button
              className="text-link"
              type="button"
              aria-controls="office-map"
              aria-expanded={mapOpen}
              onClick={() => setMapOpen(!mapOpen)}
            >
              {mapOpen ? "Hide map" : "Show map"}
            </button>
          </section>

          <section aria-labelledby="payment-title">
            <h3 id="payment-title">Google Pay</h3>
            <p>tnecfwa@sbi</p>
            <button className="text-link" type="button" aria-haspopup="dialog" onClick={() => setPaymentOpen(true)}>
              View payment QR code <FiArrowUpRight aria-hidden="true" />
            </button>
          </section>
        </div>

        <div id="office-map" hidden={!mapOpen}>
          {mapOpen && <iframe src={mapUrl} title="Map near the TNECFWA office in Saidapet, Chennai" loading="lazy" />}
        </div>

        <div className="footer-bottom">
          <a href="./" className="wordmark footer-wordmark" aria-label={`${associationName} home`}>
            <img src={logo} alt="" width="44" height="44" loading="lazy" />
            <span>{associationName}</span>
          </a>
          <a className="text-link" href="#top">Back to top <FiArrowUp aria-hidden="true" /></a>
        </div>
      </div>

      <SiteDialog id="payment-dialog-title" title="Google Pay QR code" open={paymentOpen} onClose={() => setPaymentOpen(false)}>
        {paymentOpen && (
          <div className="payment-code">
            <img src={qrcode} alt="Google Pay payment QR code for tnecfwa@sbi" width="250" height="255" />
            <p>tnecfwa@sbi</p>
          </div>
        )}
      </SiteDialog>
    </footer>
  );
};

export default FooterSection;
