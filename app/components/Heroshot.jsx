// "use client";
// import React, { useEffect, useRef } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";

// gsap.registerPlugin(ScrollTrigger);

// function Heroshot() {
//   const sectionRef = useRef(null);

//   useEffect(() => {
//     const section = sectionRef.current;

//     // ✅ Pin the whole section
//     ScrollTrigger.create({
//       trigger: section,
//       start: "top top",
//       end: "bottom bottom",
//       pin: true,
//       scrub: true,
//     });

//     // ✅ Animate the heading
//     gsap.fromTo(
//       section.querySelector("h1"),
//       { opacity: 0, y: 50 },
//       {
//         opacity: 1,
//         y: 0,
//         scrollTrigger: {
//           trigger: section,
//           start: "top center",
//           end: "bottom center",
//           scrub: true,
//         },
//       }
//     );

//     return () => {
//       ScrollTrigger.kill();
//     };
//   }, []);

//   return (
//     <div ref={sectionRef} className=" relative bg-white">
//       <div className="flex flex-col justify-center items-start h-screen mt-20">
//             <div className="flex items-center pl-30 h-full">
//           <p
            
//             className="font-spacegrotesk text-5xl text-center leading-tight tracking-widest  z-10"
//             style={{ color: "black" }}
//           >
//             Your health in your hands <br />
//             in just 60 seconds!
//           </p>
//         </div>

        

//         <div style={{ transform: "translate(45%, 15%)", width: "800px" }}>
//           <img
//             src="heroshotimg.png"
//             alt="heroshot img"
//             className="w-[800px] max-w-none"
//           />
//         </div>

//         <div className="pt-10 pl-30">
//           <p className=" font-poppins">
//             Step into the new age of wellness where monitoring <br />
//             Blood Glucose is effortless!
//           </p>
//         </div>

//         <div className="pl-30 pt-12 mb-30">
//           <button className=" border-0 rounded-[50px] py-2 w-[118px] 
//          bg-gradient-to-r from-[#5433ff] to-[#20bdff] 
//          text-white text-[16px] leading-6 font-poppins font-medium 
//          cursor-pointer">
//             Reserved Now
//           </button>
//           <button className="border px-2 py-1 rounded-[50px] cursor-pointer">
//             Talk to An Expert
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Heroshot;
