"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Pagination } from "@/component/common/Pagination";
import { StoreSearchForm } from "@/component/location/StoreSearchForm";
import { REGION_FILTERS, useFindStore } from "@/hooks/useFindStore";

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export function StoreResults() {
  const {
    selectedRegion,
    setSelectedRegion,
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
    <div className="lg:pt-7.5">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
        className="flex items-center justify-between gap-4"
      >
        <h3 className="text-2xl font-medium text-subheading text-burgundy-dark">
          Results
        </h3>
        <div className="text-base font-normal text-muted-text lg:text-sm">
          Résultat {stores.length}
        </div>
      </motion.div>

      {/* Mobile Region Filter Pills */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, delay: 0.08, ease: EDITORIAL_EASE }}
        className="mt-5 flex flex-nowrap gap-2.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:hidden"
      >
        {REGION_FILTERS.map((region) => {
          const isSelected = selectedRegion === region;
          return (
            <motion.button
              key={region}
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={() => setSelectedRegion(region)}
              className={`flex h-13.75 shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-lg border-[0.5px] px-7.5 text-sm font-medium leading-none transition-colors ${
                isSelected
                  ? "border-transparent bg-burgundy text-hero-text"
                  : "border-muted-text bg-transparent text-burgundy-dark"
              }`}
            >
              {region}
            </motion.button>
          );
        })}
      </motion.div>

      {/* Mobile Search Bar */}
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, delay: 0.14, ease: EDITORIAL_EASE }}
        className="lg:hidden"
      >
        <StoreSearchForm
          className="mt-5 px-5 py-3.75 transition-shadow duration-300 focus-within:shadow-md"
          inputClassName="text-sm"
        />
      </motion.div>

      {/* Mobile & Tablet: 2-col image cards; Desktop: 4-col white cards */}
      <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10.5 md:grid-cols-3 lg:mt-7.5 lg:grid-cols-4 lg:gap-5">
        {paginatedStores.map((store, idx) => {
          const isActive = activeStore.id === store.id;
          const mobileImg =
            idx % 2 === 0
              ? "/location/store-card-1.svg"
              : "/location/store-card-2.svg";

          return (
            <motion.button
              key={`${selectedRegion}-${currentPage}-${store.id}`}
              type="button"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              whileHover={{
                y: -4,
                transition: { duration: 0.25, ease: EDITORIAL_EASE },
              }}
              whileTap={{
                scale: 0.985,
                transition: { duration: 0.15, ease: EDITORIAL_EASE },
              }}
              transition={{
                duration: 0.65,
                delay: Math.min(idx, 11) * 0.045,
                ease: EDITORIAL_EASE,
              }}
              onClick={() => setActiveStore(store)}
              className={`group flex cursor-pointer flex-col justify-start text-left transition-shadow duration-300 lg:justify-between lg:rounded-lg lg:bg-hero-text lg:p-7.5 ${
                isActive
                  ? "lg:ring-1 lg:ring-burgundy/30 lg:shadow-sm"
                  : "lg:hover:shadow-md"
              }`}
            >
              <div className="mb-5 block aspect-[165/216] w-full overflow-hidden rounded-lg lg:hidden">
                <Image
                  src={mobileImg}
                  alt={store.name}
                  width={165}
                  height={216}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>

              <div className="text-lg font-medium text-card-title text-burgundy-dark lg:text-xl">
                {store.name}
              </div>

              <div className="mt-2.5 text-lg font-extralight text-body text-muted-text lg:mt-15 lg:text-[0.9375rem]">
                <div>{store.address}</div>
                <div className="hidden lg:block">
                  {store.phone} &bull; {store.email}
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, delay: 0.12, ease: EDITORIAL_EASE }}
      >
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          onPrevPage={handlePrevPage}
          onNextPage={handleNextPage}
          className="mt-3 md:mt-5 lg:mt-15"
        />
      </motion.div>
    </div>
  );
}
