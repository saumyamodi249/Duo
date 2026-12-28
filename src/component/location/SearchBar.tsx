"use client";

import Image from "next/image";
import { useFindStore } from "@/hooks/useFindStore";

export function SearchBar() {
  const { query, setQuery, handleSearch } = useFindStore();

  return (
    <div className="hidden lg:block">
      <h2 className="text-[32px] font-medium leading-[1.1] tracking-[-0.01em] text-burgundy-dark md:text-[40px] lg:text-[48px]">
        Find a store
      </h2>

      <form
        onSubmit={handleSearch}
        className="mt-5 flex w-full items-center justify-between gap-4 rounded-[12px] bg-hero-text px-[30px] py-[20px]"
      >
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Street, ZIP code, City"
          aria-label="Street, ZIP code, City"
          className="min-w-0 flex-1 bg-transparent text-[15px] font-normal text-burgundy-dark placeholder:text-muted-text focus:outline-none"
        />
        <button
          type="submit"
          aria-label="Search stores"
          className="shrink-0 cursor-pointer"
        >
          <Image
            src="/location/search.svg"
            alt="Search"
            width={15}
            height={15}
            className="h-[15px] w-[15px]"
          />
        </button>
      </form>
    </div>
  );
}
