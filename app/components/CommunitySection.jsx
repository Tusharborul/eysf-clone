"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import React, { useLayoutEffect, useRef } from "react";

function CommunitySection() {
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
    <div className="w-full bg-[#1a1a1a] h-100">
      <div
        className="
          relative flex  w-full
          bg-no-repeat bg-cover bg-[#1a1a1a]
          h-full
        "
        style={{ backgroundImage: "url('comunity-bg.webp')" }}
      >
        <div className="w-full flex flex-col items-center gap-8 lg:flex-row lg:items-center lg:justify-between px-6 sm:px-10 md:px-16 lg:px-[140px]">
          {/* Left: Title */}
          <h1
            ref={headingRef}
            className="
              font-spacegrotesk
              text-[64px] font-normal leading-[72px] tracking-[-0.03em]
              text-white
              w-full lg:w-[595px]
              text-center lg:text-left
              whitespace-normal
            "
            style={{
              color: "#fff",
              boxSizing: "border-box",
              fontFamily: "Space Grotesk",
              fontWeight: 400,
              lineHeight: "72px",
              letterSpacing: "-0.03em",
              textAlign: "left",
              fontSize: "54px",
              textWrap: "nowrap",
              width: "auto",
            }}
          >
            Join the EYVA family
          </h1>

          {/* Right: Description + Button */}
          <div
            className="flex flex-col items-center gap-6 text-center lg:items-start lg:text-left"
          >
            <p className="font-poppins text-[20px] font-normal leading-[28px] text-white w-full lg:w-[497px]">
              Subscribe to our special letter and join the community!
            </p>
            <a
              href="#"
              className="
                inline-flex items-center justify-center
                rounded-full bg-white
                px-8 py-3
                font-poppins text-[16px] font-semibold leading-[24px]
                text-[#505050]
                whitespace-nowrap cursor-pointer border-0
              "
            >
              Join the community
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CommunitySection;
