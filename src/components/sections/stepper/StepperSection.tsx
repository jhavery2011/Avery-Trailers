"use client";

import { useState } from "react";

import { steps } from "@/lib/data/steps";

export default function StepperSection() {
  const [activeStep, setActiveStep] = useState(1);

  return (
    <section className="max-w-6xl mx-auto px-6 py-16 mb-48">
      <h2 className="text-3xl font-bold mb-12 text-center">Our Process</h2>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Timeline steps */}
        <div className="relative md:w-1/3">
          <ul className="space-y-10">
            {steps.map((step) => {
              const isActive = step.id === activeStep;

              return (
                <li
                  key={step.id}
                  className="relative flex flex-row-reverse items-start cursor-pointer group rounded-md select-none"
                  onClick={() => setActiveStep(step.id)}
                >
                  <button
                    type="button"
                    onClick={() => setActiveStep(step.id)}
                    className={`group relative w-full text-left rounded-md flex flex-row-reverse items-start select-none cursor-pointer group-hover:bg-light-blue/10 p-1`}
                  >
                    {/* Step circle */}
                    <div
                      className={`z-10 w-12 h-12 pr-[1px] flex items-center justify-center text-center tabular-nums rounded-full border-2 transition-all duration-150
              ${
                isActive
                  ? "bg-main-blue text-white border-main-blue"
                  : "bg-[#FEFEFF] text-main-blue border-light-blue group-hover:border-main-blue"
              }
            `}
                    >
                      {step.id}
                    </div>

                    {/* Step text */}
                    <div className="mr-6 text-right">
                      <h3
                        className={`text-lg font-semibold ${
                          isActive ? "text-main-blue" : "text-black"
                        }`}
                      >
                        {step.title}
                      </h3>
                      <p className="text-sm text-gray-500">{step.shortDesc}</p>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Vertical line for right-side circles */}
          <div className="absolute right-[26px] top-2 h-[95%] w-1 bg-light-blue/40" />
        </div>

        {/* Step details panel */}
        <div className="md:w-2/3 bg-white/20 rounded-md shadow-md p-6">
          <h3 className="text-2xl font-semibold mb-3 text-black">
            {steps.find((s) => s.id === activeStep)?.title}
          </h3>
          <p className="text-dark-gray leading-relaxed">
            {steps.find((s) => s.id === activeStep)?.details}
          </p>
        </div>
      </div>
    </section>
  );
}
