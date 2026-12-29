"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";
import type { MobileCollectionsMenuProps } from "@/types/common";

const MENU_EASE = [0.16, 1, 0.3, 1] as const;

export function MobileCollectionsMenu({
  items,
  onBack,
  onSelect,
}: MobileCollectionsMenuProps) {
  return (
    <div className="flex w-full flex-col gap-10 pt-13.25 pb-2.5">
      <motion.button
        type="button"
        onClick={onBack}
        initial={{ opacity: 0, x: -12 }}
        animate={{ opacity: 1, x: 0 }}
        whileTap={{
          x: -4,
          transition: { duration: 0.16, ease: MENU_EASE },
        }}
        transition={{ duration: 0.45, delay: 0.06, ease: MENU_EASE }}
        className="flex w-fit cursor-pointer items-center gap-2 text-base font-normal leading-normal tracking-[0.02em] text-contact-text transition-colors hover:text-burgundy"
      >
        <LuChevronLeft size={16} className="shrink-0" />
        <div>Main menu</div>
      </motion.button>

      <div className="flex w-full flex-col">
        {items.map((item, idx) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, x: 22 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.48,
              delay: 0.1 + idx * 0.03,
              ease: MENU_EASE,
            }}
            className="will-change-[transform,opacity]"
          >
            <Link
              href={item.href}
              onClick={onSelect}
              className={`group flex w-full items-center justify-between border-b border-card-bg py-5 text-2xl font-normal text-section-title transition-colors ${
                item.isActive
                  ? "text-burgundy"
                  : "text-contact-text hover:text-burgundy active:text-burgundy"
              }`}
            >
              <div className="transition-transform duration-300 ease-out group-active:translate-x-1">
                {item.label}
              </div>
              <LuChevronRight
                size={18}
                className={`shrink-0 transition-all duration-300 ease-out group-hover:translate-x-1 group-active:translate-x-1 ${
                  item.isActive
                    ? "text-burgundy"
                    : "text-contact-text group-hover:text-burgundy group-active:text-burgundy"
                }`}
              />
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
