"use client";
import React, { useState } from "react";
import Link from "next/link";
import questions from "./data.json";

function Feedback() {
  const [formData, setFormData] = useState({});
  const [openDropdown, setOpenDropdown] = useState(null);

  const handleSelect = (questionId, value) => {
    setFormData({ ...formData, [questionId]: value });
    setOpenDropdown(null);
  };

// ?? implement referral link generation if the user selected definitely option from recommended question
// ?? question number:6


  return (
    <section className="min-h-96 w-full">
      <div className="container py-5">
        <h3 className="lg:text-[30px] text-[24px] font-medium">
          Share your Feedback
        </h3>
        <div className="py-4 font-sans">
          <p className="lg:w-1/2">
            Thanks for sending us your ideas, issues, or appreciations. We can't
            respond individually, but we'll pass it on to the teams working to
            help make Airbnb better for everyone.
            <p className="lg:w-5/6">
              If you do have a specific question or need help resolving a
              problem, you can visit our{" "}
              <Link className="text-blue-600" href={"/faqs"}>
                FAQs
              </Link>{" "}
              or{" "}
              <Link className="text-blue-600" href={"/contact"}>
                contact us
              </Link>{" "}
              to connect with our support team.
            </p>
          </p>
        </div>

        <form className="space-y-6">
          {questions.map((q) => (
            <div key={q.id} className="lg:w-[600px] w-full font-sans py-2">
              <label className="font-semibold block mb-3">{q.id}{". "}{q.question}</label>

              {q.type === "text" ? (
                <textarea
                  rows={4}
                  className="w-full border border-black rounded-sm p-2"
                  placeholder="Type your feedback here..."
                  onChange={(e) => handleSelect(q.id, e.target.value)}
                />
              ) : (
                <div
                  className="px-4 py-2 border rounded-md border-[#000000] relative min-h-[40px]"
                  onClick={() =>
                    setOpenDropdown(openDropdown === q.id ? null : q.id)
                  }
                >
                  {formData[q.id] || "Please Select"}

                  {openDropdown === q.id && (
                    <div className="absolute left-0 top-[44px] w-full max-h-[250px] overflow-y-scroll border border-[#00000080] rounded-md bg-white px-4 py-2 flex flex-col gap-1 z-10">
                      {q.options.map((opt, idx) => (
                        <div
                          key={idx}
                          className="cursor-pointer hover:bg-gray-100  "
                          onClick={() => handleSelect(q.id, opt)}
                        >
                          {opt}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}

          <button
            className="text-[18px] border-black rounded-md p-4  lg:w-[150px] bg-[#ccc] font-sans"
            type="submit"
            disabled
          >
            Submit
          </button>
        </form>
      </div>
    </section>
  );
}

export default Feedback;
