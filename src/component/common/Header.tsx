"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { LuChevronDown, LuMenu, LuSearch, LuX } from "react-icons/lu";
import { useHeader } from "@/hooks/useHeader";
import type { HeaderProps } from "@/types/common";
import { NAV_ITEMS } from "@/utils/header";
import { MoblieMenu } from "./MoblieMenu";

function HeaderContent({ variant = "dark" }: HeaderProps) {
  const pathname = usePathname();
  const { language, isMobileMenuOpen, toggleMobileMenu, cycleLanguage } =
    useHeader();
  const { scrollY } = useScroll();
  const previousScrollY = useRef(0);
  const [isHeaderVisible, setIsHeaderVisible] = useState(true);

  const isCollectionsPage = pathname.startsWith("/collections");
  const isLight = variant === "light" || isCollectionsPage;

  useMotionValueEvent(scrollY, "change", (currentScrollY) => {
    const previous = previousScrollY.current;

    if (currentScrollY < 1 || currentScrollY < previous) {
      setIsHeaderVisible(true);
    } else if (currentScrollY > previous) {
      setIsHeaderVisible(false);
    }

    previousScrollY.current = currentScrollY;
  });

  const isNavActive = (href?: string, hasDropdown?: boolean) => {
    if (hasDropdown) return isCollectionsPage;
    if (!href) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
    <motion.header
      initial={false}
      animate={{ y: isHeaderVisible ? 0 : "-110%" }}
      transition={{ duration: 0.24, ease: "easeOut" }}
      className={`fixed top-2.5 right-2.5 left-2.5 z-40 w-auto border-b px-5 pt-5 pb-5.5 md:px-8 md:pb-6.75 lg:px-12.5 ${
        isLight
          ? "border-burgundy/15 bg-cream-light"
          : "border-hero-text/30"
      }`}
    >
      <div
        className={`relative flex items-center justify-between text-[15px] font-medium ${
          isLight ? "text-burgundy-dark" : "text-hero-text"
        }`}
      >
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <Image
            src={isLight ? "/notfoundpage/duo-logo.svg" : "/header/logo.svg"}
            alt="DUO"
            width={96}
            height={32}
            priority
            className="h-8 w-auto"
          />
        </Link>

        {/* Navigation */}
        <nav className="relative z-10 hidden select-none items-center pt-2.75 pb-3.75 text-[15px] font-medium text-nav-btn lg:flex lg:gap-6 xl:absolute xl:left-1/2 xl:-translate-x-1/2 xl:gap-10">
          {NAV_ITEMS.map((item) => {
            const active = isNavActive(item.href, item.hasDropdown);
            const desktopLinkClass = `cursor-pointer ${
              active
                ? isLight
                  ? "text-burgundy"
                  : "text-hero-text"
                : ""
            }`;

            return item.hasDropdown ? (
              <Link
                key={item.label}
                href="/collections"
                className={`flex items-center gap-1.5 ${desktopLinkClass}`}
              >
                <div>{item.label}</div>
                <LuChevronDown
                  size={14}
                  className={`${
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
                isLight ? "border-burgundy/30" : "border-hero-text"
              }`}
            />

            <button
              type="button"
              onClick={cycleLanguage}
              className="flex cursor-pointer items-center gap-1 py-[12.79px] text-[15px] font-medium text-nav-btn"
            >
              <div>{language}</div>
              <LuChevronDown size={14} />
            </button>
          </div>

          <button
            type="button"
            className={`hidden cursor-pointer items-center justify-between rounded-[8px] px-5 py-3 text-[15px] font-medium text-body lg:flex lg:w-52.5 ${
              isLight ? "bg-burgundy text-cream" : "bg-cream text-burgundy"
            }`}
          >
            <div>Start my creation</div>
            <Image
              src={
                isLight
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
                className={`flex h-10.5 w-10.5 items-center justify-center rounded-[8px] border ${
                  isLight
                    ? "border-burgundy/30 text-burgundy"
                    : "border-hero-text/50 text-hero-text"
                }`}
              >
                <LuX size={20} />
              </div>
            ) : isLight ? (
              <div className="flex h-10.5 w-10.5 items-center justify-center rounded-[8px] border border-burgundy/30 text-burgundy">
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
    </motion.header>

      <MoblieMenu isOpen={isMobileMenuOpen} onClose={toggleMobileMenu} />
    </>
  );
}

export function Header(props: HeaderProps) {
  return (
    <>
      <div aria-hidden="true" className="h-[82px] shrink-0 md:h-[94px]" />
      <Suspense fallback={null}>
        <HeaderContent {...props} />
      </Suspense>
    </>
  );
}
