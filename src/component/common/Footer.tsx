"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import {
  FOOTER_VIEWPORT,
  getFooterDividerMotion,
  getFooterHeadingMotion,
  getFooterItemMotion,
  getFooterLegalMotion,
  getFooterLogoMotion,
  getFooterTaglineMotion,
} from "@/animation/footer";
import {
  FOOTER_ADDITIONAL_LINKS,
  FOOTER_COLUMNS,
  FOOTER_LEGAL_LINKS,
} from "@/data/footer";
import { useFooter } from "@/hooks/useFooter";

export function Footer() {
  const { hasEntered, setHasEntered, handleFooterLinkClick } = useFooter();

  return (
    <motion.footer
      onViewportEnter={() => setHasEntered(true)}
      viewport={FOOTER_VIEWPORT}
      className="-mx-2.5 -mb-2.5 overflow-hidden bg-burgundy px-5 pt-20 pb-10 text-cream md:px-8 md:pt-30 md:pb-20 lg:px-15"
    >
      <div className="flex flex-col justify-between gap-12 lg:flex-row lg:gap-0">
        <motion.div
          {...getFooterTaglineMotion(hasEntered)}
          className="flex flex-col gap-5 self-start text-2xl font-medium text-section-title text-hero-text md:text-[1.75rem] lg:max-w-75 lg:text-[2rem]"
        >
          The perfect ring
          <br className="hidden lg:inline" /> to say yes.
        </motion.div>

        <div className="grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-3 md:gap-12 lg:gap-20">
          {FOOTER_COLUMNS.map((col, colIndex) => (
            <div key={col.title} className="flex flex-col gap-5">
              <motion.div
                {...getFooterHeadingMotion(hasEntered, colIndex)}
                className="text-[0.8125rem] font-normal text-footer-muted"
              >
                {col.title}
              </motion.div>
              <div className="flex flex-col gap-4 text-[0.9375rem] font-normal text-hero-text md:gap-5">
                {col.items.map((item, idx) => {
                  const linkClass = item.underline
                    ? "w-fit cursor-pointer whitespace-pre-line text-left underline-offset-4 hover:underline active:underline focus:underline"
                    : "whitespace-pre-line";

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
                      {...getFooterItemMotion(hasEntered, colIndex, idx)}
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
              {...getFooterHeadingMotion(hasEntered, FOOTER_COLUMNS.length)}
              className="text-[0.8125rem] font-normal text-footer-muted"
            >
              {FOOTER_ADDITIONAL_LINKS.title}
            </motion.div>
            <div className="flex flex-col gap-4 text-[0.9375rem] font-normal text-hero-text">
              {FOOTER_ADDITIONAL_LINKS.items.map((item, idx) => (
                <motion.div
                  key={idx}
                  {...getFooterItemMotion(
                    hasEntered,
                    FOOTER_COLUMNS.length,
                    idx,
                  )}
                >
                  {item.label}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <motion.div
        {...getFooterDividerMotion(hasEntered)}
        className="-mx-5 mt-12 mb-8 h-0 border-t border-footer-divider md:-mx-8 lg:-mx-15 lg:mt-15 lg:mb-10"
      />

      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end md:gap-4 lg:gap-8">
        <motion.div
          {...getFooterLogoMotion(hasEntered)}
          className="w-full md:w-auto md:shrink-0"
        >
          <Image
            src="/header/logo.webp"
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
              {...getFooterLegalMotion(hasEntered, idx)}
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
