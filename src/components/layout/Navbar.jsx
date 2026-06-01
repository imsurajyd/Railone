import { useState, useEffect } from "react";
import { IoHomeOutline } from "react-icons/io5";
import { IoIosInformationCircleOutline } from "react-icons/io";
import { BsGrid3X3Gap } from "react-icons/bs";
import { CiMenuFries } from "react-icons/ci";
import { LuX, LuSun, LuMoon } from "react-icons/lu";
import { FaGooglePlay, FaApple } from "react-icons/fa";

import Button from "../ui/Button";

import logo1 from "../../assets/logo/logo1.png";
import logo2 from "../../assets/logo/logo2.png";
import darklogo1 from "../../assets/logo/Darklogo1.png";
import darklogo2 from "../../assets/logo/Darklogo2.png";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme) {
      return savedTheme === "dark";
    }

    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  const toggleTheme = () => {
    setDarkMode((prev) => !prev);
  };

  const navLinks = [
    { name: "Home", icon: <IoHomeOutline />, href: "#home" },
    { name: "About", icon: <IoIosInformationCircleOutline />, href: "#about" },
    { name: "Features", icon: <BsGrid3X3Gap />, href: "#features" },
  ];

  const storeLinks = [
    {
      name: "Play Store",
      icon: <FaGooglePlay />,
      href: "https://play.google.com/store/apps/details?id=org.cris.aikyam&hl=en",
    },
    {
      name: "App Store",
      icon: <FaApple />,
      href: "https://apps.apple.com/in/app/railone/id6473384334",
    },
  ];

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-white dark:bg-[#0B0F19] border-b border-gray-200 dark:border-[#1F2937] shadow-[0_4px_20px_rgba(0,0,0,0.08)]">
        <nav className="mx-auto flex py-5 items-center justify-between px-3 md:px-10">
          <div className="flex items-center gap-3 dark:hidden">
            <img src={logo1} alt="Logo" className="h-5 w-auto" />
            <img src={logo2} alt="RailOne" className="h-5 w-auto" />
          </div>

          <div className="hidden items-center gap-3 dark:flex">
            <img src={darklogo1} alt="Logo" className="h-5 w-auto" />
            <img src={darklogo2} alt="RailOne" className="h-5 w-auto" />
          </div>

          <div className="flex items-center gap-4">
            <Button
              onClick={toggleTheme}
              className="bg-[#1591DC] p-2 text-white dark:bg-black rounded-full"
            >
              {darkMode ? <LuSun /> : <LuMoon />}
            </Button>

            <button
              onClick={() => setOpen(true)}
              className="text-3xl text-[#0057B8] dark:text-white"
            >
              <CiMenuFries size={25} />
            </button>
          </div>
        </nav>
      </header>

      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-50 bg-black/60 transition-opacity duration-300 ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      />

      <aside
        className={`fixed top-0 right-0 z-[60] h-screen w-85 max-w-[90%] bg-white transition-transform duration-300 dark:bg-[#121417] ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between bg-[#0B0F19] px-8 py-5.5">
          <h2 className="text-xl font-bold text-white">NAVIGATION</h2>

          <button
            onClick={() => setOpen(false)}
            className="text-2xl text-white"
          >
            <LuX />
          </button>
        </div>

        <div className="px-8 py-8">
          <div className="space-y-8">
            {navLinks.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center gap-5 text-xl font-medium text-[#333] dark:text-white"
              >
                <span className="text-2xl text-[#0057B8]">{item.icon}</span>
                {item.name}
              </a>
            ))}
          </div>

          <div className="my-10 h-px w-full bg-gray-300 dark:bg-gray-700" />

          <div className="space-y-8">
            {storeLinks.map((item) => (
              <a
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-5 text-xl font-medium text-[#333] dark:text-white"
              >
                <span className="text-2xl text-[#0057B8]">{item.icon}</span>
                {item.name}
              </a>
            ))}
          </div>
        </div>
      </aside>
    </>
  );
};

export default Navbar;
