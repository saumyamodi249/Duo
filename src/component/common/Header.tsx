"use client";

import Image from "next/image";
import Link from "next/link";
import { useHeader } from "@/hooks/header";
import { NAV_ITEMS } from "@/utils/common";

export function Header() {
  const {
    language,
    isCollectionsOpen,
    isMobileMenuOpen,
    toggleCollections,
    toggleMobileMenu,
    cycleLanguage,
  } = useHeader();

  return (
    <header className="relative z-20 w-full border-b border-hero-text/30 px-5 pt-5 pb-[22px] md:px-12.5 md:pb-[27px]">
      <div className="relative flex items-center justify-between text-[15px] font-medium text-hero-text">
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <Image
            src="/header/logo.svg"
            alt="DUO"
            width={96}
            height={32}
            priority
            className="h-8 w-auto"
          />
        </Link>

        {/* Navigation */}
        <nav className="hidden lg:flex items-center lg:gap-6 xl:gap-10 text-[15px] font-medium leading-none tracking-[0.02em] pt-[11px] pb-[15px] xl:absolute xl:left-1/2 xl:-translate-x-1/2">
          {NAV_ITEMS.map((item) =>
            item.hasDropdown ? (
              <button
                key={item.label}
                type="button"
                onClick={toggleCollections}
                className="flex items-center gap-1.5 cursor-pointer"
                aria-expanded={isCollectionsOpen}
              >
                <div>{item.label}</div>
                <Image
                  src="/header/down.svg"
                  alt=""
                  width={12}
                  height={7}
                  className={`h-[7px] w-3 transition-transform ${isCollectionsOpen ? "rotate-180" : ""}`}
                />
              </button>
            ) : (
              <Link key={item.label} href={item.href}>
                {item.label}
              </Link>
            )
          )}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-5">
          <div className="hidden lg:flex items-center gap-5">
            <button
              type="button"
              aria-label="Search"
              className="cursor-pointer"
            >
            <Image
              src="/header/search.svg"
              alt="Search"
              width={15}
              height={15}
              className="h-[13.5px] w-[13.5px] border-1  "
            />
          </button>

          <div className="h-3.5 border-l border-hero-text" />

          <button
            type="button"
            onClick={cycleLanguage}
            className="flex items-center gap-1 py-[12.79px] text-[15px] font-medium leading-none tracking-[0.02em] cursor-pointer"
          >
            <div>{language}</div>
            <Image
              src="/header/down.svg"
              alt=""
              width={12}
              height={7}
              className="h-[7px] w-3"
            />
            </button>
          </div>

          <Link
            href="#create"
            className="hidden sm:flex items-center gap-10 rounded-[8px] bg-cream px-5 py-3 text-[15px] font-medium leading-[1.4] tracking-[0.02em] text-burgundy"
          >
            <div>Start my creation</div>
            <Image
              src="/header/arrow-up-right.svg"
              alt=""
              width={9}
              height={9}
              className="h-2.5 w-2.5"
            />
          </Link>

          <button
            type="button"
            onClick={toggleMobileMenu}
            aria-label="Toggle Menu"
            aria-expanded={isMobileMenuOpen}
            className="lg:hidden cursor-pointer"
          >
            <Image
              src="/header/MenuBar.svg"
              alt="Menu"
              width={42}
              height={42}
              className="h-[42px] w-[42px]"
            />
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="lg:hidden mt-4 flex flex-col gap-4 border-t border-hero-text/30 pt-4 text-[15px] font-medium text-hero-text">
          {NAV_ITEMS.map((item) => (
            <Link key={item.label} href={item.href} onClick={toggleMobileMenu}>
              {item.label}
            </Link>
          ))}
          <Link
            href="#create"
            onClick={toggleMobileMenu}
            className="sm:hidden flex items-center justify-between rounded-[8px] bg-cream px-5 py-3 text-[15px] font-medium leading-[1.4] tracking-[0.02em] text-burgundy"
          >
            <div>Start my creation</div>
            <Image
              src="/header/arrow-up-right.svg"
              alt=""
              width={9}
              height={9}
              className="h-2.5 w-2.5"
            />
          </Link>
        </div>
      )}
    </header>
  );
}
