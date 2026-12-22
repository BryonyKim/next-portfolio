import { assets } from "@/assets/assets";
import Image from "next/image";
import React from "react";
import { education, experience } from "@/assets/assets";

const About = () => {
  return (
    <div className="bg-grey/40 dark:bg-grey/10">
      <div id="about" className="w-full px-[12%] py-5 mt-10 scroll-mt-20">
        <h2 className="text-xl md:text-2xl my-5 font-Quicksand text-darkHover text-center dark:text-lightHover">
          About Me
        </h2>
        {/* flex w-full flex-col lg:flex-row */}
        <div className="grid lg:grid-cols-2 items-center gap-2 my-5">
          <div className="flex-1 rounded-full mx-auto mb-0">
            <Image
              src={assets.profile_pic}
              alt="photo"
              className="rounded-full w-44 sm:w-50 sm:ml-20%"
            />
          </div>
          <div className="flex-1">
            <p className="mb-10 max-w-2xl mx-auto">
              I have 15 months of commercial experience as a developer in the
              email marketing industry. I mostly worked on internal systems
              gaining experience in PHP, cURL, JavaScript, jQuery, Ajax,
              Bootstrap, HTML, CSS, SQL (MariaDB), Procedures, Events &
              Powershell. I have 6 months of commercial experience as a junior
              web developer in the medical communications industry. I created
              sites, microsites and portals from design, both from scratch and
              expanding on existing web projects.
            </p>
            <p className="mb-10 max-w-2xl mx-auto">
              I have also completed a number of example projects ranging from a
              maths game, made using JavaScript, to a food blog, powered by
              WordPress. Please see the 'Projects' page to view these and more
              examples of my work.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
