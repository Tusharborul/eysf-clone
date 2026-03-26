"use client"; // if you are using Next.js
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import React, { useLayoutEffect, useRef } from "react";

function ImageSection() {
  const titleRef = useRef(null);
  const imageRef = useRef(null);

  useLayoutEffect(() => {
    if (!titleRef.current || !imageRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    const tween = gsap.fromTo(
      titleRef.current,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      }
    );

    const imageTween = gsap.fromTo(
      imageRef.current,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: imageRef.current,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      }
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
      imageTween.scrollTrigger?.kill();
      imageTween.kill();
    };
  }, []);

  return (
    <div className="bg-white text-black">
      <div className="flex flex-col justify-center items-center pt-20">
        <img
          ref={imageRef}
          src="heroshottwo.webp"
          alt="heroshotimg"
          width="85%"
          className="rounded-lg"
        />
      </div>

      <div className="pt-10 px-10 pb-20 text-center" ref={titleRef}>
        <h1
          
          className="font-spacegrotesk"
          style={{
            boxSizing: "border-box",
            textWrap: "nowrap",
            width: "100%",
            letterSpacing: "-0.03em",
            fontFamily: "Space Grotesk",
            fontSize: "64px",
            fontWeight: 400,
            lineHeight: "72px",
            textAlign: "center",
          }}
        >
          Revolutionise family wellness
        </h1>
        <h2
          className="font-spacegrotesk"
          style={{
            color: "#333",
            fontFamily: "Space Grotesk",
            fontSize: "64px",
            lineHeight: "72px",
            textAlign: "center",
            boxSizing: "border-box",
            textWrap: "nowrap",
            width: "100%",
            fontWeight: 700,
            letterSpacing: "-0.03em",
          }}
        >
          1 Eyva / 4 people
        </h2>
        <p
          className="font-poppins"
          style={{
            textAlign: "center",
            display: "block",
            marginBlockStart: "1em",
            marginBlockEnd: "1em",
            marginInlineStart: "0px",
            marginInlineEnd: "0px",
            unicodeBidi: "isolate",
            boxSizing: "border-box",
            fontFamily: "Poppins",
            fontSize: "20px",
            fontWeight: 400,
            lineHeight: "28px",
            textWrap: "wrap",
            paddingTop: "16px",
            paddingBottom: "40px",
            marginTop: "0",
            color: "#333",
          }}
        >
          One EYVA, endless care – delivering real-time health insights for your whole family.
        </p>
      </div>
    </div>
  );
}

export default ImageSection;
