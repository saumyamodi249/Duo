"use client";

import Link from "next/link";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";
import type { MobileCollectionsMenuProps } from "@/types/common";

export function MobileCollectionsMenu({
  items,
  onBack,
  onSelect,
}: MobileCollectionsMenuProps) {
  return (
    <div className="flex w-full flex-col gap-10 pt-13.25 pb-2.5">
      <button
        type="button"
        onClick={onBack}
        className="flex w-fit cursor-pointer items-center gap-2 text-base font-normal leading-normal tracking-[0.02em] text-contact-text transition-colors hover:text-burgundy"
      >
        <LuChevronLeft size={16} className="shrink-0" />
        <div>Main menu</div>
      </button>

      <div className="flex w-full flex-col">
        {items.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            onClick={onSelect}
            className={`group flex w-full items-center justify-between border-b border-card-bg py-5 text-2xl font-normal text-section-title transition-colors ${
              item.isActive
                ? "text-burgundy"
                : "text-contact-text hover:text-burgundy active:text-burgundy"
            }`}
          >
            <div>{item.label}</div>
            <LuChevronRight
              size={18}
              className={`shrink-0 transition-colors ${
                item.isActive
                  ? "text-burgundy"
                  : "text-contact-text group-hover:text-burgundy group-active:text-burgundy"
              }`}
            />
          </Link>
        ))}
      </div>
    </div>
  );
}
