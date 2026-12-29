"use client";

import { StoreSearchForm } from "@/component/location/StoreSearchForm";

export function SearchBar() {
  return (
    <div className="hidden lg:block">
      <h2 className="text-[2rem] font-medium text-section-title text-burgundy-dark md:text-[2.5rem] lg:text-5xl">
        Find a store
      </h2>

      <StoreSearchForm
        className="mt-5 px-7.5 py-5"
        inputClassName="text-[0.9375rem]"
      />
    </div>
  );
}
