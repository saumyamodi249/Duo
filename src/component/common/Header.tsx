"use client";

import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { AnimatePresence, motion } from "motion/react";
import { LuChevronDown, LuMenu, LuSearch, LuX } from "react-icons/lu";
import { OurCollection } from "@/component/ourcollection/OurCollection";
import { useHeader } from "@/hooks/useHeader";
import type { HeaderProps } from "@/types/common";
import {
  BACKDROP_MOTION,
  DROPDOWN_MOTION,
  STICKY_MOTION,
} from "@/animation/header";
import { NAV_ITEMS } from "@/utils/header";
import { MoblieMenu } from "./MoblieMenu";
import { SearchBar } from "./SearchBar";

function HeaderContent({ variant = "dark" }: HeaderProps) {
  const {
    language,
    isMobileMenuOpen,
    isCollectionsOpen,
    isSearchOpen,
    isHeaderExpanded,
    isFloating,
    isHeaderVisible,
    isLight,
    isNavActive,
    toggleMobileMenu,
    toggleSearch,
    closeSearch,
    openCollections,
    scheduleCloseCollections,
    closeCollections,
    handleDropdownExitComplete,
    cycleLanguage,
  } = useHeader(variant);

  const showFloatingHeader = isFloating && (isHeaderVisible || isHeaderExpanded);

  const renderBarContent = (useLightStyle: boolean) => (
    <div
      className={`relative flex items-center justify-between text-[0.9375rem] font-medium ${
        useLightStyle ? "text-burgundy-dark" : "text-hero-text"
      }`}
    >
      {/* Logo */}
      <Link href="/" className="flex items-center">
        <Image
          src={
            useLightStyle ? "/notfoundpage/duo-logo.webp" : "/header/logo.webp"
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
              ? useLightStyle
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
      <div className="flex items-center gap-3 lg:gap-5">
        <div className="hidden items-center gap-5 lg:flex">
          <button
            type="button"
            onClick={toggleSearch}
            aria-label="Search"
            aria-expanded={isSearchOpen}
            className="cursor-pointer"
          >
            <LuSearch size={15} />
          </button>

          <div
            className={`h-3.5 border-l ${
              useLightStyle ? "border-burgundy/30" : "border-hero-text"
            }`}
          />

          <button
            type="button"
            onClick={cycleLanguage}
            className="flex cursor-pointer items-center gap-1 py-3.2 text-[0.9375rem] font-medium text-nav-btn"
          >
            <div>{language}</div>
            <LuChevronDown size={14} />
          </button>
        </div>

        <button
          type="button"
          className={`hidden cursor-pointer items-center justify-between rounded-lg px-5 py-3 text-base font-medium text-body lg:flex lg:w-52.5 ${
            useLightStyle
              ? "bg-burgundy text-cream"
              : "bg-cream text-burgundy"
          }`}
        >
          <div>Start my creation</div>
          <Image
            src={
              useLightStyle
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
          onClick={toggleSearch}
          aria-label="Search"
          aria-expanded={isSearchOpen}
          className={`flex h-10.5 w-10.5 cursor-pointer items-center justify-center lg:hidden ${
            useLightStyle ? "text-burgundy" : "text-hero-text"
          }`}
        >
          <LuSearch size={18} />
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
                useLightStyle
                  ? "border-burgundy/30 text-burgundy"
                  : "border-hero-text/50 text-hero-text"
              }`}
            >
              <LuX size={20} />
            </div>
          ) : useLightStyle ? (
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
  );

  const renderCollectionsDropdown = () => (
    <AnimatePresence onExitComplete={handleDropdownExitComplete}>
      {isCollectionsOpen && (
        <motion.div
          key="collections-dropdown"
          onMouseEnter={openCollections}
          {...DROPDOWN_MOTION}
          className="absolute top-full right-0 left-0 z-40 hidden overflow-hidden border-t border-burgundy/10 bg-dropdown-bg px-2.5 shadow-lg will-change-[clip-path,opacity] lg:block"
        >
          <OurCollection onClose={closeCollections} disableCurtain />
        </motion.div>
      )}
    </AnimatePresence>
  );

  const topUseLight = isLight || (!isFloating && isHeaderExpanded);

  return (
    <>
      {!isFloating && isHeaderExpanded && (
        <div aria-hidden="true" className="h-20.5 shrink-0 md:h-23.5" />
      )}
      <AnimatePresence>
        {isCollectionsOpen && (
          <motion.div
            key="collections-backdrop"
            {...BACKDROP_MOTION}
            aria-hidden="true"
            onMouseEnter={closeCollections}
            className="fixed inset-0 z-30 hidden bg-black/25 will-change-[opacity] lg:block"
          />
        )}
      </AnimatePresence>

      {/* Normal top-of-page header (always visible on refresh) */}
      <header
        onMouseLeave={!isFloating ? scheduleCloseCollections : undefined}
        className={`z-40 border-b transition-colors duration-300 ease-out ${
          !isFloating && isHeaderExpanded
            ? "fixed top-0 right-0 left-0 w-full border-burgundy/15 bg-white px-7.5 pt-7.5 pb-5.5 md:px-10.5 md:pb-6.75 lg:px-15"
            : isLight
              ? "relative -mx-2.5 -mt-2.5 w-[calc(100%+1.25rem)] border-burgundy/15 bg-white px-7.5 pt-7.5 pb-5.5 md:px-10.5 md:pb-6.75 lg:px-15"
              : "relative w-full border-hero-text/30 px-5 pt-5 pb-5.5 md:px-8 md:pb-6.75 lg:px-12.5"
        }`}
      >
        {renderBarContent(topUseLight)}
        {!isFloating && renderCollectionsDropdown()}
      </header>

      {/* Floating frosted glass dropdown header when scrolling up */}
      <AnimatePresence>
        {showFloatingHeader && (
          <motion.div
            key="sticky-glass-header"
            onMouseLeave={scheduleCloseCollections}
            {...STICKY_MOTION}
            className={`fixed top-2.5 right-2.5 left-2.5 z-40 border-b px-5 pt-5 pb-5.5 transition-colors duration-300 will-change-[transform,opacity] md:px-8 md:pb-6.75 lg:px-12.5 ${
              isHeaderExpanded
                ? "border-burgundy/15 bg-white"
                : "border-burgundy/10 bg-white shadow-[0_4px_24px_-6px_rgba(69,22,27,0.08)]"
            }`}
          >
            {renderBarContent(true)}
            {renderCollectionsDropdown()}
          </motion.div>
        )}
      </AnimatePresence>

      <SearchBar isOpen={isSearchOpen} onClose={closeSearch} />
      <MoblieMenu isOpen={isMobileMenuOpen} onClose={toggleMobileMenu} />
    </>
  );
}

export function Header(props: HeaderProps) {
  return (
    <Suspense
      fallback={<div aria-hidden="true" className="h-20.5 shrink-0 md:h-23.5" />}
    >
      <HeaderContent {...props} />
    </Suspense>
  );
}
