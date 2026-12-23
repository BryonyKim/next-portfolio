import { assets } from "@/assets/assets";
import Image from "next/image";
import React from "react";
import { education, experience } from "@/assets/assets";

const Experience = ({ isDarkMode, setIsDarkMode }) => {
  return (
    <div>
      <div
        id="experience"
        className="w-full px-[12%] py-5 scroll-mt-20 mx-auto"
      >
        <div className="w-full items-center my-7 mx-auto">
          <div className="">
            <h2 className="text-2xl md:text-3xl mb-3 font-Quicksand text-darkHover text-center dark:text-lightHover">
              Experience
            </h2>
          </div>
          <div className="py-2 px-2 flex flex-col sm:flex-row items-center">
            <a
              href="/BryonySeth_Resume.pdf"
              download
              className="group px-8 py-3 border rounded-full border-darkHover flex items-center gap-2 bg-darkGrey/10 text-darkHover hover:bg-darkHover hover:text-lightHover mx-auto dark:border-lightHover dark:text-lightHover dark:bg-darkHover dark:hover:bg-darkModeHover dark:hover:border-white/70"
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
        {/* <div className="w-full">
          <a
            href="/BryonySeth_Resume.pdf"
            download
            className="px-5 py-0 border rounded-full border-darkHover flex items-center gap-3 text-darkHover w-32"
          >
            Resume
            <Image src={assets.download_icon} alt="" className="w-6" />
          </a>
        </div> */}
        <div className="items-center justify-center py-5">
          <h5 className="text-xl md:text-2xl mb-3 font-Quicksand text-darkHover text-center dark:text-lightHover">
            Commercial Experience
          </h5>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-9 max-w-4xl mb-10 mx-auto">
            {/* cards */}
            {/* in () are the attribute titles from experience in assets.js file*/}
            {experience.map(({ title, description }, index) => (
              <li className="" key={index}>
                <h3 className="my-3 font-semibold text-darkHover px-4 dark:text-lightHover dark:font-normal dark:underline">
                  {title}
                </h3>
                <p className="text-md md:text-justify px-4">{description}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="text-center py-5">
          <h5 className="text-xl md:text-2xl my-4 font-Quicksand text-darkHover dark:text-lightHover">
            Education
          </h5>
          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mb-10 mx-auto">
            {/* in () are the attribute titles from infoList in assets.js file*/}
            {education.map(({ title, description }, index) => (
              <li
                className="rounded-xl p-6 border-[0.5px] border-darkHover rounded-xl hover:shadow-darkShadow dark:border-lightHover dark:hover:shadow-lightShadow"
                key={index}
              >
                <h3 className="mb-3 font-semibold text-darkHover dark:text-lightHover dark:font-normal dark:underline">
                  {title}
                </h3>
                <p className="text-sm">{description}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="px-4 py-5 md:px-10">
          <h5 className="text-xl md:text-2xl my-4 font-Quicksand text-darkHover text-center dark:border-lightHover dark:text-lightHover">
            Soft Skills
          </h5>
          <p className="text-md md:px-10">
            I have experience working in office roles, which gave me the
            opportunity to work with clients and colleagues alike to improve my
            communication skills, develop a strong attention to detail,
            prioritise workloads to meet deadlines and become proficient in
            Microsoft Office programmes.
          </p>

          <p className="text-md md:px-10">
            I also have experience working in sales-based photography and
            customer service roles in the tourism industry, where I worked with
            colleagues and customers from diverse backgrounds and gained
            excellent team working skills.
          </p>

          <p className="text-md md:px-10">
            I have travelled extensively and both volunteered and worked
            overseas. I love working in diverse and collaborative team
            environments.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Experience;
