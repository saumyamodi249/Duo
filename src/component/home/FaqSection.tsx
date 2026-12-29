"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { LuMinus, LuPlus } from "react-icons/lu";
import { FAQ_ITEMS } from "@/data/home";
import { useFaq } from "@/hooks/useHome";

export function FaqSection() {
  const { openIndex, toggleItem } = useFaq(1);

  return (
    <section className="-mx-2.5 bg-card-bg px-5 py-20 md:px-8 md:py-24 lg:px-12.5 lg:py-40">
      <div className="flex flex-col gap-10 lg:flex-row">
        {/* Left 40% */}
        <div className="w-full lg:w-[40%]">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.75, ease: "easeOut" }}
            className="text-2xl font-medium text-section-title text-burgundy-dark md:text-[1.875rem] lg:text-[2rem]"
          >
            Questions?
            <br />
            We have the answers.
          </motion.div>
        </div>

        {/* Right 60% */}
        <div className="w-full lg:w-[60%]">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.7,
                  delay: 0.1 + index * 0.1,
                  ease: "easeOut",
                }}
                className="border-b border-divider-faq py-7.5 first:pt-0"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(index)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                >
                  <div className="text-lg font-medium text-card-title text-burgundy-dark md:text-[1.1875rem] lg:text-xl">
                    {item.question}
                  </div>
                  <div className="flex h-3 w-3 shrink-0 items-center justify-center text-burgundy">
                    {isOpen ? (
                      <LuMinus size={12} strokeWidth={1.6} aria-hidden="true" />
                    ) : (
                      <LuPlus size={12} strokeWidth={1.6} aria-hidden="true" />
                    )}
                  </div>
                </button>

                {isOpen && (
                  <div className="pt-8">
                    <div className="text-base font-normal text-body text-muted-text">
                      {item.description}
                    </div>

                    <div className="flex flex-col gap-8 pt-8">
                      {item.points.map((point, pIdx) => (
                        <div
                          key={pIdx}
                          className="flex items-center gap-4 text-base font-normal text-body text-muted-text"
                        >
                          <Image
                            src="/home/FaqSection/faq-dot.svg"
                            alt=""
                            width={6}
                            height={6}
                            className="h-1.5 w-1.5 shrink-0"
                          />
                          <div>{point}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
