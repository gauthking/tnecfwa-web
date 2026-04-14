import phoneIcon from "../assets/phone-icon.svg";
import mailIcon from "../assets/mailicon.png";
import locationIcon from "../assets/location-icon.svg";
import timeIcon from "../assets/timeicon.svg";
import qrcode from "../assets/scan.png";
import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import illustration2 from "../assets/illustration-2.svg";
import React from "react";

const qrModalStyle = {
  position: "absolute" as const,
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "min(90vw, 420px)",
  bgcolor: "#eef6f0",
  border: "1px solid rgba(1,72,36,0.12)",
  boxShadow: "0 24px 60px rgba(1,72,36,0.18)",
  borderRadius: "24px",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  p: 3,
};

const FooterSection = () => {
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  return (
    <footer id="footer" className="bg-[#5FBF8F]">
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={qrModalStyle}>
          <img src={qrcode} alt="Google Pay QR code" className="w-full max-w-xs" />
        </Box>
      </Modal>

      <div className="section-shell section-stack">
        <div className="surface-panel grid overflow-hidden lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
          <div className="flex flex-col gap-8 border-b border-[#014824]/10 px-6 py-8 md:px-8 lg:border-b-0 lg:border-r">
            <div className="flex justify-center">
              <img
                src={illustration2}
                className="w-full max-w-[30rem]"
                alt="Directions illustration"
              />
            </div>

            <div className="space-y-4">
              <h1 className="text-center font-kulimparkregular text-3xl text-neutral-800 md:text-5xl">
                directions
              </h1>
              <div className="mx-auto h-px w-full max-w-md bg-white/70"></div>
            </div>

            <div className="flex justify-center">
              <iframe
                className="h-72 w-full max-w-[420px] rounded-[1.75rem] border border-[#014824]/10 shadow-lg shadow-[#014824]/10 md:h-[400px]"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.2458077647957!2d80.22085609999999!3d13.020012699999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a526711d6644da3%3A0x1bebf6ddcee4c479!2sS%20S%20Poly%20Clinic!5e0!3m2!1sen!2sin!4v1704466078537!5m2!1sen!2sin"
                width="600"
                height="450"
                loading="lazy"
              ></iframe>
            </div>
          </div>

          <div className="flex flex-col gap-10 px-6 py-8 md:px-8">
            <section className="space-y-6">
              <div className="space-y-3 text-center">
                <h1 className="font-kulimparkregular text-3xl text-neutral-800 md:text-5xl">
                  contact us
                </h1>
                <div className="mx-auto h-px w-full max-w-md bg-white/70"></div>
              </div>

              <div className="flex flex-col gap-5">
                <div className="flex items-center gap-4">
                  <img src={phoneIcon} alt="phoneIcon" className="w-10" />
                  <p className="font-kulimpark text-xl text-white md:text-2xl">
                    098407 98193
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <img src={mailIcon} alt="phoneIcon" className="w-10" />
                  <p className="font-kulimpark text-xl text-white md:text-2xl">
                    tnecfwa@gmail.com
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <img src={locationIcon} alt="phoneIcon" className="w-14 shrink-0" />
                  <p className="font-kulimpark text-lg leading-8 text-white md:text-xl md:leading-10">
                    64A 22, <br />
                    Alandur Road <br /> Saidapet Chennai, <br /> Tamil Nadu 600015
                    India
                  </p>
                </div>
              </div>
            </section>

            <section className="space-y-6">
              <div className="space-y-3 text-center">
                <h1 className="font-kulimparkregular text-3xl text-neutral-800 md:text-5xl">
                  business hours
                </h1>
                <div className="mx-auto h-px w-full max-w-md bg-white/70"></div>
              </div>

              <div className="flex items-start gap-4">
                <img src={timeIcon} alt="timeIcon" className="mt-1 w-10 shrink-0" />
                <p className="font-kulimpark text-sm leading-7 text-white lg:text-lg lg:leading-10">
                  Mon : 10:00 AM – 4:00 PM <br /> Tue : 10:00 AM – 4:00 PM <br />
                  Wed : 10:00 AM – 4:00 PM <br />
                  Thu : 10:00 AM – 4:00 PM <br /> Fri : 10:00 AM – 4:00 PM <br />
                  Sat : Closed Sun : Closed
                </p>
              </div>
            </section>

            <section className="surface-card px-5 py-5">
              <p className="font-kulimpark text-lg text-[#0C4428] lg:text-xl">
                Google Pay :
              </p>
              <div className="mt-3 flex flex-col gap-2 text-white">
                <p className="font-kulimparkregular text-lg text-[#0C4428]">
                  tnecfwa@sbi
                </p>
                <button
                  type="button"
                  className="w-fit font-kulimparkregular text-left text-[#014824] underline decoration-[#014824]/40 underline-offset-4"
                  onClick={handleOpen}
                >
                  Click here for QR Code
                </button>
              </div>
            </section>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
