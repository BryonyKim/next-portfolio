import Image from "next/image";
import React from "react";
import { devProjectData } from "@/assets/assets";

const ProjectsDevelopment = () => {
  return (
    <div>
      <div
        id="devprojects"
        className="w-full px-[12%] py-5 scroll-mt-20 bg-grey/40 dark:bg-grey/10"
      >
        <h2 className="text-xl md:text-2xl my-3 font-Quicksand text-darkHover text-center dark:text-lightHover">
          Development Projects
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 my-10">
          {devProjectData.map(
            ({ image, title, link, description, skills }, index) => (
              <div
                key={index}
                className="border border-darkHover rounded-lg px-5 py-6 hover:shadow-darkShadow hover:bg-darkGrey/10 hover:-translate-y-1 duration-500 dark:border-lightHover dark:hover:bg-darkHover"
              >
                <a target="_blank" href={link}>
                  <Image src={image} alt="projectimage" className="w-100" />
                </a>
                <a target="_blank" href={link}>
                  <h3 className="text-2xlg my-4 text-darkHover text-center hover:text-darkGrey dark:text-grey">
                    {title}
                  </h3>
                </a>
                <p className="text-lg my-4 leading-5">{description}</p>
                <p className="text-sm text-darkGrey my-4 leading-5 dark:text-lightHover">
                  {skills}
                </p>
              </div>
            ),
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectsDevelopment;
