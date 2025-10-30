// /components/common/StepsIndicator.jsx
import React from "react";

export default function StepsIndicator({ steps }) {
  return (
    <div className="step-indicator__container no-scroll flex items-center space-x-4 md:justify-center  mb-12 overflow-x-auto   py-3 px-2 overflow-y-hidden">
      {steps.map((step, index) => {
        const Icon = step.icon;
        const isActive = step.active;
        const isCompleted =
          steps.findIndex((s) => s.active) > index; // completed if it's before the current step

        return (
          <div key={step.id} className="flex items-center">
            <div
              className={`
                w-12 h-12  rounded-full flex items-center justify-center transition-all duration-300
                ${
                  isActive
                    ? "bg-indigo-600 text-white shadow-lg scale-110"
                    : isCompleted
                    ? "bg-green-500 text-white"
                    : "bg-gray-200 text-gray-500"
                }
              `}
            >
              <Icon className="w-5 h-5" />
            </div>
            <span
              className={`ml-2 font-medium ${
                isActive ? "text-indigo-600" : "text-gray-500"
              }`}
            >
              {step.label}
            </span>
            {index < steps.length - 1 && (
              <div
                className={`w-16 h-1 mx-4 rounded ${
                  isCompleted ? "bg-green-500" : "bg-gray-200"
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
