import { assets } from "@/assets/assets";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";

const Navbar = ({ isDarkMode, setIsDarkMode }) => {
  const sideMenuRef = useRef();
  const openMenu = () => {
    sideMenuRef.current.style.transform = "translateX(-16rem)";
  };
  const closeMenu = () => {
    sideMenuRef.current.style.transform = "translateX(16rem)";
  };

  return (
    <>
      <nav
        className={`w-full fixed px-5 lg:px-8 xl:px-[8%] py-4 flex items-center justify-between z-50 bg-grey text-darkHover shadow- dark:bg-darkTheme dark:text-grey dark:border-b dark:border-grey`}
      >
        <a className="font-Whisper text-2xl md:text-2xl" href="#top">
          Bryony Kim
        </a>
        {/* <Image src={assets.logo alt="logo" className='w-28 cursor-pointer mr-14'/> */}

        <ul className="hidden md:flex items-center gap-6 lg:gap-8 rounded-full px-12 py-3 bg-white shadow-sm bg-opacity-50 border border-grey bg-darkGrey/10 hover:bg-darkHover hover:text-grey dark:bg-darkHover dark:hover:bg-darkModeHover dark:hover:border-white/70">
          <li>
            <a
              className="font-Ovo dark:hover:text-darkHover hover:text-darkGrey"
              href="#top"
            >
              Home
            </a>
          </li>
          <li>
            <a
              className="font-Ovo dark:hover:text-darkHover hover:text-darkGrey"
              href="#about"
            >
              About
            </a>
          </li>
          <li>
            <a
              className="font-Ovo dark:hover:text-darkHover hover:text-darkGrey"
              href="#experience"
            >
              Experience
            </a>
          </li>
          <li>
            <a
              className="font-Ovo dark:hover:text-darkHover hover:text-darkGrey"
              href="#devprojects"
            >
              My Work
            </a>
          </li>
          <li>
            <a
              className="font-Ovo dark:hover:text-darkHover hover:text-darkGrey"
              href="#contact"
            >
              Contact Me
            </a>
          </li>
        </ul>
        <div className="flex items-center gap-4">
          <button onClick={() => setIsDarkMode((prev) => !prev)}>
            <Image
              src={isDarkMode ? assets.sun_icon : assets.dark_mode}
              alt=""
              className="w-4"
            />
          </button>
          <a
            href="#contact"
            className="font-Ovo hidden lg:flex items-center gap-3 px-10 py-2.5 border border-gray-500 rounded-full ml-4 bg-darkGrey/10 duration-500 hover:bg-darkHover hover:text-lightHover dark:bg-darkHover dark:hover:bg-darkModeHover dark:hover:border-white/70"
          >
            Contact
            {/* <Image src={assets.arrow_icon} alt="arrow" className='w-3'/> */}
          </a>
          <button className="block md:hidden ml-3" onClick={openMenu}>
            <Image
              src={isDarkMode ? assets.menu_white : assets.menu_icon}
              alt=""
              className="w-4"
            />
          </button>
        </div>

        {/* mobile menu */}
        <ul
          ref={sideMenuRef}
          className="flex md:hidden flex-col gap-4 py-20 px-10 fixed -right-64 top-0 bottom-0 w-64 z-50 h-screen bg-darkHover transition duration-500 text-lightHover"
        >
          <div className="absolute right-6 top-4 z-90" onClick={closeMenu}>
            <Image
              src={assets.white_close}
              alt=""
              className="w-5 cursor-pointer"
            />
          </div>
          <li className="hover:text-darkGrey">
            <a className="font-Ovo" onClick={closeMenu} href="#top">
              Home
            </a>
          </li>
          <li className="hover:text-darkGrey">
            <a className="font-Ovo" onClick={closeMenu} href="#about">
              About
            </a>
          </li>
          <li className="hover:text-darkGrey">
            <a className="font-Ovo" onClick={closeMenu} href="#services">
              Services
            </a>
          </li>
          <li className="hover:text-darkGrey">
            <a className="font-Ovo" onClick={closeMenu} href="#work">
              My Work
            </a>
          </li>
          <li className="hover:text-darkGrey">
            <a className="font-Ovo" onClick={closeMenu} href="#contact">
              Contact
            </a>
          </li>
        </ul>
      </nav>
    </>
  );
};

export default Navbar;
