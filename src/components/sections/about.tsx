"use client";

import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";

const ABOUT_FOCUS_AREAS = [
  ["Backend engineering", "Systems & Infrastructure"],
  ["Machine learning", "Embedded systems", "Robotics"],
];

const AboutSection = () => {
  return (
    <SectionWrapper
      id="about"
      className="flex min-h-[70vh] w-full flex-col justify-center py-24"
    >
      <div className="mx-auto w-full max-w-5xl px-4 md:px-8">
        <SectionHeader id="about" title="About Me" className="static mb-12" />

        <div className="mx-auto max-w-3xl space-y-8 text-center">
          <p className="text-sm font-medium leading-6 text-slate-700 md:text-base md:leading-7">
            Hello! I'm Xinyi, a software engineer interested in backend engineering, machine learning, systems infrastructure, and hardware-software integration. I enjoy building reliable, production-ready solutions that bridge low-level systems with real-world applications.
          </p>

          <div className="flex flex-col items-center gap-3">
            {ABOUT_FOCUS_AREAS.map((row, index) => (
              <ul key={index} className="flex flex-wrap justify-center gap-3">
                {row.map((area) => (
                  <li
                    key={area}
                    className="border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-bold uppercase tracking-[0.16em] text-slate-600"
                  >
                    {area}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default AboutSection;
