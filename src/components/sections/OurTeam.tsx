import SectionsTitle from "./SectionsTitle";
import Vanessa from "../../assets/images/Vanessa_Laird.jpg";
import Mason from "../../assets/images/Mason_Campbell.jpg";
import Irea from "../../assets/images/Irea_Evans.jpg";
import Facebook from "../../assets/images/facebook.svg";
import Dribbble from "../../assets/images/dribbble.svg";
import Twitter from "../../assets/images/twitter.svg";

export default function OurTeam() {
  const teamItems: { key: string; img: string; name: string; job: string }[] = [
    {
      key: "team_1",
      img: Vanessa,
      name: "Vanessa Laird",
      job: "UI Designer",
    },
    {
      key: "team_2",
      img: Mason,
      name: "Mason Campbell",
      job: "UI Designer",
    },
    {
      key: "team_3",
      img: Irea,
      name: "Irea Evans",
      job: "Client Manager",
    },
  ];

  return (
    <section className="flex flex-col gap-10 md:gap-20 py-10">
      <SectionsTitle dis="Our Team" title="Meet The Team" />

      {/* Prof Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7.5">
        {teamItems.map(({ key, img, name, job }) => (
          <div key={key} className="flex flex-col items-center justify-between rounded-xl border-2 border-grey-light">
            {/* Top */}
            <div className="flex flex-col items-center text-center p-12.5 gap-7">
              <img src={img} alt={name} className="size-30" />

              <div className="space-y-4">
                <h3 className="text-[22px] leading-8 text-heading font-semibold">{name}</h3>
                <p className="text-[14px] font-bold uppercase text-main-text">{job}</p>
              </div>
            </div>

            {/* Bottom Icon */}
            <div className="w-full grid grid-cols-3 divide-x-2 divide-grey-light border-t-2 border-grey-light">
              <div className="flex justify-center p-3">
                <img src={Twitter} alt="Twitter" className="size-6" />
              </div>

              <div className="flex justify-center p-3">
                <img src={Facebook} alt="Facebook" className="size-6" />
              </div>

              <div className="flex justify-center p-3">
                <img src={Dribbble} alt="Dribbble" className="size-6" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
