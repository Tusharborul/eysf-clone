"use client";
import React, { useState, useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

function Navbar() {
  const [showNav, setShowNav] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const sceneRef = useRef(null);
  const firstSectionRef = useRef(null);
  const secondSectionRef = useRef(null);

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

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (!sceneRef.current || !firstSectionRef.current || !secondSectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(firstSectionRef.current, {
        yPercent: -100,
        ease: "none",
        scrollTrigger: {
          trigger: sceneRef.current,
          start: "top top",
          end: "+=100%",
          scrub: true,
          pin: firstSectionRef.current,
          pinSpacing: false,
          anticipatePin: 1,
        },
      });

      ScrollTrigger.create({
        trigger: sceneRef.current,
        start: "top top",
        end: "+=100%",
        pin: secondSectionRef.current,
        pinSpacing: false,
        anticipatePin: 1,
      });
    }, sceneRef);

    return () => ctx.revert();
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
        <div className="font-nunito text-white text-[32px] font-semibold tracking-[10px] leading-[40px] text-center">
          EYVA
        </div>

        <ul className="flex gap-10">
          <li className=" text-[16px] text-white opacity-60 transition-colors duration-300 ease-in-out" style={{fontFamily:"Space Grotesk"}}>
            How it works 
          </li>
          <li className="text-[16px] text-white opacity-60 transition-colors duration-300 ease-in-out" style={{fontFamily:"Space Grotesk"}}>
            For Business
          </li>
          <li className="text-[16px] text-white opacity-60 transition-colors duration-300 ease-in-out" style={{fontFamily:"Space Grotesk"}}  >
            Blog
          </li>
        </ul>

        <a
          href="/reserve"
          className="inline-flex items-center justify-center"
          style={{
            border: "none",
            borderRadius: "50px",
            padding: "8px 0",
            width: "135px",
            background: "linear-gradient(to right, #5433ff, #20bdff)",
            color: "#fff",
            fontSize: "16px",
            lineHeight: "24px",
            fontWeight: 500,
            fontFamily: "Poppins",
            transition: "background .3s ease-in-out, color .3s ease-in-out",
            cursor: "pointer",
            textWrap: "nowrap",
          }}
        >
          Reserve Now
        </a>
      </div>
      <div ref={sceneRef} className="relative min-h-[200vh]">
      {/* first section */}
      <div
        ref={firstSectionRef}
        data-bg='url("/back-img.jpg")'
        className="scrolling-bg fadeInUp-animation-headerSection relative z-20 h-screen bg-cover bg-center"
        style={{
          backgroundImage: `url("/back-img.jpg")`,
        }}
      >
        <div className="scrolling-content-sticky-bg h-screen">
          <div className="scrolling-overall-container mx-auto flex h-full w-full  flex-col justify-between px-6 pb-12 pt-32 md:px-12 lg:px-20">
            <div>
              <div className="scrolling-title hidden font-spacegrotesk text-4xl leading-tight tracking-wide text-white md:block lg:text-6xl pl-10" style={{fontFamily:'Space Grotesk'}}>
                Your wellness in your hands <br />
                in just 60 seconds!
              </div>
              <div className="scrolling-title-responsive block font-spacegrotesk text-4xl leading-tight tracking-wide text-white md:hidden">
                Your wellness in <br />
                your hands in just <br />
                60 seconds!
              </div>
            </div>

            <div className="scrolling-bottom-content w-full pl-10">
              <div className="scrolling-text hidden text-lg text-white/90 md:block" style={{fontFamily:"Poppins", lineHeight:"23px", fontSize:"15px"}}>
                Step into the new age of wellness
                <br/> where tracking is effortless!
              </div>
              <div className="scrolling-btn-section mt-6 flex flex-wrap gap-3">
                <a
                  href="https://book.eyva.io/"
                  className="scrolling-header-button scrolling-header-bottom-button inline-flex items-center justify-center"
                  style={{
                    border: "none",
                    borderRadius: "50px",
                    padding: "6px",
                    minWidth: "140px",
                    width: "auto",
                    background: "linear-gradient(to right, #5433ff, #20bdff)",
                    color: "#fff",
                    fontSize: "16px",
                    lineHeight: "22px",
                    fontWeight: 500,
                    fontFamily: "Poppins",
                    cursor: "pointer",
                  }}
                >
                  Reserve Now
                </a>
                <a
                  href="https://wa.me/+917032342929"
                  target="_blank"
                  rel="noreferrer"
                  className="scrolling-header-button scrolling-header-bottom-button scrolling-secondary-bottom-button inline-flex items-center justify-center rounded-[50px]"
                  style={{
                    cursor: "pointer",
                    background: "transparent",
                    border: "1px solid #a6a6a6",
                    padding: "6px",
                    minWidth: "140px",
                    width: "auto",
                    color: "#fff",
                    fontFamily: "Poppins",
                    fontSize: "16px",
                    lineHeight: "22px",
                    fontWeight: 500,
                  }}
                >
                  Talk to an expert
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* second section */}
      <div ref={secondSectionRef} className="absolute w-full inset-0 z-10 h-screen bg-white !text-[#333] px-6 pb-12 pt-22 md:px-12 lg:px-20">
        <p
          className="text-5xl text-start flex items-center  mb-1 leading-tight tracking-widest top-[30%] z-10 !text-[#333] pl-10" style={{fontFamily:'Space Grotesk'}}
        >
           Your wellness in your hands <br />
          in just 60 seconds!
        </p>

        <img
          src="heroshotimg.png"
          alt="heroshot img"
          className="w-[80%] max-w-none"
          style={{ transform: "translate(50%, 15%)", marginTop: -45 }}
        />
         <div className="scrolling-bottom-content w-full pl-10">
              <div className="scrolling-text hidden text-lg text-black md:block" style={{fontFamily:"Poppins", lineHeight:"23px", fontSize:"15px"}}>
                Step into the new age of wellness 
                <br/>
                where tracking is effortless!
              </div>

        <div className="scrolling-btn-section mt-6 flex flex-wrap gap-3">
                <a
                  href="https://book.eyva.io/"
                  className="scrolling-header-button scrolling-header-bottom-button inline-flex items-center justify-center"
                  style={{
                    border: "none",
                    borderRadius: "50px",
                    padding: "6px",
                    minWidth: "140px",
                    width: "auto",
                    background: "linear-gradient(to right, #5433ff, #20bdff)",
                    color: "#fff",
                    fontSize: "16px",
                    lineHeight: "22px",
                    fontWeight: 500,
                    fontFamily: "Poppins",
                    cursor: "pointer",
                  }}
                  >
                  Reserve Now
                </a>
                <a
                  href="https://wa.me/+917032342929"
                  target="_blank"
                  rel="noreferrer"
                  className="scrolling-header-button scrolling-header-bottom-button scrolling-secondary-bottom-button inline-flex items-center justify-center rounded-[50px]"
                  style={{
                    cursor: "pointer",
                    background: "transparent",
                    border: "1px solid #a6a6a6",
                    padding: "6px",
                    minWidth: "140px",
                    width: "auto",
                    color: "#333",
                    fontFamily: "Poppins",
                    fontSize: "16px",
                    lineHeight: "22px",
                    fontWeight: 500,
                  }}
                  >
                  Talk to an expert
                </a>
              </div>
              </div>
      </div>
      </div>

    </div>
  );
}

export default Navbar;
