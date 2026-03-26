"use client";
import React, { useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

function CtaSlider() {
  const containerRef = useRef(null);
  const headingRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const tlRef = useRef(null);

  const cards = [
    { id: 1, img: "card1-main.webp", sub: "card1-sub.svg", title: "Take a scan", desc: "Start your day with a quick, painless scan...", insight: "Your blood glucose is slightly elevated..." },
    { id: 2, img: "card2-main.svg", sub: "card2-aub.svg", title: "Understand Your Metabolic Health", desc: "Find out whether your body is burning fat...", insight: "Your blood pressure looks great today!" },
    { id: 3, img: "card3-main.webp", sub: "card3-sub.svg", title: "Get the guidance that matters", desc: "Receive actionable, AI-driven recommendations...", insight: "Your body seems to be working a little harder today..." },
    { id: 4, img: "card4-main.jpg", sub: "card4-sub.svg", title: "Stay Ahead of Health Risks", desc: "Keep an eye on critical markers...", insight: "Your heart is in great shape today!" },
    { id: 5, img: "card5-main.webp", sub: "card3-sub.svg", title: "Track and Improve Your Fitness", desc: "Know how your body responds to workouts...", insight: "Your heart is in great shape today!" },
  ];

  const totalCards = cards.length;

  useEffect(() => {
    if (!containerRef.current) return;

    const cardsEl = gsap.utils.toArray(".cta-card");

    // Kill any previous timeline
    if (tlRef.current) tlRef.current.kill();

    const tl = gsap.timeline({ repeat: -1 });

    cardsEl.forEach((card, i) => {
      tl.to(containerRef.current, {
        x: -i * (card.offsetWidth + 24), // move container left by card width + gap
        duration: 1,
        ease: "power2.inOut",
        onStart: () => setActiveIndex(i),
      }).to({}, { duration: 2 }); // pause before moving
    });

    tlRef.current = tl;

    return () => {
      if (tl) tl.kill();
    };
  }, [cards.length]);

  useEffect(() => {
    if (!headingRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    const headingTween = gsap.fromTo(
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
      headingTween.scrollTrigger?.kill();
      headingTween.kill();
    };
  }, []);

  return (
    <div className="bg-[#f5f5f5] text-black">
      {/* Heading */}
      <div>
        <h1
          ref={headingRef}
          className="font-spacegrotesk"
          style={{
            boxSizing: "border-box",
            fontSize: "60px",
            fontFamily: "Space Grotesk",
            fontWeight: 400,
            lineHeight: "72px",
            letterSpacing: "-0.03em",
            textAlign: "center",
            paddingBottom: "3%",
            paddingTop: "3%",
          }}
        >
           Your Companion for Proactive Wellness 
        </h1>
      </div>

      {/* ✅ Auto GSAP slider */}
      <div className="overflow-hidden px-4 sm:px-6 relative w-full">
        <div ref={containerRef} className="flex relative w-full">
          {cards.map((card) => (
            <div
              key={card.id}
              className="cta-card bg-white border border-gray-300 rounded-lg flex-shrink-0 flex flex-col 
                         w-[240px] sm:w-[300px] md:w-[340px] lg:w-[390px] xl:w-[440px] 2xl:w-[500px] mx-3"
            >
              <div className="relative">
                <img
                  src={card.img}
                  alt=""
                  className="rounded-lg object-cover 
                             h-[220px] sm:h-[260px] md:h-[320px] lg:h-[400px] xl:h-[450px] 2xl:h-[500px] 
                             w-full"
                />
                <div className="absolute inset-0 p-3 sm:p-4 flex flex-col justify-between">
                  <p className="text-amber-50 text-xs sm:text-sm md:text-base">6:00AM</p>
                  <img
                    src={card.sub}
                    alt=""
                    className="absolute left-[18%] sm:left-[22%] md:left-[24%] bottom-[25%] sm:bottom-[28%] md:bottom-[30%]"
                  />
                  <p className="text-amber-50 bg-[#868481] rounded-[10px] 
                                p-[6px] sm:p-[8px] md:p-[10px] 
                                text-[8px] sm:text-[10px] md:text-xs 
                                absolute bottom-[2%] left-[2%] 
                                w-[180px] sm:w-[240px] md:w-[280px] lg:w-[315px] xl:w-[350px] 2xl:w-[400px]">
                    Insight <br />
                    {card.insight}
                  </p>
                </div>
              </div>
              <div className="p-5 h-[228px] flex flex-col justify-between text-[#333]">
              <h2 className="font-spacegrotesk 
                             text-lg sm:text-xl md:text-2xl lg:text-[40px] 
                             font-normal leading-snug lg:leading-[48px] tracking-[-0.03em] text-left pl-2 mt-2">
                {card.title}
              </h2>
              <p className="pl-2 font-poppins text-xs sm:text-sm md:text-base lg:text-lg">
                {card.desc}
              </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ✅ Dots for each card */}
      <div className="flex justify-center  space-x-2 py-10">
        {[...Array(totalCards)].map((_, index) => (
          <button
            key={index}
            className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all ${
              activeIndex === index ? "bg-gray-800 scale-110" : "bg-gray-400"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export default CtaSlider;
