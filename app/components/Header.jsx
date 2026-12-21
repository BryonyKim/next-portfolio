import { assets } from "@/assets/assets";
import { Asset } from "next/font/google";
import Image from "next/image";
import React from "react";

const Header = () => {
  return (
    <div className="w11/12 max-w-3xl text-center mx-auto h-screen flex flex-col items-center justify-center gap-4 pb-20">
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
          className="px-10 py-3 border rounded-full border-darkHover flex items-center gap-2 text-darkHover hover:bg-darkHover hover:text-lightHover dark:border-lightHover dark:text-lightHover"
        >
          Contact
        </a>
        <a
          href="/BryonySeth_Resume.pdf"
          download
          className="px-10 py-3 border rounded-full border-darkHover flex items-center gap-2 text-darkHover hover:bg-darkHover hover:text-lightHover dark:border-lightHover dark:text-lightHover"
        >
          Resume
          <Image src={assets.download_icon} alt="" className="w-6" />
        </a>
      </div>
    </div>
  );
};

export default Header;
