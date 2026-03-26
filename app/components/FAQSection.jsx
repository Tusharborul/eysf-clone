"use client";
import React, { useState, useRef, useEffect } from "react";
import gsap from "gsap";

const faqs = [
  {
    question: "Is Eyva battery operated or chargeable?",
    answer:
      "Just like you can charge your mobile phone anywhere, you can charge Eyva too!",
  },
  {
    question: "Can I carry Eyva with me?",
    answer:
      "Eyva is a pocket-sized gadget that can accompany you anywhere and everywhere!",
  },
  {
    question: "How long does Eyva's battery last?",
    answer:
      "Eyva can function for up to 10 days on a single charge depending on usage.",
  },
  {
    question: "Is Eyva a medical gadget?",
    answer:
      "Eyva is a wellness gadget and not a medical device.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const contentRefs = useRef([]);
  const arrowRefs = useRef([]);

  useEffect(() => {
    const firstContent = contentRefs.current[0];
    const firstArrow = arrowRefs.current[0];

    if (firstContent) {
      gsap.set(firstContent, { height: "auto" });
    }

    if (firstArrow) {
      gsap.set(firstArrow, { rotate: 180 });
    }
  }, []);

  const toggleFAQ = (index) => {
    const isOpen = openIndex === index;

    // CLOSE current
    if (isOpen) {
      gsap.to(contentRefs.current[index], {
        height: 0,
        duration: 0.4,
        ease: "power3.out",
      });

      gsap.to(arrowRefs.current[index], {
        rotate: 0,
        duration: 0.3,
      });

      setOpenIndex(null);
      return;
    }

    // CLOSE previous
    if (openIndex !== null) {
      gsap.to(contentRefs.current[openIndex], {
        height: 0,
        duration: 0.4,
      });

      gsap.to(arrowRefs.current[openIndex], {
        rotate: 0,
        duration: 0.3,
      });
    }

    // OPEN new
    const el = contentRefs.current[index];

    gsap.set(el, { height: "auto" });
    const height = el.offsetHeight;

    gsap.fromTo(
      el,
      { height: 0 },
      {
        height,
        duration: 0.4,
        ease: "power3.out",
      }
    );

    gsap.to(arrowRefs.current[index], {
      rotate: 180,
      duration: 0.3,
    });

    setOpenIndex(index);
  };

  return (
    <section className="w-full flex justify-center bg-white py-16 px-4">
      <div className="max-w-3xl w-full">
        
        {/* Heading */}
        <h2 className="m-0 font-spacegrotesk text-[64px] font-normal leading-[72px] tracking-[-0.03em] text-center text-[#333] pb-8">
          FAQ's
        </h2>

        {/* FAQ LIST */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border-b border-gray-300 pb-4"
            >
              {/* Question */}
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex justify-between items-center text-left"
              >
                <span className="text-[16px] font-bold text-gray-900">
                  {faq.question}
                </span>

                <img
                  ref={(el) => (arrowRefs.current[index] = el)}
                  src="faq-arrow-down.webp"
                  alt="arrow"
                  className=" h-5"
                />
              </button>

              {/* Answer */}
              <div
                ref={(el) => (contentRefs.current[index] = el)}
                style={{ height: 0 }}
                className="overflow-hidden"
              >
                <p className="text-gray-600 text-sm md:text-base mt-2 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}