import React from "react";

const About = () => {
  return (
    <section id="about" className="flex flex-col lg:flex-row">
      <div className="w-full lg:w-1/2 lg:h-150 px-5 lg:pl-30 pt-30 pb-10 lg:pt-38 ">
        <h1 className="text-center lg:text-start text-5xl text-[#004AAD] dark:text-white pb-5 lg:pl-5 font-extrabold border-b-9 lg:border-b-0 lg:border-l-9 border-[#00AAFF]">
          About RailOne
        </h1>
        <p className="text-lg text-center lg:text-start font-gray-300 mt-10 dark:text-gray-400">
          RailOne is a one stop solution for all public facing services of
          Indian Railways. The App is designed, hosted and maintained by CRIS
          (Centre for Railway Information Systems). it brings together all
          essential railway services — from booking tickets to tracking live
          train statuses — under one seamless platform..
        </p>
        <p className="text-lg text-center lg:text-start font-gray-300 mt-8 dark:text-gray-400">
          Built with reliability, speed, and simplicity in mind, RailOne
          empowers passengers to manage their journey efficiently and enjoy a
          stress-free travel experience.
        </p>
      </div>

      <div className="w-full px-5 pb-10 lg:w-1/2 lg:h-150 flex justify-center items-center">
        <iframe
        className="rounded-3xl w-full h-50 lg:w-140 lg:h-80"
          width="560"
          height="315"
          src="https://www.youtube.com/embed/jEmivQO8i_4?si=qk-l1G0Z8NJ7kb7K"
          title="YouTube video player"
          frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen
        ></iframe>
      </div>
    </section>
  );
};

export default About;
