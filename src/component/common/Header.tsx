"use client";

import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { AnimatePresence, motion } from "motion/react";
import { LuChevronDown, LuMenu, LuSearch, LuX } from "react-icons/lu";
import { OurCollection } from "@/component/ourcollection/OurCollection";
import { useHeader } from "@/hooks/useHeader";
import type { HeaderProps } from "@/types/common";
import { NAV_ITEMS } from "@/utils/header";
import { MoblieMenu } from "./MoblieMenu";

const CURTAIN_EASE = [0.37, 0, 0.2, 1] as const;
const CURTAIN_EXIT_EASE = [0.4, 0, 0.2, 1] as const;

function HeaderContent({ variant = "dark" }: HeaderProps) {
  const {
    language,
    isMobileMenuOpen,
    isCollectionsOpen,
    isHeaderExpanded,
    isLight,
    isLightHeader,
    isNavActive,
    toggleMobileMenu,
    openCollections,
    scheduleCloseCollections,
    closeCollections,
    handleDropdownExitComplete,
    cycleLanguage,
  } = useHeader(variant);

  return (
    <>
      {(isLight || isHeaderExpanded) && (
        <div aria-hidden="true" className="h-20.5 shrink-0 md:h-23.5" />
      )}
      <AnimatePresence>
        {isCollectionsOpen && (
          <motion.div
            key="collections-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, pointerEvents: "none" }}
            transition={{ duration: 0.9, ease: CURTAIN_EASE }}
            aria-hidden="true"
            onMouseEnter={closeCollections}
            className="fixed inset-0 z-30 hidden bg-black/25 will-change-[opacity] lg:block"
          />
        )}
      </AnimatePresence>
      <header
        onMouseLeave={scheduleCloseCollections}
        className={`z-40 border-b transition-colors duration-300 ease-out ${
          isHeaderExpanded
            ? "fixed top-0 right-0 left-0 w-full border-burgundy/15 bg-dropdown-bg px-7.5 pt-7.5 pb-5.5 md:px-10.5 md:pb-6.75 lg:px-15"
            : isLight
              ? "fixed top-2.5 right-2.5 left-2.5 w-auto border-burgundy/15 bg-cream-light px-5 pt-5 pb-5.5 md:px-8 md:pb-6.75 lg:px-12.5"
              : "relative w-full border-hero-text/30 px-5 pt-5 pb-5.5 md:px-8 md:pb-6.75 lg:px-12.5"
        }`}
      >
      <div
        className={`relative flex items-center justify-between text-[0.9375rem] font-medium ${
          isLightHeader ? "text-burgundy-dark" : "text-hero-text"
        }`}
      >
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <Image
            src={
              isLightHeader ? "/notfoundpage/duo-logo.svg" : "/header/logo.svg"
            }
            alt="DUO"
            width={96}
            height={32}
            priority
            className="h-8 w-auto"
          />
        </Link>

        {/* Navigation */}
        <nav className="relative z-10 hidden select-none items-center pt-2.75 pb-3.75 text-[0.9375rem] font-medium text-nav-btn lg:flex lg:gap-6 xl:absolute xl:left-1/2 xl:-translate-x-1/2 xl:gap-10">
          {NAV_ITEMS.map((item) => {
            const active = isNavActive(item.href, item.hasDropdown);
            const desktopLinkClass = `cursor-pointer ${
              active
                ? isLightHeader
                  ? "text-burgundy"
                  : "text-hero-text"
                : ""
            }`;

            return item.hasDropdown ? (
              <Link
                key={item.label}
                href="/our-collection/collection"
                onMouseEnter={openCollections}
                onClick={closeCollections}
                className={`flex items-center gap-1.5 ${desktopLinkClass}`}
              >
                <div>{item.label}</div>
                <LuChevronDown
                  size={14}
                  className={`transition-transform ${
                    active ? "rotate-180" : ""
                  }`}
                />
              </Link>
            ) : item.href ? (
              <Link
                key={item.label}
                href={item.href}
                className={desktopLinkClass}
              >
                {item.label}
              </Link>
            ) : (
              <button
                key={item.label}
                type="button"
                className={desktopLinkClass}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-5">
          <div className="hidden items-center gap-5 lg:flex">
            <button
              type="button"
              aria-label="Search"
              className="cursor-pointer"
            >
              <LuSearch size={15} />
            </button>

            <div
              className={`h-3.5 border-l ${
                isLightHeader ? "border-burgundy/30" : "border-hero-text"
              }`}
            />

            <button
              type="button"
              onClick={cycleLanguage}
              className="flex cursor-pointer items-center gap-1 py-[0.8rem] text-[0.9375rem] font-medium text-nav-btn"
            >
              <div>{language}</div>
              <LuChevronDown size={14} />
            </button>
          </div>

          <button
            type="button"
            className={`hidden cursor-pointer items-center justify-between rounded-lg px-5 py-3 text-base font-medium text-body lg:flex lg:w-52.5 ${
              isLightHeader
                ? "bg-burgundy text-cream"
                : "bg-cream text-burgundy"
            }`}
          >
            <div>Start my creation</div>
            <Image
              src={
                isLightHeader
                  ? "/common-assets/arrow-up-right.svg"
                  : "/header/arrow-up-right.svg"
              }
              alt=""
              width={9}
              height={9}
              className="h-2.5 w-2.5"
            />
          </button>

          <button
            type="button"
            onClick={toggleMobileMenu}
            aria-label="Toggle Menu"
            aria-expanded={isMobileMenuOpen}
            className="cursor-pointer lg:hidden"
          >
            {isMobileMenuOpen ? (
              <div
                className={`flex h-10.5 w-10.5 items-center justify-center rounded-lg border ${
                  isLight
                    ? "border-burgundy/30 text-burgundy"
                    : "border-hero-text/50 text-hero-text"
                }`}
              >
                <LuX size={20} />
              </div>
            ) : isLight ? (
              <div className="flex h-10.5 w-10.5 items-center justify-center rounded-lg border border-burgundy/30 text-burgundy">
                <LuMenu size={20} />
              </div>
            ) : (
              <Image
                src="/header/MenuBar.svg"
                alt="Menu"
                width={42}
                height={42}
                className="h-10.5 w-10.5"
              />
            )}
          </button>
        </div>
      </div>
        <AnimatePresence onExitComplete={handleDropdownExitComplete}>
          {isCollectionsOpen && (
            <motion.div
              key="collections-dropdown"
              onMouseEnter={openCollections}
              initial={{
                clipPath: "inset(0% 0% 100% 100%)",
                opacity: 0.92,
              }}
              animate={{
                clipPath: "inset(0% 0% 0% 0%)",
                opacity: 1,
                transition: {
                  clipPath: { duration: 1.25, ease: CURTAIN_EASE },
                  opacity: { duration: 0.45, ease: "easeOut" },
                },
              }}
              exit={{
                clipPath: "inset(0% 0% 100% 100%)",
                opacity: 0.4,
                pointerEvents: "none",
                transition: {
                  clipPath: { duration: 0.85, ease: CURTAIN_EXIT_EASE },
                  opacity: { duration: 0.45, delay: 0.35, ease: "easeIn" },
                },
              }}
              className="absolute top-full right-0 left-0 z-40 hidden overflow-hidden border-t border-burgundy/10 bg-dropdown-bg px-2.5 shadow-lg will-change-[clip-path,opacity] lg:block"
            >
              <OurCollection onClose={closeCollections} disableCurtain />
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <MoblieMenu isOpen={isMobileMenuOpen} onClose={toggleMobileMenu} />
    </>
  );
}

export function Header(props: HeaderProps) {
  return (
    <Suspense fallback={null}>
      <HeaderContent {...props} />
    </Suspense>
  );
}
