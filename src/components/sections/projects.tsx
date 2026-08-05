"use client";
import Image from "next/image";
import React from "react";
import {
  ResponsiveDialog,
  ResponsiveDialogContent,
  ResponsiveDialogTrigger,
} from "../ui/responsive-dialog";
import { FloatingDock } from "../ui/floating-dock";
import { ScrollArea } from "../ui/scroll-area";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

import projects, { Project } from "@/data/projects";
import { SectionHeader } from "./section-header";

import SectionWrapper from "../ui/section-wrapper";

const PROJECT_SECTIONS = [
  {
    title: "Software Development",
    projectIds: [
      "distributed-kv-store",
      "ride-dispatch-system",
      "event-ticketing-system",
    ],
  },
  {
    title: "Machine Learning/Deep Learning",
    projectIds: [],
  },
  {
    title: "Embedded Systems",
    projectIds: [],
  },
] as const;

const ProjectsSection = () => {
  return (
    <SectionWrapper
      id="projects"
      className="mx-auto min-h-screen max-w-7xl pb-24 md:min-h-[130vh] md:pb-36"
    >
      <SectionHeader
        id="projects"
        title="Projects"
        className="mb-16 md:mb-24"
      />
      <div className="flex flex-col gap-20 px-6 md:gap-24 md:px-8 lg:px-10">
        {PROJECT_SECTIONS.map((section) => {
          const sectionProjects = section.projectIds
            .map((projectId) => projects.find((project) => project.id === projectId))
            .filter((project): project is Project => Boolean(project));

          return (
            <section key={section.title} className="space-y-6">
              <div className="flex items-center gap-4">
                <h3 className="shrink-0 text-base font-bold uppercase tracking-[0.16em] text-slate-700 md:text-lg">
                  {section.title}
                </h3>
                <div className="h-px flex-1 bg-slate-200" />
              </div>
              {sectionProjects.length > 0 ? (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
                  {sectionProjects.map((project) => (
                    <ProjectCard key={project.id} project={project} />
                  ))}
                </div>
              ) : (
                <div className="border border-dashed border-slate-200 bg-slate-50 px-5 py-6 text-sm font-medium text-slate-500">
                  Projects coming soon.
                </div>
              )}
            </section>
          );
        })}
      </div>
    </SectionWrapper>
  );
};

const ProjectCard = ({ project }: { project: Project }) => {
  return (
    <div className="flex items-center justify-center">
      <ResponsiveDialog>
        <ResponsiveDialogTrigger className="flex w-full justify-center bg-transparent">
          <div
            className="group relative h-auto w-full max-w-[400px] overflow-hidden rounded-md border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-slate-400 hover:shadow-xl"
            style={{ aspectRatio: "3/2" }}
          >
            <Image
              className="absolute left-0 top-0 h-full w-full object-cover transition-all duration-500 group-hover:scale-[1.06]"
              src={project.src}
              alt={project.title}
              width={300}
              height={300}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent" />
            <div className="pointer-events-none absolute left-0 top-0 h-full w-1 bg-slate-950 transition-all duration-300 group-hover:w-2" />
            <div className="absolute inset-x-0 bottom-0 flex flex-col items-start gap-3 p-5 text-left text-white">
              <div className="border border-white/60 bg-white/10 px-2 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur-sm">
                {project.category}
              </div>
              <div className="flex w-full items-end justify-between gap-4">
                <div className="text-xl font-bold leading-tight">
                  {project.title}
                </div>
                <ArrowUpRight className="size-5 shrink-0 opacity-70 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100" />
              </div>
            </div>
          </div>
        </ResponsiveDialogTrigger>

        <ResponsiveDialogContent className="max-h-[82dvh] overflow-hidden [font-family:Arial,sans-serif] md:top-[calc(50%+40px)] md:h-[calc(100dvh-136px)] md:max-h-[calc(100dvh-136px)] md:max-w-4xl md:!flex md:flex-col md:gap-0 md:p-0">
          {/* Sticky header */}
          <div className="shrink-0 border-b border-slate-200 bg-white/95 px-5 py-5 backdrop-blur-sm md:px-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                <h4 className="truncate text-2xl font-bold leading-tight tracking-normal text-slate-950 md:text-3xl">
                  {project.title}
                </h4>
                <span className="w-fit shrink-0 border border-slate-300 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
                  {project.category}
                </span>
              </div>
              <div className="flex shrink-0 items-center gap-4">
                {project.github && (
                  <Link
                    href={project.github}
                    target="_blank"
                    className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500 underline underline-offset-4 transition-colors hover:text-slate-950"
                  >
                    Source
                  </Link>
                )}
                <Link href={project.live} target="_blank">
                  <button className="group flex items-center gap-2 bg-slate-950 px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-slate-700">
                    Visit
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </button>
                </Link>
              </div>
            </div>
          </div>

          {/* Scrollable content */}
          <ScrollArea className="flex-1" type="always" data-lenis-prevent>
            <div className="px-5 py-8 md:px-8">
              {/* Tech stack */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="mb-10 flex flex-col gap-6 md:flex-row md:gap-10"
              >
                {project.skills.frontend?.length > 0 && (
                  <div className="flex flex-col items-center gap-2 md:items-start">
                    <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-slate-500">
                      Frontend
                    </span>
                    <FloatingDock items={project.skills.frontend} />
                  </div>
                )}
                {project.skills.backend?.length > 0 && (
                  <div className="flex flex-col items-center gap-2 md:items-start">
                    <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-slate-500">
                      Backend
                    </span>
                    <FloatingDock items={project.skills.backend} />
                  </div>
                )}
              </motion.div>

              {/* Divider */}
              <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent mb-10" />

              {/* Project content */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="max-w-none text-[15px] leading-7 text-slate-700 [&_.font-mono]:![font-family:Arial,sans-serif] [&_.font-mono]:tracking-normal [&_a]:font-semibold [&_a]:text-slate-950 [&_a]:underline [&_a]:underline-offset-4 [&_button]:![font-family:Arial,sans-serif] [&_button]:tracking-normal [&_h3]:mb-3 [&_h3]:mt-8 [&_h3]:text-2xl [&_h3]:font-bold [&_h3]:leading-tight [&_h3]:tracking-normal [&_h3]:text-slate-950 [&_img]:border [&_img]:border-slate-200 [&_li]:mb-2 [&_p]:mb-5 [&_p]:text-slate-700 [&_p]:tracking-normal [&_strong]:font-bold [&_strong]:text-slate-950 [&_ul]:mb-6 [&_ul]:list-disc [&_ul]:pl-5"
              >
                {project.content}
              </motion.div>
            </div>
          </ScrollArea>

        </ResponsiveDialogContent>
      </ResponsiveDialog>
    </div>
  );
};

export default ProjectsSection;
