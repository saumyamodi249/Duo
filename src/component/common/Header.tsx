"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { LuChevronDown, LuMenu, LuSearch, LuX } from "react-icons/lu";
import { useHeader } from "@/hooks/useHeader";
import type { HeaderProps } from "@/types/common";
import { NAV_ITEMS } from "@/utils/header";

function HeaderContent({ variant = "dark" }: HeaderProps) {
  const pathname = usePathname();
  const { language, isMobileMenuOpen, toggleMobileMenu, cycleLanguage } =
    useHeader();

  const isCollectionsPage = pathname === "/collections";
  const isLight = variant === "light" || pathname.startsWith("/collections");

  return (
    <header
      className={`relative z-40 w-full border-b px-5 pt-5 pb-[22px] md:px-8 md:pb-[27px] lg:px-12.5 ${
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
        <nav className="relative z-10 hidden select-none items-center pt-[11px] pb-[15px] text-[15px] font-medium text-nav-tracked lg:flex lg:gap-6 xl:absolute xl:left-1/2 xl:-translate-x-1/2 xl:gap-10">
          {NAV_ITEMS.map((item) =>
            item.hasDropdown ? (
              <Link
                key={item.label}
                href="/collections"
                className={`flex cursor-pointer items-center gap-1.5 ${
                  isCollectionsPage ? "text-burgundy" : ""
                }`}
              >
                <div>{item.label}</div>
                <LuChevronDown
                  size={14}
                  className={`transition-transform ${
                    isCollectionsPage ? "rotate-180 text-burgundy" : ""
                  }`}
                />
              </Link>
            ) : item.href ? (
              <Link
                key={item.label}
                href={item.href}
                className="cursor-pointer"
              >
                {item.label}
              </Link>
            ) : (
              <button
                key={item.label}
                type="button"
                className="cursor-pointer"
              >
                {item.label}
              </button>
            )
          )}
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
              className="flex cursor-pointer items-center gap-1 py-[12.79px] text-[15px] font-medium text-nav-tracked"
            >
              <div>{language}</div>
              <LuChevronDown size={14} />
            </button>
          </div>

          <button
            type="button"
            className={`hidden cursor-pointer items-center justify-between rounded-[8px] px-5 py-3 text-[15px] font-medium text-body-tracked lg:flex lg:w-[210px] ${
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
                className={`flex h-[42px] w-[42px] items-center justify-center rounded-[8px] border ${
                  isLight
                    ? "border-burgundy/30 text-burgundy"
                    : "border-hero-text/50 text-hero-text"
                }`}
              >
                <LuX size={20} />
              </div>
            ) : isLight ? (
              <div className="flex h-[42px] w-[42px] items-center justify-center rounded-[8px] border border-burgundy/30 text-burgundy">
                <LuMenu size={20} />
              </div>
            ) : (
              <Image
                src="/header/MenuBar.svg"
                alt="Menu"
                width={42}
                height={42}
                className="h-[42px] w-[42px]"
              />
            )}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div
          className={`mt-4 flex flex-col gap-4 border-t pt-4 text-[15px] font-medium lg:hidden ${
            isLight
              ? "border-burgundy/20 text-burgundy-dark"
              : "border-hero-text/30 text-hero-text"
          }`}
        >
          {NAV_ITEMS.map((item) =>
            item.hasDropdown ? (
              <Link
                key={item.label}
                href="/collections"
                onClick={toggleMobileMenu}
                className="cursor-pointer text-left"
              >
                {item.label}
              </Link>
            ) : item.href ? (
              <Link
                key={item.label}
                href={item.href}
                onClick={toggleMobileMenu}
                className="cursor-pointer text-left"
              >
                {item.label}
              </Link>
            ) : (
              <button
                key={item.label}
                type="button"
                onClick={toggleMobileMenu}
                className="cursor-pointer text-left"
              >
                {item.label}
              </button>
            )
          )}
        </div>
      )}
    </header>
  );
}

export function Header(props: HeaderProps) {
  return (
    <Suspense fallback={null}>
      <HeaderContent {...props} />
    </Suspense>
  );
}
