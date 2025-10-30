"use client";
import Image from "next/image";
import React from "react";
import reviewsData from "./google_reviews.js";
import { FaStar } from "react-icons/fa";

// Utility to convert string rating to number
const getStarRating = (rating) => {
  const ratings = { ONE: 1, TWO: 2, THREE: 3, FOUR: 4, FIVE: 5 };
  return ratings[rating] || 0;
};

// Format ISO date
const formatDate = (isoDate) => {
  const date = new Date(isoDate);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

function GoogleReviews() {
  return (
    <section className="py-16 bg-gray-50 overflow-hidden">
      <div className="container mx-auto text-center mb-8">
        <h6 className="text-red-600 font-semibold">Clients About Us</h6>
        <h2 className="text-4xl font-bold">Google Reviews</h2>
      </div>

      <div className="space-y-8 group">
        {[0].map((rowIndex) => (
          <div
            key={rowIndex}
            className={`flex gap-4 w-max animate-scroll-${
              rowIndex % 2 === 0 ? "left" : "right"
            } group-hover:pause-scroll px-2`}
          >
            {reviewsData.reviews.map((r, i) => (
              <div
                key={`${r.name}-${rowIndex}`}
                className="bg-white px-5 py-3 rounded-xl shadow-md hover:shadow-lg transition w-[350px]"
              >
                <div className="flex items-center mb-3">
                  <Image
                    src="/assets/images/reviews/google-48.png"
                    alt={r.reviewer.displayName}
                    width={30}
                    height={30}
                    className="rounded-full"
                  />
                  <div className="ml-3 text-left">
                    <p className="font-semibold text-sm capitalize">
                      {r.reviewer.displayName}
                    </p>
                    <p className="text-[12px] text-gray-500">
                      {formatDate(r.createTime)}
                    </p>
                  </div>
                </div>
                <div className="flex mb-2">
                  {Array(getStarRating(r.starRating))
                    .fill(0)
                    .map((_, i) => (
                      <FaStar
                        key={i}
                        className="text-yellow-400 text-sm mr-1"
                      />
                    ))}
                </div>
                <p className="text-[12px] text-gray-700 line-clamp-3 break-words">
                  {r.comment}
                </p>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

export default GoogleReviews;
