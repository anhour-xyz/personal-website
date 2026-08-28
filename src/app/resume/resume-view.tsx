"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowLeft, Download, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const resumePath = "/Resume.pdf";

export default function ResumeView() {
  return (
    <main className="min-h-screen bg-background px-4 pb-8 pt-16 font-sans md:px-6 md:pb-12 md:pt-24">
      <style
        dangerouslySetInnerHTML={{
          __html:
            "@media (max-width: 767px){ header { display: none !important; } }",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="mx-auto mb-5 flex w-full max-w-5xl flex-wrap items-center justify-between gap-3"
      >
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to portfolio
        </Link>

        <div className="flex items-center gap-2">
          <Button asChild size="sm" variant="outline">
            <a href={resumePath} target="_blank" rel="noreferrer">
              <ExternalLink className="mr-2 h-4 w-4" />
              Open PDF
            </a>
          </Button>
          <Button asChild size="sm">
            <a href={resumePath} download="Xinyi-Zhou-Resume.pdf">
              <Download className="mr-2 h-4 w-4" />
              Download
            </a>
          </Button>
        </div>
      </motion.div>

      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.08 }}
        className="mx-auto h-[calc(100vh-9rem)] min-h-[640px] w-full max-w-5xl overflow-hidden rounded-xl border border-border bg-white shadow-sm"
        aria-label="Xinyi Zhou resume"
      >
        <object
          data={`${resumePath}#view=FitH`}
          type="application/pdf"
          className="h-full w-full"
        >
          <div className="flex h-full flex-col items-center justify-center gap-4 p-8 text-center text-foreground">
            <p className="text-sm text-muted-foreground">
              Your browser cannot display the PDF preview.
            </p>
            <Button asChild>
              <a href={resumePath} download="Xinyi-Zhou-Resume.pdf">
                <Download className="mr-2 h-4 w-4" />
                Download resume
              </a>
            </Button>
          </div>
        </object>
      </motion.section>
    </main>
  );
}
