"use client";
import Image from "next/image";
import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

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
      "kubernetes-ec2-automator",
    ],
  },
  {
    title: "Machine Learning/Deep Learning",
    projectIds: ["machine-learning", "deep-learning", "computer-vision"],
  },
  {
    title: "Hardware Development",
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
    <Link
      href={project.live}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open ${project.title}`}
      className="group relative block h-auto w-full max-w-[400px] overflow-hidden rounded-md border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-slate-400 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-4"
      style={{ aspectRatio: "3/2" }}
    >
      {project.mediaType === "video" ? (
        <video
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
          src={project.src}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          aria-label={project.title}
        />
      ) : (
        <Image
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
          src={project.src}
          alt={project.title}
          fill
          sizes="(min-width: 768px) 33vw, 100vw"
        />
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 flex flex-col items-start p-5 text-left text-white">
        <div className="flex w-full items-end justify-between gap-4">
          <div>
            <div className="text-xl font-bold leading-tight">{project.title}</div>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {project.labels.map((label) => (
                <span
                  key={label}
                  className="rounded-[4px] border border-white/35 bg-slate-950/45 px-2 py-1 text-[10px] font-semibold uppercase leading-none tracking-[0.12em] text-white/95 backdrop-blur-sm"
                >
                  {label}
                </span>
              ))}
            </div>
          </div>
          <ArrowUpRight className="size-5 shrink-0 opacity-70 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100" />
        </div>
      </div>
    </Link>
  );
};

export default ProjectsSection;
