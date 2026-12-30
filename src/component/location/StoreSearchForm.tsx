"use client";

import Image from "next/image";
import { LOCATION_SEARCH_CONTENT } from "@/data/location";
import { useFindStore } from "@/hooks/useFindStore";

export function StoreSearchForm({
  className = "",
  inputClassName = "",
}: {
  className?: string;
  inputClassName?: string;
}) {
  const { query, setQuery, handleSearch } = useFindStore();

  return (
    <form
      onSubmit={handleSearch}
      className={`flex w-full items-center justify-between gap-4 rounded-xl bg-hero-text ${className}`}
    >
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={LOCATION_SEARCH_CONTENT.placeholder}
        aria-label={LOCATION_SEARCH_CONTENT.placeholder}
        className={`min-w-0 flex-1 bg-transparent font-normal text-burgundy-dark placeholder:text-muted-text focus:outline-none ${inputClassName}`}
      />
      <button
        type="submit"
        aria-label={LOCATION_SEARCH_CONTENT.submitAriaLabel}
        className="shrink-0 cursor-pointer"
      >
        <Image
          src="/location/search.svg"
          alt="Search"
          width={15}
          height={15}
          className="h-3.75 w-3.75"
        />
      </button>
    </form>
  );
}
