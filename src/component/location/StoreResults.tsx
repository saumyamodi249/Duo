"use client";

import Image from "next/image";
import { Pagination } from "@/component/common/Pagination";
import { REGION_FILTERS, useFindStore } from "@/hooks/useFindStore";

export function StoreResults() {
  const {
    query,
    setQuery,
    selectedRegion,
    setSelectedRegion,
    handleSearch,
    stores,
    paginatedStores,
    activeStore,
    setActiveStore,
    currentPage,
    totalPages,
    setCurrentPage,
    handlePrevPage,
    handleNextPage,
  } = useFindStore();

  return (
    <div className="lg:pt-[30px]">
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-[24px] font-medium leading-[1.4] tracking-[-0.01em] text-burgundy-dark">
          Results
        </h3>
        <div className="text-[16px] font-normal text-muted-text lg:text-[14px]">
          Résultat {stores.length}
        </div>
      </div>

      {/* Mobile Region Filter Pills */}
      <div className="mt-5 flex flex-nowrap gap-2.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:hidden">
        {REGION_FILTERS.map((region) => {
          const isSelected = selectedRegion === region;
          return (
            <button
              key={region}
              type="button"
              onClick={() => setSelectedRegion(region)}
              className={`shrink-0 cursor-pointer whitespace-nowrap rounded-[8px] border-[0.5px] px-[30px] py-[22px] text-[14px] font-medium leading-none transition-colors ${
                isSelected
                  ? "border-transparent bg-burgundy text-hero-text"
                  : "border-muted-text bg-transparent text-burgundy-dark"
              }`}
            >
              {region}
            </button>
          );
        })}
      </div>

      {/* Mobile Search Bar */}
      <form
        onSubmit={handleSearch}
        className="mt-5 flex w-full items-center justify-between gap-4 rounded-[12px] bg-hero-text px-5 py-4 lg:hidden"
      >
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Street, ZIP code, City"
          aria-label="Street, ZIP code, City"
          className="min-w-0 flex-1 bg-transparent text-[14px] font-normal text-burgundy-dark placeholder:text-muted-text focus:outline-none"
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

      {/* Mobile & Tablet: 2-col image cards; Desktop: 4-col white cards */}
      <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-[42px] md:grid-cols-3 lg:mt-[30px] lg:grid-cols-4 lg:gap-5">
        {paginatedStores.map((store, idx) => {
          const isActive = activeStore.id === store.id;
          const mobileImg =
            idx % 2 === 0
              ? "/location/store-card-1.svg"
              : "/location/store-card-2.svg";

          return (
            <button
              key={store.id}
              type="button"
              onClick={() => setActiveStore(store)}
              className={`flex cursor-pointer flex-col justify-between text-left transition-shadow lg:rounded-[8px] lg:bg-hero-text lg:p-[30px] ${
                isActive
                  ? "lg:ring-1 lg:ring-burgundy/30"
                  : "lg:hover:shadow-sm"
              }`}
            >
              <div className="mb-5 block w-full overflow-hidden rounded-[8px] lg:hidden">
                <Image
                  src={mobileImg}
                  alt={store.name}
                  width={165}
                  height={216}
                  className="aspect-[165/216] w-full object-cover"
                />
              </div>

              <div className="text-[18px] font-medium leading-[1.4] tracking-normal text-burgundy-dark lg:text-[20px]">
                {store.name}
              </div>

              <div className="mt-2.5 text-[18px] font-extralight leading-[1.4] tracking-[0.02em] text-muted-text lg:mt-[60px] lg:text-[15px]">
                <div>{store.address}</div>
                <div className="hidden lg:block">
                  {store.phone} &bull; {store.email}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
        onPrevPage={handlePrevPage}
        onNextPage={handleNextPage}
        className="mt-3 md:mt-5 lg:mt-[60px]"
      />
    </div>
  );
}
