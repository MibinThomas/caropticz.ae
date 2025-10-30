//src/app/faqs/page.jsx

"use client";
import Banner from "@/src/components/contact/Banner";
import React, { useState } from "react";

function Faq() {
  const [openIndex, setOpenIndex] = useState("");

  const faqs = [
    {
      question: "What is Tailwind CSS?",
      answer: "Tailwind CSS is a utility-first CSS framework.",
    },
    {
      question: "Is Tailwind better than Bootstrap?",
      answer: "Tailwind provides more flexibility compared to Bootstrap.",
    },
    {
      question: "Can I use Tailwind with React?",
      answer: "Yes! Tailwind works well with React and Next.js.",
    },
    {
      question: "How do I install Tailwind?",
      answer: "You can install Tailwind via npm, yarn, or CDN.",
    },
    {
      question: "Does Tailwind support dark mode?",
      answer: "Yes! Tailwind has built-in dark mode support.",
    },
    {
      question: "Is Tailwind good for large projects?",
      answer: "Yes! Tailwind scales well for both small and large projects.",
    },
  ];

  return (
    <section className="w-full min-h-[80vh] flex flex-col items-center justify-center">
      <Banner title={"FAQs"} alignment={"start"} path={"faqs"} />
      <div className="container py-10 ">
        <div className="grid lg:grid-cols-12 grid-cols-1 md:py-10">
          <div className="lg:col-span-5 col-span-1">
            <div className="faq_content p-5 flex flex-col gap-3">
              <h5 className="faq_sub-title text-[#ff330f] text-[18px] font-medium">
                FAQ
              </h5>
              <h1 className="faq_title lg:text-[45px] text-[30px] font-medium">
                Frequently Asked Questions
              </h1>
              <p className="faq_description   text-[15px] mb-3    ">
                Sed ut perspiciatis unde omniste natus voluptatem accusantiume
                rem aperia eaque quae abillo inventore veritatis quasi
                architecto beatae vitae
              </p>
              <div className="faq_btn">
                <button className="bg-[#ff330f] hover:bg-red-500 transition duration-300 px-8 py-4 font-bold text-[15px] text-white">
                  Read More
                </button>
              </div>
            </div>
          </div>
          <div className="lg:col-span-7 col-span-1 flex flex-col gap-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="border shadow-md border-[#ff330f] rounded-2xl"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? "" : index)}
                  className="w-full text-left px-4 py-3 flex justify-between items-center"
                >
                  <span className="font-medium text-black lg:text-lg text-[15px]">
                    {faq.question}
                  </span>
                  <svg
                    className={`w-5 h-5 transition-transform transform ${
                      openIndex === index ? "rotate-180" : ""
                    }`}
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="black"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                {openIndex === index && (
                  <div className="p-4 text-black text-[13px]">{faq.answer}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Faq;
