"use client";

import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Button } from "../ui/button";
import { File } from "lucide-react";
import {
  Tooltip,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { usePreloader } from "../preloader";
import { BlurIn, BoxReveal } from "../reveal-animations";
import ScrollDownIcon from "../scroll-down-icon";
import { SiGithub, SiLinkedin } from "react-icons/si";
import { config } from "@/data/config";

import SectionWrapper from "../ui/section-wrapper";

const HeroSection = () => {
  const { isLoading } = usePreloader();

  return (
    <SectionWrapper
      id="hero"
      className={cn(
        "relative min-h-screen w-full overflow-x-hidden pt-16 [font-family:Arial,sans-serif]"
      )}
    >
      <div className="grid min-h-[calc(100dvh-64px)] w-full md:grid-cols-2">
        <div
          className={cn(
            "min-h-[calc(100dvh-64px)] z-[2]",
            "col-span-1",
            "flex flex-col justify-start md:justify-center items-center md:items-start",
            "pt-12 sm:pb-16 md:py-12"
          )}
        >
          {!isLoading && (
            <div
              className="flex flex-col"
              style={{ paddingLeft: "clamp(4rem, 8vw, 10rem)" }}
            >
              <div className="w-fit">
                <BlurIn delay={0.7}>
                  <p
                    className={cn(
                      "md:self-start mt-4 font-bold text-md text-slate-500 dark:text-zinc-400",
                      "cursor-default sm:text-xl md:text-xl whitespace-nowrap bg-clip-text "
                    )}
                  >
                    Hello, I am
                    <br className="md:hidden" />
                  </p>
                </BlurIn>

                <BlurIn delay={1}>
                  <Tooltip delayDuration={300}>
                    <TooltipTrigger asChild>
                      <h1
                        className={cn(
                          "leading-none font-bold text-transparent text-slate-800 text-left whitespace-nowrap",
                          "text-6xl md:text-6xl lg:text-7xl xl:text-8xl",
                          "cursor-default text-edge-outline [font-family:Arial,sans-serif]"
                        )}
                      >
                        {config.author.split(" ")[0]}
                        {" "}
                        {config.author.split(" ")[1]}
                      </h1>
                    </TooltipTrigger>
                    
                  </Tooltip>
                </BlurIn>
                {/* <div className="md:block hidden bg-gradient-to-r from-zinc-300/0 via-zinc-300/50 to-zinc-300/0 w-screen h-px animate-fade-right animate-glow" /> */}
                <BlurIn delay={1.2}>
                  <p
                    className={cn(
                      "md:self-start md:mt-4 font-bold text-md text-slate-500 dark:text-zinc-400",
                      "cursor-default sm:text-xl md:text-xl whitespace-nowrap bg-clip-text "
                    )}
                  >
                    Software Engineer | Machine Learning Engineer
                  </p>
                </BlurIn>
                <div className="mt-8 flex w-full items-center gap-2">
                  <div className="w-48">
                    <BoxReveal delay={2} width="100%">
                      <Button
                        asChild
                        className="flex w-full items-center gap-2 transition-all duration-200 hover:bg-slate-700 hover:shadow-lg"
                      >
                        <Link href="/resume">
                          <File size={24} />
                          <p>Resume</p>
                        </Link>
                      </Button>
                    </BoxReveal>
                  </div>
                  <Button
                    asChild
                    variant={"outline"}
                    size="icon"
                    className="transition-all duration-200 hover:border-slate-400 hover:bg-slate-100 hover:shadow-md"
                  >
                    <Link
                      href={config.social.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub"
                    >
                      <SiGithub size={24} />
                    </Link>
                  </Button>
                  <Button
                    asChild
                    variant={"outline"}
                    size="icon"
                    className="transition-all duration-200 hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700 hover:shadow-md"
                  >
                    <Link
                      href={config.social.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                    >
                      <SiLinkedin size={24} />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
        <div className="relative hidden min-h-[calc(100dvh-64px)] -translate-x-2 items-center justify-center px-8 md:flex lg:-translate-x-4 lg:px-16">
          <div className="relative isolate flex size-[clamp(18rem,34vw,40rem)] items-center justify-center">
            <Image
              src="/assets/profile.jpg"
              alt={`${config.author} profile illustration`}
              width={544}
              height={544}
              priority
              sizes="(min-width: 768px) clamp(15rem, 28vw, 34rem)"
              className="relative z-10 size-[clamp(15rem,28vw,34rem)] shrink-0 rounded-full object-cover shadow-2xl shadow-cyan-500/20 ring-4 ring-white"
            />
          </div>
        </div>
      </div>
      <div className="absolute bottom-10 left-[50%] translate-x-[-50%]">
        <ScrollDownIcon />
      </div>
    </SectionWrapper>
  );
};

export default HeroSection;
