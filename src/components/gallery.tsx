import Marquee from "react-fast-marquee";
import image1 from "../assets/image1.png";
import image2 from "../assets/image2.png";
import image3 from "../assets/image3.png";
import image4 from "../assets/image4.png";
import image5 from "../assets/image5.png";
import image6 from "../assets/image6.png";
import image7 from "../assets/image7.png";
import image8 from "../assets/image8.png";
import image9 from "../assets/image9.png";
import image10 from "../assets/upcomingevent2.jpg";
import image11 from "../assets/upcomingevent1.jpg";
import image12 from "../assets/gallerynew1.jpg";
import image13 from "../assets/gallerynew2.jpg";
import image14 from "../assets/gallerynew3.jpg";
import image15 from "../assets/gallerynew4.jpg";
import image16 from "../assets/gallerynew5.jpg";
import image17 from "../assets/gallerynew6.jpg";
import image18 from "../assets/gallerynew7.jpg";
import image19 from "../assets/gallerynew8.jpg";
import image20 from "../assets/upcomingevents5.jpg";
import image21 from "../assets/upcomingevent4.jpeg";
import image22 from "../assets/upcomingevent3.jpg";
import image23 from "../assets/IMG_2167.jpg";
import image24 from "../assets/IMG_2207.jpg";
import image25 from "../assets/IMG_2235.jpg";
import image26 from "../assets/IMG_2254.jpg";
import image27 from "../assets/IMG_2282.jpg";
import image28 from "../assets/IMG_2283.jpg";

const firstRowImages = [
  image1,
  image2,
  image11,
  image3,
  image4,
  image5,
  image2,
  image1,
  image4,
  image12,
  image13,
  image14,
  image15,
  image16,
  image23,
  image24,
  image25,
];

const secondRowImages = [
  image6,
  image7,
  image5,
  image8,
  image9,
  image10,
  image4,
  image17,
  image18,
  image19,
  image20,
  image21,
  image22,
  image26,
  image27,
  image28,
];

const Gallery = () => {
  return (
    <section className=" section-stack">
      <header className="section-title-row section-title-right">
        <div className="section-title">gallery</div>
      </header>

      <div className="surface-panel overflow-hidden px-0 py-6 md:py-8">
        <Marquee className="py-4 text-sm">
          {firstRowImages.map((image, index) => (
            <img
              src={image}
              alt={`gallery image ${index + 1}`}
              className="mx-4 h-[220px] rounded-[1.5rem] border-4 border-[#92AF92] shadow-lg shadow-[#014824]/10"
              key={`gallery-first-${index}`}
            />
          ))}
        </Marquee>

        <Marquee className="py-4 text-sm" direction="right">
          {secondRowImages.map((image, index) => (
            <img
              src={image}
              alt={`gallery image ${index + 1 + firstRowImages.length}`}
              className="mx-4 h-[220px] rounded-[1.5rem] border-4 border-[#92AF92] shadow-lg shadow-[#014824]/10"
              key={`gallery-second-${index}`}
            />
          ))}
        </Marquee>
      </div>
    </section>
  );
};

export default Gallery;
