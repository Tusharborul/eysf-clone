"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import React, { useLayoutEffect, useRef } from "react";

function WelcomeSection() {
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
    <div className="bg-[linear-gradient(180deg,#000428,#250048_55.21%,#0c0040)]  min-h-screen relative">
      {/* Heading */}
      <div className="mb-20">
        <h1 ref={headingRef} className="text-[64px] font-[400] font-['Space_Grotesk'] text-white text-center m-0 pt-20">
          Welcome to{" "}
          <span className="text-[64px] font-[400] font-['Space_Grotesk'] text-white [text-shadow:0px_0px_20px_white]">
            Anthea Realm
          </span>
        </h1>
        <p className="text-center text-white font-poppins text-[16px] leading-[24px] mt-3">
          Step into the new age of wellness where tracking is effortless!
        </p>
      </div>

      {/* Hands + Console */}
      <div className="relative h-[500px] mt-50">

        {/* Mobile overlay */}
        <div className="absolute top-[20%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[350px] opacity-100 flex flex-col justify-center">
          <img src="mobile.png" alt="mobile" className="w-full" />

        <a
  className="rounded-[50px]   text-center w-[170px] ml-[80px]  py-2 text-white cursor-pointer mt-30"
  style={{
    background: "linear-gradient(214.02deg,#b75cff 6.04%,#671ae4 92.95%)",
    border: "none",
  }}
>
  Explore EVYA app
</a>
         
        </div>

      </div>
          
    <div className="flex justify-center items-center flex-col ">
        <img src="8-img.webp" alt="8img" className="w-[130px] mt-20"/>
        <h1 className="text-6xl text-white mt-8 font-spacegrotesk">Ask Eyva AI anything</h1>
        <div className="flex gap-4 mt-8 ">
          <div className="flex flex-col ">

          <h4 className="bg-white/20 p-2 rounded w-[397px] cursor-pointer font-normal text-white mb-4 font-poppins"> 🫁 How can I support my respiratory wellness after a lifestyle change? </h4>
          <h4 className="bg-white/20 p-2 rounded w-[397px] cursor-pointer font-normal text-white font-poppins" > ⚡ What does it mean to improve my metabolic balance? </h4>
             </div>

          <div>
            <h4 className="bg-white/20 p-2 rounded w-[397px] cursor-pointer font-normal text-white mb-4 font-poppins"> 📈 What should I focus on - one score or overall trends? </h4>
            <h4 className="bg-white/20 p-2 rounded w-[397px] cursor-pointer font-normal text-white font-poppins"> 🏃 What should I focus on - one score or overall trends?</h4>
          </div>
          
        </div>

       <div className="relative">
  <h3 className="bg-white/20 p-2 rounded font-poppins w-[850px] cursor-pointer font-normal text-white mt-50 mb-25 flex items-center justify-between">
    🏃 How much should I run daily?
    <img src="ai-ans-arrow.svg" alt="arrow" className="ml-2" />
  </h3>
</div>
         
      </div>

    </div>
  );
}

export default WelcomeSection;
