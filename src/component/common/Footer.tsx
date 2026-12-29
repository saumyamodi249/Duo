"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { animate } from "motion";
import { motion } from "motion/react";
import {
  FOOTER_ADDITIONAL_LINKS,
  FOOTER_COLUMNS,
  FOOTER_LEGAL_LINKS,
} from "@/data/footer";

function normalizePath(path: string) {
  return path.replace(/\/+$/, "") || "/";
}

function handleFooterLinkClick(
  e: React.MouseEvent<HTMLAnchorElement>,
  href: string
) {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
    return;
  }

  if (normalizePath(window.location.pathname) === normalizePath(href)) {
    e.preventDefault();
    animate(window.scrollY, 0, {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (y) => window.scrollTo(0, y),
    });
  }
}

export function Footer() {
  const [hasEntered, setHasEntered] = useState(false);

  return (
    <motion.footer
      onViewportEnter={() => setHasEntered(true)}
      viewport={{ once: true, amount: 0.05 }}
      className="-mx-2.5 -mb-2.5 overflow-hidden bg-burgundy px-5 pt-16 pb-10 text-cream md:px-8 md:pt-16 md:pb-10 lg:px-15 lg:pt-20 lg:pb-12"
    >
      <div className="flex flex-col justify-between gap-12 lg:flex-row lg:gap-0">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={hasEntered ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.7, delay: 0.05, ease: "easeOut" }}
          className="flex flex-col gap-5 self-start text-2xl font-medium text-section-title text-hero-text md:text-[1.75rem] lg:max-w-75 lg:text-[2rem]"
        >
          The perfect ring
          <br className="hidden lg:inline" /> to say yes.
        </motion.div>

        <div className="grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-3 md:gap-12 lg:gap-20">
          {FOOTER_COLUMNS.map((col, colIndex) => (
            <div key={col.title} className="flex flex-col gap-5">
              <motion.div
                initial={{ opacity: 0, y: 35 }}
                animate={
                  hasEntered ? { opacity: 1, y: 0 } : { opacity: 0, y: 35 }
                }
                transition={{
                  duration: 0.65,
                  delay: 0.12 + colIndex * 0.08,
                  ease: "easeOut",
                }}
                className="text-[0.8125rem] font-normal text-footer-muted"
              >
                {col.title}
              </motion.div>
              <div className="flex flex-col gap-4 text-[0.9375rem] font-normal text-hero-text md:gap-5">
                {col.items.map((item, idx) => {
                  const linkClass = item.underline
                    ? "w-fit cursor-pointer whitespace-pre-line text-left underline-offset-4 hover:underline active:underline focus:underline"
                    : "whitespace-pre-line";
                  const itemTransition = {
                    duration: 0.65,
                    delay: 0.18 + colIndex * 0.08 + idx * 0.04,
                    ease: "easeOut" as const,
                  };

                  let content: React.ReactNode;
                  if (item.href?.startsWith("/")) {
                    const href = item.href;
                    content = (
                      <Link
                        href={href}
                        className={linkClass}
                        onClick={(e) => handleFooterLinkClick(e, href)}
                      >
                        {item.label}
                      </Link>
                    );
                  } else if (item.href) {
                    content = (
                      <a href={item.href} className={linkClass}>
                        {item.label}
                      </a>
                    );
                  } else if (item.underline) {
                    content = (
                      <button type="button" className={linkClass}>
                        {item.label}
                      </button>
                    );
                  } else {
                    content = <div className={linkClass}>{item.label}</div>;
                  }

                  return (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 35 }}
                      animate={
                        hasEntered
                          ? { opacity: 1, y: 0 }
                          : { opacity: 0, y: 35 }
                      }
                      transition={itemTransition}
                    >
                      {content}
                    </motion.div>
                  );
                })}
              </div>
            </div>
          ))}

          <div className="flex flex-col gap-5 md:hidden">
            <motion.div
              initial={{ opacity: 0, y: 35 }}
              animate={
                hasEntered ? { opacity: 1, y: 0 } : { opacity: 0, y: 35 }
              }
              transition={{
                duration: 0.65,
                delay: 0.12 + FOOTER_COLUMNS.length * 0.08,
                ease: "easeOut",
              }}
              className="text-[0.8125rem] font-normal text-footer-muted"
            >
              {FOOTER_ADDITIONAL_LINKS.title}
            </motion.div>
            <div className="flex flex-col gap-4 text-[0.9375rem] font-normal text-hero-text">
              {FOOTER_ADDITIONAL_LINKS.items.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 35 }}
                  animate={
                    hasEntered ? { opacity: 1, y: 0 } : { opacity: 0, y: 35 }
                  }
                  transition={{
                    duration: 0.65,
                    delay: 0.18 + FOOTER_COLUMNS.length * 0.08 + idx * 0.04,
                    ease: "easeOut",
                  }}
                >
                  {item.label}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={hasEntered ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.6, delay: 0.35, ease: "easeOut" }}
        className="-mx-5 mt-12 mb-8 h-0 border-t border-footer-divider md:-mx-8 lg:-mx-15 lg:mt-15 lg:mb-10"
      />

      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end md:gap-4 lg:gap-8">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={hasEntered ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
          transition={{ duration: 0.8, delay: 0.42, ease: "easeOut" }}
          className="w-full md:w-auto md:shrink-0"
        >
          <Image
            src="/header/logo.svg"
            alt="DUO"
            width={440}
            height={146}
            className="h-auto w-full md:w-52.5 lg:w-110"
          />
        </motion.div>

        <div className="hidden items-center gap-6 text-[0.6875rem] font-medium tracking-widest text-hero-text md:flex md:flex-nowrap md:gap-4 md:text-[0.625rem] lg:gap-10 lg:text-[0.6875rem]">
          {FOOTER_LEGAL_LINKS.map((label, idx) => (
            <motion.button
              key={idx}
              type="button"
              initial={{ opacity: 0, y: 40 }}
              animate={
                hasEntered ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }
              }
              transition={{
                duration: 0.65,
                delay: 0.5 + idx * 0.06,
                ease: "easeOut",
              }}
              className="cursor-pointer whitespace-nowrap"
            >
              {label}
            </motion.button>
          ))}
        </div>
      </div>
    </motion.footer>
  );
}
