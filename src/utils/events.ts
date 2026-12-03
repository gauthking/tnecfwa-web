import ride2027Poster from "../assets/site/ride-2027.png";
import ride2027Preview from "../assets/site/ride-2027-preview.webp";
import facultyAwards2027Poster from "../assets/site/faculty-awards-2027.webp";
import facultyAwards2027Preview from "../assets/site/faculty-awards-2027-preview.webp";
import voyagerPoster from "../assets/site/voyager-webinar-2026.webp";
import voyagerPreview from "../assets/site/voyager-webinar-2026-preview.webp";
import ride2025Poster from "../assets/iitm.jpg";
import ride2025Preview from "../assets/site/ride-2025-preview.webp";
import pmistSpacePoster from "../assets/site/space-footprints-pmist-2025.png";
import pmistSpacePreview from "../assets/site/space-footprints-pmist-2025-preview.webp";
import spacePoster from "../assets/upcomingevents5.jpg";
import spacePreview from "../assets/site/upcomingevents5.webp";
import facultyAwards2025Poster from "../assets/upcomingevent3.jpg";
import facultyAwards2025Preview from "../assets/site/upcomingevent3.webp";
import srmMedicinePoster from "../assets/upcomingevent4.jpeg";
import srmMedicinePreview from "../assets/site/upcomingevent4.webp";
import jerusalemMedicinePoster from "../assets/upcomingevent2.jpg";
import jerusalemMedicinePreview from "../assets/site/upcomingevent2.webp";
import aviationPoster from "../assets/upcomingevent1.jpg";
import aviationPreview from "../assets/site/upcomingevent1.webp";
import kumaraguruPoster from "../assets/upcomingevent.png";
import { email } from "./constant";

export type EventEntry = {
  id: string;
  title: string;
  label: string;
  dateLabel?: string;
  dateTime: string;
  date: string;
  description: string;
  poster: string;
  preview?: string;
  action?: { href: string; label: string };
};

type CurrentEvent = EventEntry & {
  shortTitle: string;
  closesAt: string;
};

const scheduledEvents: CurrentEvent[] = [
  {
    id: "ride-2027",
    title: "Rural India Engineering Drive (RIDE) 2027",
    shortTitle: "RIDE 2027",
    label: "Call for entries",
    dateLabel: "Entry deadline",
    dateTime: "2026-12-31",
    date: "31 December 2026",
    closesAt: "2027-01-01T00:00:00+05:30",
    description:
      "TNECFWA and RuTAG at IIT Madras invite you to submit a product, project or idea for rural India. Entrants can win prizes and an opportunity to intern at IIT Madras.",
    poster: ride2027Poster,
    preview: ride2027Preview,
    action: { href: `mailto:${email}?subject=RIDE%202027%20entry`, label: "Email your entry" },
  },
];

const archivedEvents: EventEntry[] = [
  {
    id: "faculty-awards-2027",
    title: "Faculty Awards & Conference on New Age Skills for Teachers",
    label: "Archived announcement",
    dateLabel: "Listed application deadline",
    dateTime: "2027-01-20",
    date: "20 January 2027",
    description: "Faculty awards and a conference on teaching methods, accreditation, and research at MIT Chennai.",
    poster: facultyAwards2027Poster,
    preview: facultyAwards2027Preview,
  },
  {
    id: "voyager-2026",
    title: "NASA’s Journey with Voyager",
    label: "Past webinar",
    dateTime: "2026-11-24T11:00:00+05:30",
    date: "24 November 2026, 11:00 AM",
    description: "A webinar with former ISRO scientist Prof. R. R. Elangovan, organised with Crescent’s Department of Aerospace Engineering.",
    poster: voyagerPoster,
    preview: voyagerPreview,
  },
  {
    id: "ride-2025",
    title: "RIDE 2025 Project to Product Competition",
    label: "Past competition",
    dateLabel: "Entry deadline",
    dateTime: "2025-12-15",
    date: "15 December 2025",
    description: "A competition for engineering students to develop product ideas for rural India, organised with RuTAG at IIT Madras.",
    poster: ride2025Poster,
    preview: ride2025Preview,
    action: { href: "https://beige-lidia-31.tiiny.site/", label: "View 2025 RIDE rules" },
  },
  {
    id: "footprints-in-space-pmist-2025",
    title: "Expanding Human Footprints in Space",
    label: "Past webinar",
    dateTime: "2025-12-08T18:00:00+05:30",
    date: "8 December 2025, 6:00 PM",
    description: "A webinar with Dr. Kshitij Mall, organised with Periyar Maniammai Institute of Science and Technology, Thanjavur.",
    poster: pmistSpacePoster,
    preview: pmistSpacePreview,
  },
  {
    id: "footprints-in-space-2025",
    title: "Expanding Human Footprints in Space",
    label: "Past webinar",
    dateTime: "2025-10-29",
    date: "29 October 2025",
    description: "A talk with Dr. Kshitij Mall, organised with SRM Institute of Science and Technology.",
    poster: spacePoster,
    preview: spacePreview,
  },
  {
    id: "faculty-awards-2025",
    title: "Faculty Awards & Conference on New Age Skills for Teachers",
    label: "Past conference",
    dateTime: "2025-03-01",
    date: "1 March 2025",
    description: "Faculty awards and a conference on teaching, accreditation, and industry collaboration.",
    poster: facultyAwards2025Poster,
    preview: facultyAwards2025Preview,
  },
  {
    id: "srm-precision-medicine-2025",
    title: "Manufacturing a High Volume Precision Medicine Product",
    label: "Past webinar",
    dateTime: "2025-01-27",
    date: "27 January 2025",
    description: "A talk with Dr. Gayatri Venugopal, organised with SRM Institute of Science and Technology.",
    poster: srmMedicinePoster,
    preview: srmMedicinePreview,
  },
  {
    id: "jerusalem-precision-medicine-2024",
    title: "Manufacturing a High Volume Precision Medicine Product",
    label: "Past webinar",
    dateTime: "2024-11-30",
    date: "30 November 2024",
    description: "A talk with Dr. Gayatri Venugopal, organised with Jerusalem College of Engineering.",
    poster: jerusalemMedicinePoster,
    preview: jerusalemMedicinePreview,
  },
  {
    id: "digital-aviation-2024",
    title: "Digital Technology in Aviation",
    label: "Past webinar",
    dateTime: "2024-10-23",
    date: "23 October 2024",
    description: "A World Students Day webinar with Shahbaaz Ahamed, organised with Periyar Maniammai Institute of Science & Technology.",
    poster: aviationPoster,
    preview: aviationPreview,
  },
  {
    id: "kumaraguru-2024",
    title: "Kumaraguru College of Technology Video Conference",
    label: "Past webinar",
    dateTime: "2024-01-27",
    date: "27 January 2024",
    description: "An online session with mechanical research engineer Vinod Kumar B.",
    poster: kumaraguruPoster,
  },
];

const byDate = (first: EventEntry, second: EventEntry) =>
  Date.parse(first.dateTime) - Date.parse(second.dateTime);

export const getEventSchedule = (now = Date.now()) => {
  const current: CurrentEvent[] = [];
  const archive = [...archivedEvents];

  for (const event of scheduledEvents) {
    if (now < Date.parse(event.closesAt)) {
      current.push(event);
    } else {
      archive.push({ ...event, label: "Entries closed", action: undefined });
    }
  }

  return {
    current: current.sort(byDate),
    archive: archive.sort((first, second) => byDate(second, first)),
  };
};
