import "react-alice-carousel/lib/alice-carousel.css";
import AliceCarousel from "react-alice-carousel";

const videoEmbeds = [
  {
    src: "https://www.youtube.com/embed/7RMYgiDagsg?si=3yeOpnxoTCwNGlC7",
    title: "video 1",
  },
  {
    src: "https://www.youtube.com/embed/YecyjmFJZ9o?si=S7EIN_2m27JEGWl4",
    title: "video 2",
  },
  {
    src: "https://www.youtube.com/embed/tEwqA7utVAA?si=Xh2IazdExPr7VeIm",
    title: "video 3",
  },
  {
    src: "https://www.facebook.com/plugins/video.php?height=235&href=https%3A%2F%2Fwww.facebook.com%2FTNECFWA%2Fvideos%2F3516944825234522%2F&show_text=false&width=560&t=0",
    title: "video 4",
  },
  {
    src: "https://www.facebook.com/plugins/video.php?height=234&href=https%3A%2F%2Fwww.facebook.com%2FTNECFWA%2Fvideos%2F1009936726721550%2F&show_text=false&width=560&t=0",
    title: "video 5",
  },
  {
    src: "https://www.facebook.com/plugins/video.php?height=314&href=https%3A%2F%2Fwww.facebook.com%2FTNECFWA%2Fvideos%2F1865592436948177%2F&show_text=false&width=560&t=0",
    title: "video 6",
  },
  {
    src: "https://www.facebook.com/plugins/video.php?height=249&href=https%3A%2F%2Fwww.facebook.com%2FTNECFWA%2Fvideos%2F314877854298607%2F&show_text=false&width=560&t=0",
    title: "video 7",
  },
  {
    src: "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Fasad.r.39%2Fvideos%2F2948257902091013%2F&show_text=false&width=333&t=0",
    title: "video 8",
  },
];

const Activities = () => {
  const responsive = {
    0: { items: 1 },
    1024: { items: 2 },
  };
  const items = videoEmbeds.map((video) => (
    <div className="px-3 py-2" key={video.title}>
      <iframe
        className="aspect-video w-full rounded-[1.75rem] border-4 border-[#92AF92] bg-black shadow-lg shadow-[#014824]/10"
        src={video.src}
        title={video.title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      ></iframe>
    </div>
  ));

  return (
    <section className="section-shell section-stack">
      <header className="section-title-row section-title-left">
        <div className="section-title">activities</div>
      </header>

      <div className="surface-panel px-3 py-6 md:px-6 md:py-8">
        <AliceCarousel
          autoPlayInterval={4000}
          mouseTracking
          items={items}
          autoPlay={true}
          responsive={responsive}
          infinite={true}
          disableDotsControls
        />
      </div>
    </section>
  );
};

export default Activities;
