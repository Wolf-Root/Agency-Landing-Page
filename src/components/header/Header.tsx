import Logo from "../../assets/images/Logo.svg";
import MainBtn from "../MainBtn";
import NavBar from "./NavBar";

export default function Header() {
  return (
    <header className="relative flex items-center justify-between gap-4 py-4 z-50">
      {/* Logo */}
      <img src={Logo} alt="Logo" className="w-auto h-8" />

      {/* Nav Bar Links  */}
      <NavBar />

      {/* Buttons */}
      <div className="hidden md:flex items-center justify-between gap-5">
        <button className="py-2.5 px-5 cursor-pointer text-black font-medium bg-white rounded-xl duration-300 hover:bg-accent-light hover:text-white">
          Log in
        </button>
        <MainBtn text="Sign up" />
      </div>
    </header>
  );
}
