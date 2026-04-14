import president from "../assets/president.png";
import vpresident from "../assets/vp.png";
import sec from "../assets/secretary.png";
import tr from "../assets/treasurer.png";
import jtsec from "../assets/jtsec.png";
import React from "react";
import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";

const officeBearers = [
  {
    image: president,
    name: "Dr Vijayaraja K",
    role: "President",
  },
  {
    image: vpresident,
    name: "Prof R R Elangovan",
    role: "Vice President",
  },
  {
    image: sec,
    name: "Dr Nadaraja Pillai",
    role: "Secretary",
  },
  {
    image: tr,
    name: "Dr Asad Ahmed R",
    role: "Treasurer",
  },
  {
    image: jtsec,
    name: "Prof C S Karunakaran",
    role: "Jt Secretary",
  },
];

const ecMembers = [
  "Dr Vijayaraja K, President",
  "Prof R R Elangovan, Vice President",
  "Dr Nadaraja Pillai, Secretary",
  "Prof C S Karunakaran, Jt Secretary",
  "Dr Asad Ahmed R, Founder & Treasurer",
  "Dr Prem Kumar, Former Secretary & EC Member",
  "Dr K Satish Kumar, EC Member",
  "Prof Ramakrishna, EC Member",
  "Dr Shanmuganathan, EC Member",
  "Prof A Jayababu, EC Member",
  "Dr Praveen Joe I R, EC Member",
  "Prof R K Muthuraman, EC Member",
  "Dr Ravichandran, EC Member",
  "Dr Sankaran Arumugam, EC Member",
  "Prof John Alexander, EC Member",
  "Dr F Fareeza, EC Member",
];

const modalStyle = {
  position: "absolute" as const,
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "min(92vw, 560px)",
  bgcolor: "#eef6f0",
  border: "1px solid rgba(1,72,36,0.12)",
  borderRadius: "24px",
  boxShadow: "0 24px 60px rgba(1,72,36,0.18)",
  maxHeight: "80vh",
  overflowY: "auto",
  p: 3,
};

const OfficeBearers = () => {
  //modal
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  return (
    <section className="bg-[#5FBF8F]">
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={modalStyle}>
          <div className="flex flex-col gap-3 p-2 md:p-4">
            {ecMembers.map((member) => (
              <p
                className="rounded-2xl border border-[#014824]/10 bg-[#5FBF8F]/20 px-4 py-3 font-kulimparkregular text-[#0C4428]"
                key={member}
              >
                {member}
              </p>
            ))}
          </div>
        </Box>
      </Modal>

      <div className="section-shell section-stack">
        <header className="section-title-row section-title-left">
          <div className="section-title">office bearers</div>
        </header>

        <div className="flex flex-col gap-10">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {officeBearers.map((bearer) => (
              <article
                className="surface-card flex h-full flex-col items-center px-5 py-6 text-center"
                key={bearer.name}
              >
                <img
                  src={bearer.image}
                  className="w-[200px] rounded-[1.75rem] border-4 border-[#92AF92] shadow-md shadow-[#014824]/10"
                  alt={bearer.name}
                />
                <h1 className="mt-5 font-kulimpark text-xl text-[#0C4428]">
                  {bearer.name}
                </h1>
                <p className="mt-1 font-kulimparkregular text-lg text-[#014824]/80">
                  {bearer.role}
                </p>
              </article>
            ))}
          </div>

          <button onClick={handleOpen} className="brand-button mx-auto">
            View EC Members
          </button>
        </div>
      </div>
    </section>
  );
};

export default OfficeBearers;
