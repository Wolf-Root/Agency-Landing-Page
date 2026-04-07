import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import menu from "../../assets/images/menu.png";
import close from "../../assets/images/close.png";

const NavLink: { name: string; href: string }[] = [
  { name: "Home", href: "#Home" },
  { name: "About Us", href: "#AboutUs" },
  { name: "Our App", href: "#OurApp" },
  { name: "Contact", href: "#Contact" },
];

export default function NavBar() {
  const [linkActive, setLinkActive] = useState("#Home");
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="flex items-center justify-between ">
      {/* Desktop NavLink */}
      <ul className="hidden md:flex items-center gap-10">
        {NavLink.map(({ name, href }, id) => (
          <li key={id}>
            <a href={href} className={`${href === linkActive ? "font-bold" : "font-medium"}`} onClick={() => setLinkActive(href)}>
              {name}
            </a>
          </li>
        ))}
      </ul>

      {/* Mobile NavLink */}
      <button
        className="flex md:hidden py-1.5 px-3 rounded-lg cursor-pointer duration-300 hover:bg-black/10 active:bg-black/20"
        onClick={() => setIsOpen((prv) => !prv)}
      >
        <img src={isOpen ? close : menu} alt="menu icon" className="size-5" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="sidebar"
            className="absolute w-3/4 min-h-dvh -left-4 top-0 bg-gray-200 border-r p-5"
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ ease: "linear", duration: 0.4 }}
          >
            <ul className="flex flex-col gap-10 text-nowrap">
              {NavLink.map(({ name, href }, id) => (
                <li key={id}>
                  <a
                    href={href}
                    className={`${href === linkActive ? "font-bold" : "font-medium"}`}
                    onClick={() => {
                      setLinkActive(href);
                      setIsOpen(false);
                    }}
                  >
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
