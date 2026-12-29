"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { LuChevronRight, LuX } from "react-icons/lu";
import { MobileCollectionsMenu } from "@/component/common/MobileCollectionsMenu";
import { useMobileMenu } from "@/hooks/useMobileMenu";
import type { MoblieMenuProps } from "@/types/common";
import { NAV_ITEMS } from "@/utils/header";

export function MoblieMenu({ isOpen, onClose }: MoblieMenuProps) {
  const {
    isCollectionsViewOpen,
    collectionItems,
    isNavActive,
    openCollectionsView,
    closeCollectionsView,
    handleClose,
  } = useMobileMenu(onClose);

  return (
    <AnimatePresence onExitComplete={closeCollectionsView}>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: "-100%" }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: "-100%" }}
          transition={{ duration: 0.28, ease: "easeOut" }}
          className={`fixed inset-0 z-50 flex flex-col overflow-x-hidden overflow-y-auto p-5 lg:hidden ${
            isCollectionsViewOpen
              ? "justify-start bg-dropdown-bg text-contact-text"
              : "justify-between bg-burgundy-dark text-hero-text"
          }`}
        >
          {/* Top Bar */}
          <div
            className={`flex items-center justify-between border-b px-2.5 pb-5 ${
              isCollectionsViewOpen
                ? "border-card-bg"
                : "border-hero-text/30"
            }`}
          >
            <Link href="/" onClick={handleClose} className="flex items-center">
              <Image
                src={
                  isCollectionsViewOpen
                    ? "/notfoundpage/duo-logo.svg"
                    : "/header/logo.svg"
                }
                alt="DUO"
                width={96}
                height={32}
                className="h-8 w-auto"
              />
            </Link>

            <button
              type="button"
              onClick={handleClose}
              aria-label="Close Menu"
              className={`flex h-10.5 w-10.5 cursor-pointer items-center justify-center rounded-lg border ${
                isCollectionsViewOpen
                  ? "border-divider-faq text-burgundy-dark"
                  : "border-hero-text/50 text-hero-text"
              }`}
            >
              <LuX size={20} />
            </button>
          </div>

          {isCollectionsViewOpen ? (
            <MobileCollectionsMenu
              items={collectionItems}
              onBack={closeCollectionsView}
              onSelect={handleClose}
            />
          ) : (
            <>
              {/* Navigation Links */}
              <nav className="flex flex-col gap-3.75">
                {NAV_ITEMS.map((item) => {
                  const active = isNavActive(item.href, item.hasDropdown);
                  const linkClass =
                    "flex w-full cursor-pointer items-center justify-between gap-2 whitespace-nowrap text-left text-[2rem] font-medium text-hero-title text-hero-text min-[22.5rem]:text-4xl min-[26.875rem]:text-[3.125rem]";
                  const content = (
                    <>
                      <div className="whitespace-nowrap">{item.label}</div>
                      {active && (
                        <LuChevronRight
                          size={20}
                          className="shrink-0 text-hero-text"
                        />
                      )}
                    </>
                  );

                  return item.hasDropdown ? (
                    <button
                      key={item.label}
                      type="button"
                      onClick={openCollectionsView}
                      className={linkClass}
                    >
                      {content}
                    </button>
                  ) : item.href ? (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={handleClose}
                      className={linkClass}
                    >
                      {content}
                    </Link>
                  ) : (
                    <button
                      key={item.label}
                      type="button"
                      onClick={handleClose}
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
                  onClick={handleClose}
                  className="flex h-13.75 w-full cursor-pointer items-center justify-between rounded-xl bg-cream px-7.5 py-5.5 text-base font-medium text-body text-burgundy"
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
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
