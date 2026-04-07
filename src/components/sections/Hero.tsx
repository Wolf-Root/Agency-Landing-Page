import MainBtn from "../MainBtn";
import Learn_More_icon from "../../assets/images/Learn_More_icon.svg";
import HeroImg from "../../assets/images/Hero.jpg";
import Arrow from "../../assets/images/Arrow.svg";
import lamp from "../../assets/images/lamp.svg";
import Vector from "../../assets/images/Vector.svg";
import Star from "../../assets/images/star.svg";

export default function Hero() {
  return (
    <section id="Home" className="min-h-dvh flex flex-col lg:flex-row items-center justify-between gap-4 mt-5 lg:-mt-19">
      {/* Right Text */}
      <div className="flex-1 flex flex-col items-center md:items-start gap-5 md:gap-10">
        <div className="space-y-4">
          <h1 className="text-5xl md:text-6xl lg:text-7xl md:leading-20 text-heading-dark font-black">
            We boost growth for your statup business
          </h1>

          <p className="text-xl leading-7">
            Our goal is top at the heart of creativity services industry as a digital creator. In has a after comment
          </p>
        </div>

        <div className="flex items-center justify-between gap-4">
          <MainBtn text="Get Started" />

          <div className="font-bold flex items-center justify-between gap-5">
            <img src={Learn_More_icon} alt="Learn More icon" className="size-11" />
            Learn More
          </div>
        </div>
      </div>

      {/* Left */}
      <div className="flex-1 relative">
        <img src={HeroImg} alt="Hero Img" className="size-full drop-shadow-2xl" />
        <img src={lamp} alt="lamp Img" className="absolute -left-16 top-1/3 md:top-1/2 -translate-y-1/2 -z-10" />
        <img src={Arrow} alt="Arrow icon" className="absolute -right-11 md:right-5 top-10 md:top-20 -z-10" />

        <div className="absolute top-0 -z-10 hidden md:flex items-center justify-between gap-4 p-4 rounded-xl bg-white shadow-xl">
          <img src={Vector} alt="Vector" className="size-10" />
          <div className="flex flex-col items-start justify-between gap-1.5">
            <p className="text-[14px] font-bold font-sans">100% Business Growth</p>

            <div className="flex items-center justify-between gap-2">
              <img src={Star} alt="Star" className="size-3.5" />
              <p className="text-xs font-bold">4.9</p>
              <p className="text-xs text-grey-light">(1520 Reviews)</p>
            </div>
          </div>
        </div>

        <div className="absolute bottom-24 -left-28 -z-10 hidden md:flex flex-col items-start justify-between gap-1.5 p-4 rounded-xl bg-white shadow-xl">
          <p className="text-[14px] font-bold font-sans">1000,000 Happy Clients</p>

          <div className="flex items-center justify-between gap-2">
            <img src={Star} alt="Star" className="size-3.5" />
            <p className="text-xs font-bold">4.9</p>
            <p className="text-xs text-grey-light">(15k Reviews)</p>
          </div>
        </div>
      </div>
    </section>
  );
}
