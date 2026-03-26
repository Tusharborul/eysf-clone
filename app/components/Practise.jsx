"use client";
import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function Navbar() {
  const [showNav, setShowNav] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const textRef = useRef(null);

  const controlNavbar = () => {
    if (typeof window !== "undefined") {
      if (window.scrollY > lastScrollY) {
        setShowNav(false);
      } else {
        setShowNav(true);
      }
      setLastScrollY(window.scrollY);
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", controlNavbar);
    return () => window.removeEventListener("scroll", controlNavbar);
  }, [lastScrollY]);

  useEffect(() => {
    if (!textRef.current) return;

    // ✅ Ensure visible at start
    gsap.set(textRef.current, { autoAlpha: 1, color: "white" });

    // ✅ Timeline for color change + fade-out
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "#heroshot",
        start: "top 80%",  // when section enters
        end: "bottom 20%", // near exit
        scrub: true,
      },
    });

    tl.to(textRef.current, { color: "black", duration: 1 }) // white → black
      .to(textRef.current, { autoAlpha: 0, duration: 1 }, ">"); // fade-out

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <div>
      {/* Navbar */}
      <div
        className={`flex justify-between items-center p-3 pl-30 pr-30 fixed w-full z-50 transition-transform duration-300 ${
          showNav ? "translate-y-0" : "-translate-y-full"
        }`}
        style={{
          backgroundColor: "rgba(0,0,0,0.3)",
          backdropFilter: "blur(5px)",
          color: "white",
          marginTop: 10,
          marginBottom: 20,
        }}
      >
        <div className="tracking-[0.6em] font-nunito" style={{ fontSize: 26 }}>
          EVYA
        </div>

        <ul className="flex gap-10">
          <li className="font-spacegrotesk text-[16px] text-white opacity-60 transition-colors duration-300 ease-in-out">
            How It Works
          </li>
          <li className="font-spacegrotesk text-[16px] text-white opacity-60 transition-colors duration-300 ease-in-out">
            For Business
          </li>
          <li className="font-spacegrotesk text-[16px] text-white opacity-60 transition-colors duration-300 ease-in-out">
            Blog
          </li>
        </ul>

        <a
          href="/reserve"
          className="font-poppins bg-blue-500 text-white px-4 py-1 rounded-3xl cursor-pointer"
        >
          Reserve Now
        </a>
      </div>

      <div
        className="bg-cover bg-center relative"
        style={{
          backgroundImage: `url("/back-img.jpg")`,
          minHeight: "100vh",
        }}
      >
        {/* ✅ Fixed Text */}
        <div className="flex items-center pl-29 h-full">
          <p
            ref={textRef}
            className="text-5xl text-center leading-tight tracking-widest fixed top-[30%] z-10"
          >
            Your health in your hands <br />
            in just 60 seconds!
          </p>
        </div>
      </div>

      {/* Dummy Content */}
      <div className="mt-0 bg-gray-100" id="heroshot">
        {/* Heroshot section here */}
      </div>

      <div style={{ height: "160px" }} />

      {/* Updated Heroshot Image Section */}
      <div
        style={{
          position: "sticky",
          bottom: -50,
          width: "800px",
          zIndex: -1,
        }}
      >
        <p
          className="text-5xl text-center flex items-center pl-29 mb-1 leading-tight tracking-widest top-[30%] z-10"
          style={{ color: "black" }}
        >
          Your health in your hands <br />
          in just 60 seconds!
        </p>

        <img
          src="heroshotimg.png"
          alt="heroshot img"
          className="w-[800px] max-w-none"
          style={{ transform: "translate(45%, 15%)", marginTop: -17 }}
        />
      </div>

      {/* Updated Paragraph Section */}
      <div
        style={{
          position: "sticky",
          bottom: "50px",
          transform: "translateX(45%)",
          zIndex: -1,
          marginBottom: "-50px",
        }}
      ></div>

      <div className="pl-30 pt-12 mb-30">
        <p className="mb-4">
          Step into the new age of wellness where monitoring <br />
          Blood Glucose is effortless!
        </p>
        <button
          className="border-0 rounded-[50px] py-1 px-1 w-[130px] 
         bg-gradient-to-r from-[#5433ff] to-[#20bdff] 
         text-white text-[16px] leading-6 font-poppins font-medium 
         cursor-pointer mr-2"
        >
          Reserved Now
        </button>
        <button
          className="border rounded-[50px] py-1 px-1 w-[140px] 
         text-black text-[16px] leading-6 font-poppins font-medium 
         cursor-pointer"
        >
          Talk to An Expert
        </button>
      </div>
    </div>
  );
}

export default Navbar;
