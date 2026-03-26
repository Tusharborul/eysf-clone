"use client";
import React, { useRef, useState, useEffect } from "react";
import gsap from "gsap";

function SpotlightSection() {
  const videos = [
    "https://youtube.com/embed/QDAF2BZPVGE?feature=share",
    "https://youtube.com/embed/g3JUF3vI40A?feature=share",
    "https://www.youtube.com/embed/rnUapsauw2E?feature=shared",
    "https://www.youtube.com/embed/wcIsNEn9oNY?feature=shared",
    "https://www.youtube.com/embed/KXsvELJTlyk",
  ];

  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!containerRef.current) return;

    const cards = containerRef.current.querySelectorAll(".spot-card");

    const tl = gsap.timeline({ repeat: -1, defaults: { ease: "power2.inOut" } });

    cards.forEach((card, i) => {
      tl.fromTo(
        containerRef.current,
        { x: -i * card.offsetWidth },
        {
          x: -(i + 1) * card.offsetWidth,
          duration: 2,
          onStart: () => setActiveIndex(i),
        },
        "+=1.5"
      );
    });

    return () => tl.kill();
  }, []);

  const scrollToIndex = (index) => {
    if (containerRef.current) {
      const cardWidth = containerRef.current.children[0].offsetWidth;
      gsap.to(containerRef.current, {
        x: -cardWidth * index,
        duration: 1,
        ease: "power2.inOut",
        onComplete: () => setActiveIndex(index),
      });
    }
  };

  return (
    <div className="w-full flex flex-col items-center overflow-hidden">
      <h1 className="font-['Space_Grotesk'] text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-[64px] font-normal leading-tight text-center pb-[2%] pt-[4%] text-black">
        In the spotlight
      </h1>

      {/* GSAP Animated Row */}
      <div ref={containerRef} className="flex w-full">
        {videos.map((src, index) => (
          <div
            key={index}
            className="spot-card flex-shrink-0 px-2 sm:px-3 lg:px-4"
            // Responsive max width per card
          >
            <div
              className="
                rounded-lg overflow-hidden shadow-lg
                w-[250px] h-[360px]   /* mobile */
                sm:w-[300px] sm:h-[420px] 
                md:w-[350px] md:h-[480px] 
                lg:w-[390px] lg:h-[540px] 
                xl:w-[420px] xl:h-[580px] 
                2xl:w-[460px] 2xl:h-[620px]
              "
            >
              <iframe
                src={src}
                title={`video-${index}`}
                frameBorder="0"
                allowFullScreen
                className="w-full h-full"
              ></iframe>
            </div>
          </div>
        ))}
      </div>

      {/* Dots Navigation */}
      <div className="flex justify-center mt-4 mb-10 space-x-2">
        {videos.map((_, index) => (
          <button
            key={index}
            onClick={() => scrollToIndex(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              activeIndex === index ? "bg-purple-600 w-6" : "bg-gray-400"
            }`}
          ></button>
        ))}
      </div>
    </div>
  );
}

export default SpotlightSection;
