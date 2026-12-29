"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { CLIENT_TESTIMONIALS } from "@/data/collections";

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export function ClientsSaySection() {
  return (
    <section className="w-full px-2.5 pt-20 pb-16 md:px-8 md:pt-28 md:pb-20 lg:px-12.5 lg:pt-59.25 lg:pb-30">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
        className="text-4xl font-medium text-section-title text-burgundy-dark md:text-[2.5rem] lg:text-5xl"
      >
        What clients say
      </motion.div>

      <div className="mt-7.5 grid grid-cols-1 gap-5.5 md:mt-10 lg:grid-cols-3">
        {CLIENT_TESTIMONIALS.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            whileHover={{
              y: -5,
              transition: { duration: 0.28, ease: EDITORIAL_EASE },
            }}
            transition={{
              duration: 0.75,
              delay: 0.1 + idx * 0.12,
              ease: EDITORIAL_EASE,
            }}
            className="flex flex-col justify-between rounded-xl border border-testimonial-border p-7.5 transition-shadow duration-300 hover:shadow-md md:p-9"
          >
            <div>
              <Image
                src="/collection/client-quote.svg"
                alt=""
                width={32}
                height={24}
                className="h-auto w-7"
              />

              <div className="py-10 text-lg font-medium text-card-title text-contact-text md:pt-14 md:pb-12 lg:pb-17 lg:text-xl">
                {item.quote}
              </div>
            </div>

            <div className="flex items-center gap-[0.71875rem]">
              {item.avatar ? (
                <Image
                  src={item.avatar}
                  alt={item.name}
                  width={48}
                  height={48}
                  className="h-12 w-12 shrink-0 rounded-full object-cover"
                />
              ) : (
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-client-avatar text-[0.9375rem] font-medium text-hero-text">
                  {item.initials}
                </div>
              )}

              <div className="flex flex-col">
                <div className="text-lg font-medium text-card-title text-burgundy-dark lg:text-xl">
                  {item.name}
                </div>
                <div className="pt-2.5 text-base font-normal text-body text-muted-text lg:text-[0.9375rem]">
                  {item.city}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
