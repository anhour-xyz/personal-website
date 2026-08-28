"use client";
import Image from "next/image";
import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import ContactForm from "../ContactForm";
import { config } from "@/data/config";
import SectionWrapper from "../ui/section-wrapper";
import contactImage from "../../../public/assets/image.jpg";

const ContactSection = () => {
  return (
    <SectionWrapper id="contact" className="mx-auto min-h-screen max-w-7xl pt-16 pb-20 md:pb-28">
      
      <div className="relative z-10 grid grid-cols-1 items-stretch gap-8 px-6 md:grid-cols-2 md:gap-10 md:px-8 lg:px-10">
        <Card className="mt-10 w-full bg-white/70 backdrop-blur-sm dark:bg-black/70 md:mt-20">
          <CardHeader>
            <CardTitle className="text-4xl">Contact Form</CardTitle>
            <CardDescription>
              Please contact me directly at{" "}
              <a
                target="_blank"
                href={`mailto:${config.email}`}
                className="text-gray-200 rounded-lg"
              >
                {config.email.replace(/@/g, "(at)")}
              </a>{" "}
              or drop your info here.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ContactForm />
          </CardContent>
        </Card>
        <div className="mt-4 hidden md:mt-20 md:flex md:items-center md:justify-center">
          <div className="relative h-[360px] w-full max-w-[460px] overflow-hidden rounded-md border border-slate-200 bg-slate-100 shadow-sm">
            <Image
              src={contactImage}
              alt="Snow-covered mountain landscape"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};
export default ContactSection;
