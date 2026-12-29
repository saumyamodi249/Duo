"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useState } from "react";
import { LuChevronDown, LuMenu, LuSearch, LuX } from "react-icons/lu";
import { OurCollection } from "@/component/ourcollection/OurCollection";
import { useHeader } from "@/hooks/useHeader";
import type { HeaderProps } from "@/types/common";
import { NAV_ITEMS } from "@/utils/header";
import { MoblieMenu } from "./MoblieMenu";

function HeaderContent({ variant = "dark" }: HeaderProps) {
  const pathname = usePathname();
  const { language, isMobileMenuOpen, toggleMobileMenu, cycleLanguage } =
    useHeader();
  const [isCollectionsOpen, setIsCollectionsOpen] = useState(false);

  const isCollectionsPage = pathname.startsWith("/our-collection");
  const isLight = variant === "light" || isCollectionsPage;
  const isLightHeader = isLight || isCollectionsOpen;

  const isNavActive = (href?: string, hasDropdown?: boolean) => {
    if (hasDropdown) return isCollectionsPage || isCollectionsOpen;
    if (!href) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      {(isLight || isCollectionsOpen) && (
        <div aria-hidden="true" className="h-[82px] shrink-0 md:h-[94px]" />
      )}
      {isCollectionsOpen && (
        <div
          aria-hidden="true"
          onMouseEnter={() => setIsCollectionsOpen(false)}
          className="fixed inset-0 z-30 hidden bg-black/25 lg:block"
        />
      )}
      <header
        onMouseLeave={() => setIsCollectionsOpen(false)}
        className={`z-40 border-b ${
          isCollectionsOpen
            ? "fixed top-0 right-0 left-0 w-full border-burgundy/15 bg-dropdown-bg px-7.5 pt-7.5 pb-5.5 md:px-10.5 md:pb-6.75 lg:px-15"
            : isLight
              ? "fixed top-2.5 right-2.5 left-2.5 w-auto border-burgundy/15 bg-cream-light px-5 pt-5 pb-5.5 md:px-8 md:pb-6.75 lg:px-12.5"
              : "relative w-full border-hero-text/30 px-5 pt-5 pb-5.5 md:px-8 md:pb-6.75 lg:px-12.5"
        }`}
      >
      <div
        className={`relative flex items-center justify-between text-[15px] font-medium ${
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
        <nav className="relative z-10 hidden select-none items-center pt-2.75 pb-3.75 text-[15px] font-medium text-nav-btn lg:flex lg:gap-6 xl:absolute xl:left-1/2 xl:-translate-x-1/2 xl:gap-10">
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
                onMouseEnter={() => setIsCollectionsOpen(true)}
                onClick={() => setIsCollectionsOpen(false)}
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
              className="flex cursor-pointer items-center gap-1 py-[12.79px] text-[15px] font-medium text-nav-btn"
            >
              <div>{language}</div>
              <LuChevronDown size={14} />
            </button>
          </div>

          <button
            type="button"
            className={`hidden cursor-pointer items-center justify-between rounded-[8px] px-5 py-3 text-[16px] font-medium text-body lg:flex lg:w-52.5 ${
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
        {isCollectionsOpen && (
          <div className="absolute top-full right-0 left-0 z-40 hidden border-t border-burgundy/10 bg-dropdown-bg px-2.5 shadow-lg lg:block">
            <OurCollection onClose={() => setIsCollectionsOpen(false)} />
          </div>
        )}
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
