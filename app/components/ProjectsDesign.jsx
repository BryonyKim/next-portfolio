import Image from "next/image";
import React from "react";
import { assets, designProjectData } from "@/assets/assets";

const ProjectsDesign = ({ isDarkMode, setIsDarkMode }) => {
  return (
    <div>
      <div id="designprojects" className="w-full px-[12%] py-5 scroll-mt-20">
        <h2 className="text-xl md:text-2xl my-3 font-Quicksand text-darkHover text-center dark:text-lightHover">
          Design Projects
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 my-10">
          {designProjectData.map(
            ({ bgImage, title, link, description, skills }, index) => (
              //   border border-darkHover rounded-lg px-5 py-6 hover:shadow-darkShadow hover:bg-lightHover hover:-translate-y-1 duration-500
              <div
                key={index}
                className="aspect-square bg-no-repeat bg-cover bg-center rounded-lg relative border border-darkHover rounded-lg dark:border-lightHover"
                style={{ backgroundImage: `url(${bgImage})` }}
                href={link}
              >
                {/* <a href={link}>
                  <Image src={image} alt="projectimage" className="w-100" />
                </a> */}
                <div className="group rounded-full flex mx-auto text-semiBold text-darkHover bg-grey absolute bottom-2 left-1/2 -translate-x-1/2 py-3 px-8 items-center justify-between border border-darkHover-500 hover:bg-darkHover hover:text-grey dark:bg-darkHover dark:text-grey dark:hover:bg-darkModeHover dark:hover:border-white">
                  <a target="_blank" href={link}>
                    <h3 className="font-Ovo my-0 text-center">View</h3>
                  </a>
                  <div className="">
                    <a target="_blank" href={link}>
                      <Image
                        src={isDarkMode ? assets.arrow_white : assets.arrow}
                        alt="arrow"
                        className="w-5 ml-2 items-center justify-center block group-hover:hidden"
                      />
                      <Image
                        src={assets.arrow_white}
                        alt="arrow"
                        className="w-5 ml-2 items-center justify-center hidden group-hover:block"
                      />
                    </a>
                  </div>
                  {/* <p className="text-sm my-1 leading-5">{description}</p> */}
                  {/* <p className="text-sm text-darkGrey my-4 leading-5">
                    {skills}
                  </p> */}
                </div>
              </div>
            ),
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectsDesign;
