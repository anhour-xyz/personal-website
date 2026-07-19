"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowLeft, FileClock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { config } from "@/data/config";

export default function ResumeView() {
  return (
    <div className="flex min-h-screen flex-col font-sans">
      <style
        dangerouslySetInnerHTML={{
          __html:
            "@media (max-width: 767px){ header { display: none !important; } }",
        }}
      />

      <div className="mx-auto w-full max-w-4xl shrink-0 px-4 pt-16 md:pt-24">
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-4"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to portfolio
          </Link>
        </motion.div>
      </div>

      <div className="mx-auto flex w-full max-w-4xl flex-1 items-center justify-center px-4 pb-16 md:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex max-w-md flex-col items-center text-center"
        >
          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-border bg-background">
            <FileClock className="h-8 w-8 text-muted-foreground" />
          </div>
          <h1 className="text-3xl font-semibold tracking-normal text-foreground">
            Resume update in progress
          </h1>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            {config.author}'s latest resume will be available here soon.
          </p>
          <Button asChild className="mt-8">
            <Link href="/">Return Home</Link>
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
