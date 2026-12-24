import { assets } from "@/assets/assets";
import Image from "next/image";
import React from "react";

const Footer = ({ isDarkMode, setIsDarkMode }) => {
  return (
    <div className="mb-0 font-Ovo">
      <div className="text-center bg-grey pb-10 border-t border-darkGrey pt-10 dark:border-lightHover dark:text-lightHover dark:bg-darkTheme">
        <a className="font-Whisper text-2xl md:text-2xl" href="#top">
          Bryony Kim
        </a>
        <div className="w-max flex items-center gap-3 mx-auto">
          <a
            target="_blank"
            href="https://www.linkedin.com/in/bryonyseth

"
          >
            <Image
              src={isDarkMode ? assets.linkedin_white : assets.linkedInLogo}
              alt=""
              className="w-6 items-center mx-auto mt-4"
            />
          </a>

          <a target="_blank" href="https://github.com/BryonyKim">
            <Image
              src={isDarkMode ? assets.github_white : assets.githubLogo}
              alt=""
              className="w-6 items-center mx-auto mt-4"
            />
          </a>
        </div>
      </div>
      <div className="text-center bg-grey mb-0 dark:bg-darkTheme">
        © 2026 Bryony Kim
      </div>
    </div>
  );
};

export default Footer;
