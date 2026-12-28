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

  const isCollectionsPage = pathname.startsWith("/collections");
  const isLight = variant === "light" || isCollectionsPage;

  const isNavActive = (href?: string, hasDropdown?: boolean) => {
    if (hasDropdown) return isCollectionsPage;
    if (!href) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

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
          {NAV_ITEMS.map((item) => {
            const active = isNavActive(item.href, item.hasDropdown);
            const desktopLinkClass = `cursor-pointer ${
              active
                ? isLight
                  ? "text-burgundy"
                  : "text-hero-text underline decoration-1 underline-offset-8"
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

      <div
        onClick={toggleMobileMenu}
        className={`fixed inset-0 z-50 bg-black/50 transition-opacity duration-300 ease-out lg:hidden ${
          isMobileMenuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className={`w-full bg-cream-light pb-5 text-burgundy-dark shadow-lg transition-transform duration-300 ease-out ${
            isMobileMenuOpen ? "translate-y-0" : "-translate-y-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-burgundy/20 px-5 pt-5 pb-4">
            <Link
              href="/"
              onClick={toggleMobileMenu}
              className="flex items-center"
            >
              <Image
                src="/notfoundpage/duo-logo.svg"
                alt="DUO"
                width={96}
                height={32}
                className="h-8 w-auto"
              />
            </Link>

            <button
              type="button"
              onClick={toggleMobileMenu}
              aria-label="Close Menu"
              className="flex h-[42px] w-[42px] cursor-pointer items-center justify-center rounded-[8px] border border-burgundy/30 text-burgundy"
            >
              <LuX size={20} />
            </button>
          </div>

          <div className="mx-5 flex flex-col gap-2 border-b border-divider-faq py-5 text-[15px] font-medium text-burgundy-dark">
            {NAV_ITEMS.map((item) => {
              const active = isNavActive(item.href, item.hasDropdown);
              const mobileLinkClass = `-mx-3 cursor-pointer rounded-[8px] px-3 py-2.5 text-left ${
                active ? "bg-burgundy/10 text-burgundy" : ""
              }`;

              return item.hasDropdown ? (
                <Link
                  key={item.label}
                  href="/collections"
                  onClick={toggleMobileMenu}
                  className={mobileLinkClass}
                >
                  {item.label}
                </Link>
              ) : item.href ? (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={toggleMobileMenu}
                  className={mobileLinkClass}
                >
                  {item.label}
                </Link>
              ) : (
                <button
                  key={item.label}
                  type="button"
                  onClick={toggleMobileMenu}
                  className={mobileLinkClass}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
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
