import { assets } from "@/assets/assets";
import { Asset } from "next/font/google";
import Image from "next/image";
import React from "react";

const Header = ({ isDarkMode, setIsDarkMode }) => {
  return (
    <div className="w-full px-[12%] md:w11/12 md:px-[2%] md:pb-10 max-w-3xl text-center mx-auto h-screen flex flex-col items-center justify-center gap-4 pb-40 md:mb-20">
      <div className="pt-60 pb-10">
        <Image src={assets.profile_pic} alt="" className="rounded-full w-32" />
      </div>

      <h1 className="text-3xl sm:text-6xl lg:text-[66px] mb-3 text-darkHover font-Quicksand dark:text-lightHover">
        Web Developer and UX Designer
      </h1>
      <p className="max-w-2xl mx-auto">
        Web developer with experience in Figma, HTML5, CSS, SCSS, JavaScript,
        Ajax, jQuery, Bootstrap, PHP, MySQL, WordPress and Advanced Custom
        Fields, Node.js, React, Next and AWS.
      </p>
      <p className="max-w-2xl mx-auto">
        Interested in UX design and front-end development.
      </p>
      <div className="flex flex-col sm:flex-row items-center gap-4 mt-4">
        <a
          href="#contact"
          className="px-8 py-3 border rounded-full border-darkHover flex items-center gap-2 bg-darkGrey/10 text-darkHover hover:bg-darkHover hover:text-lightHover dark:border-lightHover dark:text-lightHover dark:bg-darkHover dark:hover:bg-darkModeHover dark:hover:border-white/70"
        >
          Contact
        </a>
        <a
          href="/BryonySeth_Resume.pdf"
          download
          className="group px-8 py-3 border rounded-full border-darkHover flex items-center gap-2 bg-darkGrey/10 text-darkHover hover:bg-darkHover hover:text-lightHover dark:border-lightHover dark:text-lightHover dark:bg-darkHover dark:hover:bg-darkModeHover dark:hover:border-white/70"
        >
          Resume
          <Image
            src={isDarkMode ? assets.download_white : assets.download}
            alt=""
            className="w-6 block group-hover:hidden"
          />
          <Image
            src={assets.download_white}
            alt=""
            className="w-6 hidden group-hover:block"
          />
        </a>
      </div>
    </div>
  );
};

export default Header;
