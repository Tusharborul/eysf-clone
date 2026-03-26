"use client";
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function CtaSection() {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const wellnessTitleRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    
    const textBlock = el.querySelector(".text-block");
    const imageSection = el.querySelector(".image-section");
    const nextSection = el.querySelector(".next-section");

    // Pin heading + paragraph at 50% of the viewport
    const textPin = ScrollTrigger.create({
      trigger: textBlock,
      start: "top 40%",             // Pins when the top of the text block reaches 50% down the screen
      endTrigger: imageSection,     // Unpins when the image section scrolls past
      end: "bottom 68%",            
      pin: true,
      pinSpacing: false,            // Keeps layout from adding extra blank space
    });

    // Pin the image section so the next-section (6 vitals) scrolls up behind it.
    const imagePin = ScrollTrigger.create({
      trigger: imageSection,
      start: "top 25%",
      endTrigger: nextSection,
      end: "bottom 170%",
      pin: true,
      pinSpacing: false,
    });

    // Image starts bigger and shrinks to original size at the sticky/original position.
    gsap.set(imageRef.current, { scale: 2, transformOrigin: "center top" });
    const imageScaleTween = gsap.to(imageRef.current, {
      scale: 1,
      ease: "none",
      scrollTrigger: {
        trigger: imageSection,
        start: "top 80%",
        end: "top 25%",
        scrub: true,
      },
    });

    const wellnessTitleTween = gsap.fromTo(
      wellnessTitleRef.current,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: wellnessTitleRef.current,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      }
    );

    return () => {
      textPin.kill();
      imagePin.kill();
      if (imageScaleTween.scrollTrigger) imageScaleTween.scrollTrigger.kill();
      imageScaleTween.kill();
      if (wellnessTitleTween.scrollTrigger) wellnessTitleTween.scrollTrigger.kill();
      wellnessTitleTween.kill();
    };
  }, []);

  return ( <>
  <div style={{height:"150px", backgroundColor: "#110c0c"}}>

  </div>
    <div
      ref={sectionRef}
      className="bg-[#110c0c] text-white flex justify-center items-center flex-col pt-50 gap-6"
    >
    <div className="max-w-3xl text-center h-[380px] text-block">
      <h1 className="mb-4 font-spacegrotesk text-[64px] font-normal leading-[72px] tracking-[-0.03em]" style={{fontFamily:"Space Grotesk,sans-serif"}}>A breakthrough product</h1>
  <p className="sm:text-[16px]" style={{fontFamily:"Poppins"}}>
    No needles, no discomfort – just effortless, non-invasive monitoring
    at your fingertips.
  </p>
</div>


     <div className="relative w-full h-[80vh] flex justify-center items-start image-section z-20">
  <div className="relative h-[120vh]" ref={imageRef}>
    <img
      src="heroshotimg-removebg-preview.png"
      alt="Heroshot Image"
      className="mt-15"
      width={850}
    />
  </div>
</div>
     <div className="next-section relative z-10 w-full">
       <div
         className="mx-auto w-full max-w-[1200px]"
         style={{
           translate: "none",
           rotate: "none",
           scale: "none",
           transform: "translate(0px, 0px)",
           opacity: 1,
         }}
       >
         <h3 ref={wellnessTitleRef} className="m-0 text-center font-spacegrotesk text-[64px] font-normal leading-[72px] tracking-[-0.03em] text-white" style={{fontFamily:"Space Grotesk"}}>
           6 Wellness Indicators in 60 seconds
         </h3>

         <div className="mt-10 flex flex-col gap-6 lg:flex-row lg:justify-between">
           {/* Metabolic Score */}
           <div className="flex flex-col gap-4">
             <h4 className="m-0 font-spacegrotesk text-[24px] font-normal leading-[32px] text-white">
               Metabolic Score
             </h4>
             <div className="flex flex-col gap-6">
               <div className="w-[392px] flex justify-center items-start gap-4 bg-[#0006] p-4 border border-transparent rounded-lg box-border flex-none">
                 <div className="shrink-0">
                   <img src="img1.png" alt="" className="h-[52px] w-[52px] object-contain" />
                 </div>
                 <div className="flex flex-col gap-2">
                   <h3 className="m-0 font-spacegrotesk text-[20px] font-normal leading-[24px] text-white">
                     Glucose Trends
                   </h3>
                   <p className="m-0 font-poppins text-[16px] font-normal leading-[24px] text-[#9d9d9d]">
                     Understand your glucose patterns over time and how daily habits like meals, sleep, and activity influence your metabolic wellness.
                   </p>
                 </div>
               </div>

               <div className="w-[392px] flex justify-center items-start gap-4 bg-[#0006] p-4 border border-transparent rounded-lg box-border flex-none">
                 <div className="shrink-0">
                   <img src="img4.png" alt="" className="h-[52px] w-[52px] object-contain" />
                 </div>
                 <div className="flex flex-col gap-2">
                   <h3 className="m-0 font-spacegrotesk text-[20px] font-normal leading-[24px] text-white">
                     HbA1c*
                   </h3>
                   <p className="m-0 font-poppins text-[16px] font-normal leading-[24px] text-[#9d9d9d]">
                     View long-term glucose trend patterns based on user-provided inputs and lifestyle context to support metabolic wellness awareness.
                   </p>
                 </div>
               </div>
             </div>
           </div>

           {/* Respiratory Score */}
           <div className="flex flex-col gap-4">
             <h4 className="m-0 font-spacegrotesk text-[24px] font-normal leading-[32px] text-white">
               Respiratory Score
             </h4>
             <div className="w-[392px] flex justify-center items-start gap-4 bg-[#0006] p-4 border border-transparent rounded-lg box-border flex-none">
               <div className="shrink-0">
                 <img src="img2.png" alt="" className="h-[52px] w-[52px] object-contain" />
               </div>
               <div className="flex flex-col gap-2">
                 <h3 className="m-0 font-spacegrotesk text-[20px] font-normal leading-[24px] text-white">
                   Oxygen
                 </h3>
                 <p className="m-0 font-poppins text-[16px] font-normal leading-[24px] text-[#9d9d9d]">
                   Understand your oxygen-level trends and how your body responds to rest, movement, and everyday activities.
                 </p>
               </div>
             </div>
           </div>

           {/* Cardiovascular Score */}
           <div className="flex flex-col gap-4">
             <h4 className="m-0 font-spacegrotesk text-[24px] font-normal leading-[32px] text-white">
               Cardiovascular Score
             </h4>
             <div className="flex flex-col gap-6">
               <div className="w-[392px]  flex justify-center items-start gap-4 bg-[#0006] p-4 border border-transparent rounded-lg box-border flex-none">
                 <div className="shrink-0">
                   <img src="img3.png" alt="" className="h-[52px] w-[52px] object-contain" />
                 </div>
                 <div className="flex flex-col gap-2">
                   <h3 className="m-0 font-spacegrotesk text-[20px] font-normal leading-[24px] text-white">
                     Vascular Pressure Trends
                   </h3>
                   <p className="m-0 font-poppins text-[16px] font-normal leading-[24px] text-[#9d9d9d]">
                     Observe vascular pressure patterns over time to support awareness of cardiovascular wellness.
                   </p>
                 </div>
               </div>

               <div className="w-[392px]  flex justify-center items-start gap-4 bg-[#0006] p-4 border border-transparent rounded-lg box-border flex-none">
                 <div className="shrink-0">
                   <img src="img5.png" alt="" className="h-[52px] w-[52px] object-contain" />
                 </div>
                 <div className="flex flex-col gap-2">
                   <h3 className="m-0 font-spacegrotesk text-[20px] font-normal leading-[24px] text-white">
                     Cardiac Rhythm
                   </h3>
                   <p className="m-0 font-poppins text-[16px] font-normal leading-[24px] text-[#9d9d9d]">
                     View heart rhythm patterns to better understand how your heart responds to daily life and stress.
                   </p>
                 </div>
               </div>

               <div className="w-[392px]  flex justify-center items-start gap-4 bg-[#0006] p-4 border border-transparent rounded-lg box-border flex-none">
                 <div className="shrink-0">
                   <img src="img6.png" alt="" className="h-[52px] w-[52px] object-contain" />
                 </div>
                 <div className="flex flex-col gap-2">
                   <h3 className="m-0 font-spacegrotesk text-[20px] font-normal leading-[24px] text-white">
                     Heart Rate
                   </h3>
                   <p className="m-0 font-poppins text-[16px] font-normal leading-[24px] text-[#9d9d9d]">
                     Track heart rate trends to stay aware of how your body responds to activity, recovery, and rest.
                   </p>
                 </div>
               </div>
             </div>
           </div>
         </div>

         <p className="mx-auto mt-6 max-w-[850px] border-t border-white/10 pt-3 text-center font-poppins text-[13px] leading-[20px] text-[#9d9d9d] pb-10">
           <span className="font-medium text-white">Disclaimer:</span> EYVA is designed as a wellness tracker to give lifestyle and wellness suggestions based on historical trends.
         </p>
       </div>
     </div>
    </div>
    </>
  );
}

export default CtaSection;
