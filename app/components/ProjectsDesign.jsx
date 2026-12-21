import Image from "next/image";
import React from "react";
import { assets, designProjectData } from "@/assets/assets";

const ProjectsDesign = () => {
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
                className="aspect-square bg-no-repeat bg-cover bg-center rounded-lg relative group border border-darkHover rounded-lg dark:border-lightHover"
                style={{ backgroundImage: `url(${bgImage})` }}
                href={link}
              >
                {/* <a href={link}>
                  <Image src={image} alt="projectimage" className="w-100" />
                </a> */}
                <div className="flex bg-lightHover rounded-md absolute bottom-2 left-1/2 -translate-x-1/2 py-1 px-2 items-center justify-between duration-500 group-hover:bottom-3 border border-darkHover rounded-lg">
                  <a href={link}>
                    <h3 className="text my-0 text-darkHover text-center hover:text-darkGrey">
                      View
                    </h3>
                  </a>
                  <div>
                    <a href={link}>
                      <Image
                        src={assets.arrow}
                        alt="arrow"
                        className="w-5 ml-2 items-center justify-center"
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
