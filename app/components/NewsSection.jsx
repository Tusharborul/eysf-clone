import React from "react";


function NewsSection() {
  return (
    <div className="w-full flex flex-col bg-black py-10">
      {/* Heading */}
      <h1 className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-['Space_Grotesk'] mb-8 text-center">
        In the news
      </h1>

      {/* Content Layout */}
      <div className="flex flex-col lg:flex-row justify-center items-center lg:items-start gap-6 lg:gap-10 px-4">
        {/* Left: Main Image */}
        <div className="relative w-full lg:w-1/2">
          <img
            src="news-section.png"
            alt="news"
            className="w-full h-[250px] sm:h-[350px] md:h-[450px] lg:h-[540px] rounded-lg object-cover"
          />
          {/* Overlay Logo */}
          <img
            src="The_Indian_Express.png"
            alt="The Indian Express"
            className="absolute top-3 sm:top-6 left-3 sm:left-6 w-28 sm:w-40 h-auto"
          />
          {/* Bottom Text */}
          <div className="absolute bottom-3 sm:bottom-6 left-3 sm:left-6 text-white w-[90%] sm:w-[80%]">
            <p className="text-lg sm:text-2xl md:text-3xl lg:text-[40px] font-medium">
              Eyva: A wellness revolution
            </p>
            <a
              href="#"
              className="inline-block mt-2 sm:mt-4 text-black font-bold bg-white rounded-full py-2 px-4 text-sm sm:text-base"
            >
              Read More
            </a>
          </div>
        </div>

        {/* Right: Small Cards */}
        <div className="flex flex-col w-full lg:w-[500px]">
          {/* Card 1 */}
          <div className="bg-white w-full rounded-lg h-auto sm:h-[167px] flex flex-col justify-around p-4 sm:p-5">
            <div className="flex justify-between items-center">
              <img
                src="finance-express1.webp"
                alt=""
                className="w-[100px] sm:w-[150px]"
              />
              <img
                src="right-arrow.webp"
                alt=""
                className="w-6 sm:w-[40px] h-6 sm:h-[40px]"
              />
            </div>
            <h2 className="font-[Poppins] text-base sm:text-lg md:text-xl lg:text-[24px] font-normal leading-snug text-left mt-2">
              BLUESEMI: Your health in your hands in just a minute
            </h2>
          </div>

          {/* Card 2 */}
          <div className="bg-white w-full rounded-lg mt-4 sm:mt-5 h-auto sm:h-[167px] flex flex-col justify-around p-8 sm:p-5">
            <div className="flex justify-between items-center">
              <img
                src="Business-standard2.png"
                alt=""
                className="h-[15px] sm:h-[20px]"
              />
              <img
                src="right-arrow.webp"
                alt=""
                className="w-6 sm:w-[40px] h-6 sm:h-[40px]"
              />
            </div>
            <h2 className="font-[Poppins] text-base sm:text-lg md:text-xl lg:text-[24px] font-normal leading-snug text-left mt-2">
              BLUESEMI: Your health in your hands in just a minute
            </h2>
          </div>

          {/* Card 3 */}
          <div className="bg-white w-full rounded-lg mt-4 sm:mt-5 h-auto sm:h-[167px] flex flex-col justify-around p-4 sm:p-5">
            <div className="flex justify-between items-center">
              <img
                src="outlook-business3.svg"
                alt=""
                className="w-[100px] sm:w-[150px]"
              />
              <img
                src="right-arrow.webp"
                alt=""
                className="w-6 sm:w-[40px] h-6 sm:h-[40px]"
              />
            </div>
            <h2 className="font-[Poppins] text-base sm:text-lg md:text-xl lg:text-[24px] font-normal leading-snug text-left mt-2">
              BLUESEMI: Your health in your hands in just a minute
            </h2>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NewsSection;
