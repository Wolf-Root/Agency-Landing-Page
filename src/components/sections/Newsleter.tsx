import SectionsTitle from "./SectionsTitle";
import Email from "../../assets/images/email.jpg";
import MainBtn from "../MainBtn";

export default function Newsleter() {
  return (
    <section id="Contact" className="flex flex-col gap-10 md:gap-20 py-10">
      <SectionsTitle dis="Our Newsleter" title="Subscribe Our Newsleter" />

      <div className="flex flex-col md:flex-row items-center justify-center gap-4 px-2.5 flex-wrap">
        <img src={Email} alt="Email" />

        <div className="flex-3 flex flex-col justify-between gap-8">
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna
            aliqua. Ut enim ad minim veniam
          </p>

          <input
            type="email"
            name="email"
            placeholder="Your E-mail here..."
            className="bg-white p-4 md:px-10 rounded-full border-none outline-2 outline-grey-light md:text-xl placeholder:md:text-xl placeholder:text-black font-semibold duration-300 focus:outline-heading-dark shadow-2xl"
          />

          <MainBtn text="Subscribe Our Newsletter" />
        </div>
      </div>
    </section>
  );
}
