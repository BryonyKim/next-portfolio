import React from "react";
import { assets } from "@/assets/assets";
import Image from "next/image";

const Contact = () => {
  return (
    <div
      id="contact"
      className="w-full px-[12%] py-20 scroll-mt-20 mx-auto bg-grey bg-[length:90%_auto]"
    >
      <div className="w-full items-center my-20 mx-auto">
        <div className="text-center">
          <h2 className="text-2xl md:text-3xl mb-3 font-Quicksand text-darkHover text-center">
            Contact Me
          </h2>
          <h4>Get in touch</h4>
          <a
            href="https://www.linkedin.com/in/bryonyseth

"
          >
            <Image
              src={assets.linkedInLogo}
              alt=""
              className="w-6 items-center mx-auto mt-4"
            />
          </a>
          <h4 className="mt-4">View my code</h4>
          <a href="https://github.com/BryonyKim">
            <Image
              src={assets.githubLogo}
              alt=""
              className="w-6 items-center mx-auto mt-4"
            />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Contact;
