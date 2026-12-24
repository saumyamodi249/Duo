"use client";

import { LuCheck, LuChevronDown } from "react-icons/lu";
import { useSelectMenu } from "@/hooks/useSelectMenu";
import type { SelectMenuProps } from "@/types/common";

export function SelectMenu({
  value,
  onChange,
  options,
  placeholder = "Select an option",
  ariaLabel,
  className = "",
  menuClassName = "left-0 w-full",
  direction = "down",
}: SelectMenuProps) {
  const { open, setOpen, openUp, ref, listRef, toggle } =
    useSelectMenu(direction);
  const current = options.find((o) => o.value === value);

  return (
    <div ref={ref} className="relative w-full">
      <button
        type="button"
        aria-label={ariaLabel}
        aria-expanded={open}
        onClick={toggle}
        className={`flex w-full cursor-pointer items-center justify-between gap-2 text-left text-[14px] outline-none ${
          current ? "text-burgundy-dark" : "text-muted-text"
        } ${className}`}
      >
        <div className="truncate">{current ? current.label : placeholder}</div>
        <LuChevronDown
          size={15}
          className={`shrink-0 text-muted-text transition-transform ${
            open ? "rotate-180 text-burgundy" : ""
          }`}
        />
      </button>

      {open && (
        <div
          ref={listRef}
          role="listbox"
          className={`absolute z-50 max-h-52 overflow-y-auto rounded-[12px] border border-burgundy/20 bg-hero-text p-1.5 shadow-xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:max-h-64 ${menuClassName} ${
            openUp ? "bottom-full mb-3" : "top-full mt-3"
          }`}
        >
          {options.map((o) => {
            const active = o.value === value;
            return (
              <button
                key={o.value}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => {
                  onChange(o.value);
                  setOpen(false);
                }}
                className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-[8px] px-3 py-2 text-left text-[14px] transition ${
                  active
                    ? "bg-cream font-medium text-burgundy"
                    : "text-burgundy-dark hover:bg-cream-light"
                }`}
              >
                <div className="truncate">{o.label}</div>
                {active && (
                  <LuCheck size={14} className="shrink-0 text-burgundy" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
