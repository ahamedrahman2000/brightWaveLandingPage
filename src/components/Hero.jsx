import React from "react";
import heroImg from "../assets/h2.jpg";

const Hero = () => {
  return (
   <section className="bg-gray-50 pt-28 pb-16 dark:bg-gray-900 dark:text-gray-100">

      <div className="flex md:flex-row flex-col max-w-7xl mx-auto items-center px-6">
        <div className="md:text-left space-y-6 text-center flex-1">
          <h1 className="md:text-6xl font-extrabold text-4xl dark:text-white text-gray-900 leading-tight">
            {" "}
            Grow your business with {" "}
            <span className="text-blue-600 ">BrightWave</span>{" "}
          </h1>
          <p className="md:text-xl text-lg text-gray-600 dark:text-white">
            Create a stunning landing page that converts visitors into
            customers.
          </p>
          <div className="space-x-4">
            <button className="bg-blue-600 text-white px-6 py-2 font-semibold rounded-full  hover:bg-blue-700 transition">
              Get Started
            </button>
            <button className="border dark:text-white  border-gray-600  px-6 py-2 font-semibold rounded-full  hover:bg-gray-100 transition">
              Learn More
            </button>
          </div>
        </div>
        <div className="flex justify-center mt-6 md:mt-0">
          <img src={heroImg} alt="" className="w-4/5 max-w-md" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
