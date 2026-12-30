"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { LuChevronRight, LuX } from "react-icons/lu";
import {
  getMobileNavChevronMotion,
  getMobileNavItemMotion,
  MOBILE_COLLECTIONS_VIEW_MOTION,
  MOBILE_MAIN_VIEW_MOTION,
  MOBILE_MENU_CLOSE_TAP,
  MOBILE_MENU_CTA_MOTION,
  MOBILE_MENU_CTA_TAP,
  MOBILE_MENU_PANEL_MOTION,
  MOBILE_MENU_TOPBAR_MOTION,
} from "@/animation/header";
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
          key="mobile-menu-panel"
          {...MOBILE_MENU_PANEL_MOTION}
          className={`fixed inset-0 z-50 flex flex-col overflow-x-hidden overflow-y-auto p-5 transition-colors duration-300 will-change-[clip-path,opacity] lg:hidden ${
            isCollectionsViewOpen
              ? "justify-start bg-dropdown-bg text-contact-text"
              : "bg-burgundy-dark text-hero-text"
          }`}
        >
          {/* Top Bar */}
          <motion.div
            {...MOBILE_MENU_TOPBAR_MOTION}
            className={`flex items-center justify-between border-b px-2.5 pb-5 transition-colors duration-300 ${
              isCollectionsViewOpen ? "border-card-bg" : "border-hero-text/30"
            }`}
          >
            <Link href="/" onClick={handleClose} className="flex items-center">
              <Image
                src={
                  isCollectionsViewOpen
                    ? "/notfoundpage/duo-logo.webp"
                    : "/header/logo.webp"
                }
                alt="DUO"
                width={96}
                height={32}
                className="h-8 w-auto"
              />
            </Link>

            <motion.button
              type="button"
              onClick={handleClose}
              aria-label="Close Menu"
              {...MOBILE_MENU_CLOSE_TAP}
              className={`flex h-10.5 w-10.5 cursor-pointer items-center justify-center rounded-lg border transition-colors duration-300 ${
                isCollectionsViewOpen
                  ? "border-divider-faq text-burgundy-dark"
                  : "border-hero-text/50 text-hero-text"
              }`}
            >
              <LuX size={20} />
            </motion.button>
          </motion.div>

          <AnimatePresence mode="wait" initial={false}>
            {isCollectionsViewOpen ? (
              <motion.div
                key="collections-view"
                {...MOBILE_COLLECTIONS_VIEW_MOTION}
                className="w-full"
              >
                <MobileCollectionsMenu
                  items={collectionItems}
                  onBack={closeCollectionsView}
                  onSelect={handleClose}
                />
              </motion.div>
            ) : (
              <motion.div
                key="main-menu-view"
                {...MOBILE_MAIN_VIEW_MOTION}
                className="flex flex-1 flex-col"
              >
                {/* Navigation Links */}
                <nav className="my-auto flex flex-col gap-3.75 py-8">
                  {NAV_ITEMS.map((item, idx) => {
                    const active = isNavActive(item.href, item.hasDropdown);
                    const linkClass =
                      "group flex w-full cursor-pointer items-center justify-between gap-2 whitespace-nowrap text-left text-[2rem] font-medium text-hero-title text-hero-text min-[22.5rem]:text-4xl min-[26.875rem]:text-[3.125rem]";
                    const content = (
                      <>
                        <div className="whitespace-nowrap transition-transform duration-300 ease-out group-active:translate-x-1.5">
                          {item.label}
                        </div>
                        {active && (
                          <motion.span
                            {...getMobileNavChevronMotion(idx)}
                            className="flex shrink-0 items-center"
                          >
                            <LuChevronRight
                              size={20}
                              className="shrink-0 text-hero-text"
                            />
                          </motion.span>
                        )}
                      </>
                    );

                    return (
                      <div key={item.label} className="overflow-hidden pb-1">
                        <motion.div
                          {...getMobileNavItemMotion(idx)}
                          className="will-change-[transform,opacity]"
                        >
                          {item.hasDropdown ? (
                            <button
                              type="button"
                              onClick={openCollectionsView}
                              className={linkClass}
                            >
                              {content}
                            </button>
                          ) : item.href ? (
                            <Link
                              href={item.href}
                              onClick={handleClose}
                              className={linkClass}
                            >
                              {content}
                            </Link>
                          ) : (
                            <button
                              type="button"
                              onClick={handleClose}
                              className={linkClass}
                            >
                              {content}
                            </button>
                          )}
                        </motion.div>
                      </div>
                    );
                  })}
                </nav>

                {/* Bottom CTA Button */}
                <motion.div
                  {...MOBILE_MENU_CTA_MOTION}
                  className="w-full px-2.5 will-change-[transform,opacity]"
                >
                  <motion.button
                    type="button"
                    onClick={handleClose}
                    {...MOBILE_MENU_CTA_TAP}
                    className="group flex h-13.75 w-full cursor-pointer items-center justify-between rounded-xl bg-cream px-7.5 py-5.5 text-base font-medium text-body text-burgundy"
                  >
                    <div>Start my creation</div>
                    <Image
                      src="/header/arrow-up-right.svg"
                      alt=""
                      width={9}
                      height={9}
                      className="h-2.5 w-2.5 shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </motion.button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
