import Logo from "../../assets/images/Logo.svg";

export default function Footer() {
  const linkList: string[] = ["Portfolio", "How it Works", "Pricing", "About", "Login"];

  return (
    <footer className="flex flex-col justify-between gap-4 md:gap-8 py-10 divide-y divide-grey-light">
      {/* Top  */}
      <div className="flex flex-col lg:flex-row justify-between gap-4 py-5">
        <div className="w-full lg:w-1/2 flex flex-col md:flex-row justify-between gap-4">
          <img src={Logo} alt="Logo" className="w-auto h-6" />
          <p className="text-heading font-semibold flex justify-center items-center">© 2020 Epixelab. All rights reserved.</p>
        </div>

        <ul className="flex justify-center gap-8 flex-wrap">
          {linkList.map((link, id) => (
            <li
              key={id}
              className="text-heading font-semibold cursor-pointer duration-300 hover:text-heading-dark hover:underline hover:underline-offset-4"
            >
              {link}
            </li>
          ))}
        </ul>
      </div>

      {/* Bottom */}
      <p className="font-semibold text-main-text">
        Startup Framework contains components and complex blocks which can easily be integrated into almost any design.
      </p>
    </footer>
  );
}
