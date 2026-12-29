"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { LuChevronRight, LuX } from "react-icons/lu";
import { NAV_ITEMS } from "@/utils/header";

interface MoblieMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MoblieMenu({ isOpen, onClose }: MoblieMenuProps) {
  const pathname = usePathname();
  const isCollectionsPage = pathname.startsWith("/our-collection");

  const isNavActive = (href?: string, hasDropdown?: boolean) => {
    if (hasDropdown) return isCollectionsPage;
    if (!href) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: "-100%" }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: "-100%" }}
          transition={{ duration: 0.28, ease: "easeOut" }}
          className="fixed inset-0 z-50 flex flex-col justify-between overflow-x-hidden overflow-y-auto bg-[#45161B] p-5 text-[#FFFFFF] lg:hidden"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between border-b border-hero-text/30 px-2.5 pb-5">
            <Link href="/" onClick={onClose} className="flex items-center">
              <Image
                src="/header/logo.svg"
                alt="DUO"
                width={96}
                height={32}
                className="h-8 w-auto"
              />
            </Link>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close Menu"
              className="flex h-10.5 w-10.5 cursor-pointer items-center justify-center rounded-[8px] border border-hero-text/50 text-[#FFFFFF]"
            >
              <LuX size={20} />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-col gap-[15px]">
            {NAV_ITEMS.map((item) => {
              const active = isNavActive(item.href, item.hasDropdown);
              const linkClass =
                "flex w-full cursor-pointer items-center justify-between gap-2 whitespace-nowrap text-left text-[32px] font-medium text-hero-title text-[#FFFFFF] min-[360px]:text-[36px] min-[430px]:text-[50px]";
              const content = (
                <>
                  <div className="whitespace-nowrap">{item.label}</div>
                  {active && (
                    <LuChevronRight
                      size={20}
                      className="shrink-0 text-[#FFFFFF]"
                    />
                  )}
                </>
              );

              return item.hasDropdown ? (
                <Link
                  key={item.label}
                  href="/our-collection/collection"
                  onClick={onClose}
                  className={linkClass}
                >
                  {content}
                </Link>
              ) : item.href ? (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={onClose}
                  className={linkClass}
                >
                  {content}
                </Link>
              ) : (
                <button
                  key={item.label}
                  type="button"
                  onClick={onClose}
                  className={linkClass}
                >
                  {content}
                </button>
              );
            })}
          </nav>

          {/* Bottom CTA Button */}
          <div className="w-full px-2.5">
            <button
              type="button"
              onClick={onClose}
              className="flex h-[55px] w-full cursor-pointer items-center justify-between rounded-[12px] bg-[#F2EDDF] px-[30px] py-[22px] text-[16px] font-medium text-body text-[#75242D]"
            >
              <div>Start my creation</div>
              <Image
                src="/header/arrow-up-right.svg"
                alt=""
                width={9}
                height={9}
                className="h-2.5 w-2.5 shrink-0"
              />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
