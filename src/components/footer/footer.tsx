import React from "react";
import { config } from "@/data/config";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="flex w-full shrink-0 items-center justify-center border-t border-border bg-white px-4 py-6 text-center [font-family:Arial,sans-serif]">
      <p className="text-xs font-bold text-gray-500 dark:text-gray-400">
        © {year} {config.author}. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;
