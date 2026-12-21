import React, { useState } from "react";
import { assets } from "@/assets/assets";
import Image from "next/image";

const Contact = () => {
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "421f2c7e-0e63-448f-b129-a6940da9de92");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };

  return (
    <div
      id="contact"
      className="w-full px-[12%] py-5 scroll-mt-20 mx-auto bg-grey bg-[length:90%_auto] dark:bg-darkTheme dark:border-t dark:border-lightHover"
    >
      <div className="w-full items-center my-5 mx-auto">
        <div className="text-center">
          <h2 className="text-2xl md:text-3xl mb-3 font-Quicksand text-darkHover text-center dark:text-lightHover">
            Contact Me
          </h2>

          <form
            onSubmit={onSubmit}
            className="text-center max-w-2xl mx-auto mt-5 mb-12 font-Ovo"
          >
            <div className="grid grid-cols-auto gap-6 mt-10 mb-8">
              <input
                type="text"
                placeholder="Enter your name"
                required
                className="flex-1 p-3 outline-none border-[0.5px] border-gray-400 rounded-md bg-white"
                name="name"
              />
              <input
                type="email"
                placeholder="Enter your email"
                required
                className="flex-1 p-3 outline-none border-[0.5px] border-gray-400 rounded-md bg-white"
                name="email"
              />
            </div>
            <textarea
              rows="6"
              placeholder="enter your message"
              required
              className="w-full p-4 outline-none border-[0.5px] border-gray-400 rounded-md bg-white mb-6"
              name="message"
            ></textarea>
            <p className="mt-4">{result}</p>
            <button
              type="submit"
              className="py-3 px-8 w-max flex items-center justify-between gap-2 border rounded-full border-darkHover text-darkHover rounded-full mx-auto hover:bg-darkHover hover:text-lightHover duration-500 dark:border-lightHover dark:text-lightHover"
            >
              submit now{" "}
              <Image src={assets.arrow} alt="" className="w-4"></Image>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
