"use client";

import Image from "next/image";
import { useFaq } from "@/hooks/useHome";
import { FAQ_ITEMS } from "@/data/home";

export function FaqSection() {
  const { openIndex, toggleItem } = useFaq(1);

  return (
    <section className="-mx-2.5 bg-card-bg px-2.5 py-16 md:px-8 md:py-24 lg:px-[50px] lg:py-40">
      <div className="flex flex-col gap-[25px] lg:flex-row">
        {/* Left 40% */}
        <div className="w-full lg:w-[40%]">
          <div className="text-[28px] font-medium leading-[1.1] tracking-[-0.01em] text-burgundy-dark md:text-[30px] lg:text-[32px]">
            Questions?
            <br />
            We have the answers.
          </div>
        </div>

        {/* Right 60% */}
        <div className="w-full lg:w-[60%]">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={item.id}
                className="border-b border-divider-faq py-8 first:pt-0"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(index)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                >
                  <div className="text-[17px] font-medium leading-[1.4] tracking-normal text-burgundy-dark md:text-[19px] lg:text-[20px]">
                    {item.question}
                  </div>
                  <div className="flex h-3 w-3 shrink-0 items-center justify-center text-burgundy">
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 12 12"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      <path
                        d="M1 6H11"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                      />
                      {!isOpen && (
                        <path
                          d="M6 1V11"
                          stroke="currentColor"
                          strokeWidth="1.4"
                          strokeLinecap="round"
                        />
                      )}
                    </svg>
                  </div>
                </button>

                {isOpen && (
                  <div className="pt-8">
                    <div className="text-[15px] font-normal text-body-tracked text-muted-text">
                      {item.description}
                    </div>

                    <div className="flex flex-col gap-[32px] pt-[32px]">
                      {item.points.map((point, pIdx) => (
                        <div
                          key={pIdx}
                          className="flex items-center gap-4 text-[15px] font-normal text-body-tracked text-muted-text"
                        >
                          <Image
                            src="/home/FaqSection/faq-dot.svg"
                            alt=""
                            width={6}
                            height={6}
                            className=" h-1.5 w-1.5 shrink-0"
                          />
                          <div>{point}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
