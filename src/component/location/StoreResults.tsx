"use client";

import Image from "next/image";
import { Pagination } from "@/component/common/Pagination";
import { useFindStore } from "@/hooks/useFindStore";

export function StoreResults() {
  const {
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
    <div className="pt-[30px]">
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-[24px] font-medium leading-[1.4] tracking-[-0.01em] text-burgundy-dark">
          Results
        </h3>
        <div className="text-[14px] font-normal text-muted-text">
          Résultat {stores.length}
        </div>
      </div>

      <div className="mt-[30px] grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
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
              className={`flex cursor-pointer flex-col justify-between rounded-[8px] bg-hero-text p-[30px] text-left transition-shadow ${
                isActive ? "ring-1 ring-burgundy/30" : "hover:shadow-sm"
              }`}
            >
              <div className="mb-4 block w-full overflow-hidden rounded-[6px] md:hidden">
                <Image
                  src={mobileImg}
                  alt={store.name}
                  width={165}
                  height={216}
                  className="h-[180px] w-full object-cover"
                />
              </div>

              <div className="text-[20px] font-medium leading-[1.4] tracking-normal text-burgundy-dark">
                {store.name}
              </div>

              <div className="mt-[60px] text-[15px] font-extralight leading-[1.4] tracking-[0.02em] text-muted-text">
                <div>{store.address}</div>
                <div>
                  {store.phone} &bull; {store.email}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-[60px] ">
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          onPrevPage={handlePrevPage}
          onNextPage={handleNextPage}
          className=""
        />
      </div>
    </div>
  );
}
