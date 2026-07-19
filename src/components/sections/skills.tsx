"use client";

import type { CSSProperties } from "react";
import { SKILL_CATEGORIES, SKILLS } from "@/data/constants";
import { cn } from "@/lib/utils";
import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";

const SkillsSection = () => {
  return (
    <SectionWrapper
      id="skills"
      className="flex w-full min-h-screen flex-col justify-center py-24"
    >
      <SectionHeader
        id="skills"
        title="Skills"
        className="static mb-14"
      />
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-12 px-4 md:gap-16">
        {SKILL_CATEGORIES.map((category) => (
          <section key={category.title} className="space-y-4">
            <h3 className="text-base font-medium text-foreground md:text-lg">
              {category.title}:
            </h3>
            {category.skills.length > 0 && (
              <ul className="flex flex-wrap gap-2.5 md:gap-3">
                {category.skills.map((skillName) => {
                  const skill = SKILLS[skillName];

                  return (
                    <li
                      key={`${category.title}-${skill.name}`}
                      style={
                        {
                          "--skill": skill.color,
                          "--skill-bg": skill.backgroundColor,
                        } as CSSProperties
                      }
                      className={cn(
                        "pointer-events-auto",
                        "group relative flex h-12 min-w-24 items-center gap-3 overflow-hidden rounded-none px-4",
                        "border border-transparent bg-[var(--skill-bg)] text-white shadow-sm",
                        "transition-[transform,box-shadow,filter] duration-300",
                        "hover:-translate-y-0.5 hover:brightness-110 hover:shadow-[0_10px_28px_-14px_var(--skill)]"
                      )}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={skill.icon}
                        alt=""
                        width={24}
                        height={24}
                        loading="lazy"
                        className="size-6 shrink-0 object-contain drop-shadow-sm"
                      />
                      <span className="text-sm font-bold uppercase tracking-[0.18em] md:text-base">
                        {skill.label}
                      </span>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default SkillsSection;
