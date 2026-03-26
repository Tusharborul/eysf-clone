import React from 'react'

function HeroshotText() {
  return (
    <div className="relative">
      <img src="heroshot-text.png" alt="HeroShot" className="w-full h-auto" />
      <h1 className="absolute inset-0 flex items-center justify-center font-['Space_Grotesk'] 
  text-[30px] 
  sm:text-[40px]
  md:text-[45px]
  lg:text-[55px]
  xl:text-[64px]
  2xl:text-[70px]
  font-normal 
  leading-[27px] 
  tracking-[-0.03em] 
  text-center 
  text-white">
        Smaller and lighter than your phone
      </h1>
    </div>
  )
}

export default HeroshotText
