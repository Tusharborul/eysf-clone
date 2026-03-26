"use client";
import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

function GetAppSection() {
  const headingRef = useRef(null);

  useLayoutEffect(() => {
    if (!headingRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    const tween = gsap.fromTo(
      headingRef.current,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: headingRef.current,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      }
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <div
      className="
        w-full relative 
        px-6 sm:px-10 md:px-16 lg:px-[70px] 
        py-10 sm:py-12 lg:py-[40px] 
        bg-[linear-gradient(180deg,#000428,#250048_55.21%,#0c0040),linear-gradient(0deg,#1a1a1a,#1a1a1a)]
        bg-blend-normal
      "
    >
      {/* Top butterflies */}
      <div className="flex justify-between items-center mb-6 sm:mb-8">
        <img
          src="butterfly-img1.webp"
          alt="butterfly"
          className="w-12 sm:w-16 md:w-20 lg:w-auto"
        />
        <img
          src="butterfly-img2.webp"
          alt="butterfly"
          className="w-12 sm:w-16 md:w-20 lg:w-auto"
        />
      </div>

      {/* Content row */}
      <div className="flex flex-col lg:flex-row justify-between items-center lg:items-start gap-6">
        {/* Left heading */}
        <h1
          ref={headingRef}
          className="
            font-spacegrotesk
            text-[64px] font-normal leading-[72px] tracking-[-0.03em]
            w-[393px]
            text-white
            text-center lg:text-left
            whitespace-normal
          "
        >
          Get EYVA App
        </h1>

        {/* Right content */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left font-poppins text-[20px] font-normal leading-[28px] gap-[25px]">
          <div className="flex">
             <p
            className="
              text-white 
              w-full sm:w-[90%] md:w-[500px]
            "
          >
            Download our mobile app and step into a magical realm at your
            fingertips. Explore, unwind, and experience the wonders of Anthea
            with just a tap!
           
          </p>
           <img
              src="butterfly-img1.webp"
              alt=""
              className="inline-block w-8 sm:w-10 md:w-12 lg:w-auto ml-2"
            />
          </div>
         

          {/* Store buttons */}
          <div className="flex flex-wrap justify-center lg:justify-start gap-4 mt-0">
            <img
              src="appstore-img.webp"
              alt="appstore"
              className="w-[110px] sm:w-[120px] md:w-[140px] h-[40px] sm:h-[45px] md:h-[50px]"
            />
            <img
              src="playstore-img.webp"
              alt="playstore"
              className="w-[120px] sm:w-[130px] md:w-[150px] h-[40px] sm:h-[45px] md:h-[50px]"
            />
            <img
              src="Flower.webp"
              alt=""
              className="w-[140px] mb-[-40px] sm:w-[160px] md:w-[200px] h-[90px] sm:h-[110px] md:h-[132px]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default GetAppSection;
