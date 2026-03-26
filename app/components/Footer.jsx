"use client";
import React from "react";

export default function Footer() {
  return (
    <div className="relative w-full bg-[#fff]">
      {/* Background Image */}
      <div
        className="w-full bg-cover bg-center rounded-t-[30px] md:rounded-t-[50px]"
        style={{ backgroundImage: "url(/Footer-Desktop1.png)" }}
      >
        {/* Overlay */}
        <div className="bg-black/40 w-full h-full rounded-[30px] md:rounded-[50px] flex flex-col items-center text-center pt-16 sm:pt-20 md:pt-28 px-4 sm:px-6 md:px-10">
          
          {/* Mid Section */}
          <div className="mb-12 sm:mb-16">
            <h1 className="font-space-grotesk 
              text-[28px] sm:text-[32px] md:text-[36px] lg:text-[42px] xl:text-[48px] 
              font-normal leading-[40px] sm:leading-[46px] md:leading-[50px] lg:leading-[60px] xl:leading-[66px]
              tracking-[-0.03em] text-center 
              bg-gradient-to-r from-white via-gray-600 to-gray-600 bg-clip-text text-transparent"
            >
              Take your
              <br /> health in your <br /> hands
            </h1>

            <button className="mt-6 sm:mt-8 px-6 sm:px-7 py-2 rounded-full border-none 
              bg-gradient-to-r from-white to-gray-400 text-gray-800 
              font-semibold text-sm sm:text-base transition hover:opacity-90 lg:mb-22"
            >
              <a
                href="https://book.eyva.io/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Reserve Now
              </a>
            </button>
          </div>

          {/* Footer Main */}
          <div className="w-full  text-gray-200 
            grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 
            gap-6 sm:gap-8 md:gap-10 
            mt-50 sm:mt-24 md:mt-40 
            justify-items-start text-left px-2 sm:px-4 md:px-6 lg:px-10"
          >
            {/* Logo */}
            <div className="flex flex-col items-start ">
              <h2 className="m-0 font-nunito text-[40px] font-semibold leading-[54.56px] tracking-[16px] text-left">
                <a href="/" target="_parent">EYVA</a>
              </h2>
              <p className="m-0 flex items-center gap-[5px] text-left font-poppins text-[16px] font-normal leading-[24px]">
                Made in India
                <img src="flag.webp" alt="india-flag" className="w-4 h-4 sm:w-5 sm:h-5" />
              </p>
            </div>

            {/* Company */}
            <div className="flex flex-col items-start text-sm sm:text-base">
              <h4 className="m-0 font-normal text-[#a6a6a6]">Company</h4>
              <div className="mt-2 flex flex-col gap-2 font-normal text-white">
                <a href="/for-business" target="_parent">For Business</a>
              </div>
            </div>

            {/* Resources */}
            <div className="flex flex-col items-start text-sm sm:text-base">
              <h4 className="m-0 font-normal text-[#a6a6a6]">Resources</h4>
              <div className="mt-2 flex flex-col gap-2 font-normal text-white">
                <a href="/blog" target="_parent">Blog</a>
                <a href="/events" target="_parent">Events</a>
                <a href="/newsroom" target="_parent">Newsroom</a>
              </div>
            </div>

            {/* Get in Touch */}
            <div className="flex flex-col items-start text-sm sm:text-base">
              <h4 className="m-0 font-normal text-[#a6a6a6]">Get in touch</h4>
              <div className="mt-2 flex flex-col gap-2 font-normal text-white">
                <span>+91 40-4189-3939</span>
                <span>info@eyva.io</span>
              </div>
            </div>

            {/* Location */}
            <div className="flex flex-col items-start text-sm sm:text-base">
              <h4 className="m-0 font-normal text-[#a6a6a6]">Location</h4>
              <div className="mt-2 flex flex-col gap-2 font-normal text-white">
                <span>T-Hub 2.0,</span>
                <span>Hyderabad Knowledge City,</span>
                <span>Raidurg, Hyderabad</span>
                <span>TS 500081</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex flex-col items-start gap-2">
              <div className="flex gap-3 mt-2">
                <a href="https://www.linkedin.com/company/bluesemird" target="_blank" rel="noopener noreferrer">
                  <img src="linkedin.webp" alt="linkedin" className="w-6 h-6" />
                </a>
                <a href="https://x.com/BlueSemi_India" target="_blank" rel="noopener noreferrer">
                  <img src="twitter.webp" alt="twitter" className="w-6 h-6" />
                </a>
                <a href="https://www.instagram.com/eyva_hq/" target="_blank" rel="noopener noreferrer">
                  <img src="instagram.webp" alt="instagram" className="w-6 h-6" />
                </a>
                <a href="https://www.youtube.com/channel/UCKcRgbNWFVBdFQMtqYHy8Vw" target="_blank" rel="noopener noreferrer">
                  <img src="youtube.webp" alt="youtube" className="w-6 h-6" />
                </a>
              </div>
            </div>
          </div>

          {/* Footer Bottom */}
          <div className="mt-12 sm:mt-16 w-full bg-black 
            flex flex-col md:flex-row justify-between items-center 
            font-poppins text-[14px] font-normal leading-[20px] text-[#a6a6a6] px-0 py-[27px] "
          >
            <div className="text-center md:text-left">All Rights Reserved. © BlueSemi 2024</div>
            <div className="flex gap-2 sm:gap-4 mt-2 md:mt-0 text-center md:text-right">
              <a href="/privacy-policy" target="_parent">Privacy</a>
              <span>|</span>
              <a href="/terms-of-use" target="_parent">Terms of use</a>
              <span>|</span>
              <a href="/shipping" target="_parent">Shipping & Delivery</a>
              <span>|</span>
              <a href="/warranty" target="_parent">Warranty</a>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
