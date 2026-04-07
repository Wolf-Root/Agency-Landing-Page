import SectionsTitle from "./SectionsTitle";
import MainBtn from "../MainBtn";
import graphicDesign from "../../assets/images/Activity.svg";
import videoEditing from "../../assets/images/Video.svg";
import digitalMarketing from "../../assets/images/Chart.svg";
import videoPlayer from "../../assets/images/Video_Player.jpg";

export default function Service() {
  const CardItem: { id: string; title: string; img: string }[] = [
    {
      id: "card_1",
      title: "Graphic Design",
      img: graphicDesign,
    },
    {
      id: "card_2",
      title: "Video Editing",
      img: videoEditing,
    },
    {
      id: "card_3",
      title: "Digital Marketing",
      img: digitalMarketing,
    },
  ];

  return (
    <section id="AboutUs" className="flex flex-col gap-10 md:gap-20 py-10">
      <SectionsTitle dis="service" title="Our Vison / Our Goal" />

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10 lg:gap-14 p-5">
        {CardItem.map(({ id, img, title }) => (
          <div
            key={id}
            className="p-5 md:p-10 rounded-3xl bg-white shadow-2xl flex flex-col items-center justify-between gap-10 text-center"
          >
            <img src={img} alt="Graphic Design" className="size-14 md:size-19" />

            <h3 className="text-4xl font-bold">{title}</h3>
            <p className="text-center w-[90%]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque dui mi, bibendum eu erat id, ultricies semper
              metus. Nunc dapibus laoreet dolor nec imperdiet.
            </p>

            <MainBtn text="Learn More" />
          </div>
        ))}
      </div>

      {/* Bottom Contant */}
      <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-4">
        {/* Text */}
        <div className="flex-2 w-full flex flex-col items-start gap-10 justify-between">
          <div className="space-y-5">
            <h3 className="text-[22px] text-heading font-bold leading-8 lg:w-1/2">Many Blocks and Components</h3>
            <p className="text-base leading-6.5 text-text-dark/40 lg:w-2/3">
              Startup Framework contains components and complex blocks which can easily be integrated into almost any design.{" "}
            </p>
          </div>

          <button className="bg-white text-heading font-semibold py-3 px-8 rounded-full border-2 border-grey-light duration-300 hover:bg-accent-orange/40">
            Eplore
          </button>
        </div>

        {/* Imge */}
        <div className="flex-3 w-full">
          <img src={videoPlayer} alt="Video Player" className="size-full" />
        </div>
      </div>
    </section>
  );
}
