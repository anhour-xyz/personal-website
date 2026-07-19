"use client";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./style.module.scss";
import { cn } from "@/lib/utils";
import OnlineUsers from "../realtime/online-users";

interface HeaderProps {
  loader?: boolean;
}

const Header = ({ loader }: HeaderProps) => {
  const isHome = usePathname() === "/";
  const navigation = [
    { label: "About", href: "/#about" },
    { label: "Skills", href: "/#skills" },
    // { label: "Experience", href: "/#experience" },
    { label: "Projects", href: "/#projects" },
    { label: "Contact", href: "/#contact" },
  ];

  return (
    <motion.header
      className={cn(
        styles.header,
        "z-[10000] border-b border-slate-200 bg-white text-slate-900 transition-colors delay-100 duration-500 ease-in"
      )}
      initial={{
        y: -80,
      }}
      animate={{
        y: 0,
      }}
      transition={{
        delay: loader ? 3.5 : 0, // 3.5 for loading, .5 can be added for delay
        duration: 0.8,
      }}
    >
      {/* <div
        className="absolute inset-0 "
        style={{
          mask: "linear-gradient(rgb(0, 0, 0) 0%, rgba(0, 0, 0, 0) 12.5%)",
        }}
      >
      </div> */}
      <div className={cn(styles.bar, "flex items-center justify-between")}>
        <Link
          href="/"
          className={cn(styles.logo, "flex items-center justify-center")}
          aria-label="Home"
        >
          <Image
            src="/favicon.png"
            alt=""
            width={30}
            height={30}
            priority
            unoptimized
            className="size-[30px] object-contain"
          />
        </Link>

        {isHome && process.env.NEXT_PUBLIC_WS_URL && <OnlineUsers />}
        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-1 [font-family:Arial,sans-serif] sm:gap-3"
        >
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="relative px-2 py-2 text-xs font-bold normal-case text-slate-700 transition-colors after:absolute after:inset-x-2 after:bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:bg-slate-900 after:transition-transform after:duration-200 hover:text-slate-950 hover:after:scale-x-100 sm:px-3 sm:text-sm sm:after:inset-x-3"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </motion.header>
  );
};

export default Header;
