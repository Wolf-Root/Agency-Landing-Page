import SectionsTitle from "./SectionsTitle";
import Rayhan from "../../assets/images/Rayhan_Curran.jpg";
import Kayley from "../../assets/images/Kayley_Frame.png";
import Gene from "../../assets/images/Gene_Whitfield.png";
import Allan from "../../assets/images/Allan_Kim.png";

export default function TestMonials() {
  const profialeItems: { key: string; img: string; com: string; name: string }[] = [
    {
      key: "prof_1",
      img: Rayhan,
      com: "Get a fully retina ready site when you build with Startup Framework. Websites look sharper and more gorgeous on devices with retina display support",
      name: "Rayhan Curran",
    },
    {
      key: "prof_2",
      img: Kayley,
      com: "As a business targeting high net worth individuals, we were looking for a slick, cool and mini-malistic design for our website",
      name: "Kayley Frame",
    },
    {
      key: "prof_3",
      img: Gene,
      com: "The most important part of the Startup Framework is the samples",
      name: "Gene Whitfield",
    },
    {
      key: "prof_4",
      img: Allan,
      com: "I’ve built my website with Startup just in one day, and it was ready-to-go. ",
      name: "Allan Kim",
    },
  ];

  return (
    <section id="OurApp" className="flex flex-col gap-10 md:gap-20 py-10">
      <SectionsTitle dis="Testmonials" title="What Clients say about us" />

      {/* Prof Cards */}
      <div className="w-full max-w-242.5 mx-auto grid grid-cols-1 md:grid-cols-2 justify-items-center gap-7.5">
        {profialeItems.map(({ key, img, com, name }) => (
          <div key={key} className="flex justify-between gap-7.5 p-7.5">
            <img src={img} alt={name} className="size-14 md:size-17" />

            <div className="flex flex-col gap-3.5">
              <p className="text-lg leading-7 text-heading-dark font-medium">{com}</p>
              <span className="text-[14px] font-bold uppercase text-main-text">{name}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
