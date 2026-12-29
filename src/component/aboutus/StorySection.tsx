"use client";

import Image from "next/image";
import { motion } from "motion/react";

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export function StorySection() {
  return (
    <section className="mx-auto w-full max-w-274 px-2.5 py-20 md:px-8 md:py-30 lg:px-0">
      <motion.h2
        initial={{ opacity: 0, y: 44 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
        className="text-4xl font-medium text-section-title text-burgundy-dark md:text-[2.375rem] lg:text-5xl"
      >
        The DUO story began over 200 years ago in Belgium. Today, it blends
        craftsmanship and innovation to create meaningful wedding rings.
      </motion.h2>

      <div className="mt-6 flex flex-col-reverse gap-10 md:mt-12 md:flex-row md:items-start md:justify-between md:gap-7.5 lg:mt-15">
        <div className="flex w-full shrink-0 justify-center md:w-[38%] md:max-w-106 lg:w-106">
          <motion.div
            initial={{
              opacity: 0,
              clipPath: "inset(14% 0% 0% 0% round 0.75rem)",
            }}
            whileInView={{
              opacity: 1,
              clipPath: "inset(0% 0% 0% 0% round 0.75rem)",
            }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1, delay: 0.14, ease: EDITORIAL_EASE }}
            className="w-full overflow-hidden rounded-xl"
          >
            <motion.div
              initial={{ scale: 1.08 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1.25, delay: 0.14, ease: EDITORIAL_EASE }}
              className="w-full"
            >
              <Image
                src="/moblie-img/about-workshop.svg"
                alt="DUO historic goldsmith workshop"
                width={350}
                height={255}
                className="h-auto w-full rounded-xl object-cover md:hidden"
              />
              <Image
                src="/aboutus/workshop.svg"
                alt="DUO historic goldsmith workshop"
                width={424}
                height={255}
                className="hidden h-auto w-full rounded-xl object-cover md:block"
              />
            </motion.div>
          </motion.div>
        </div>

        <div className="flex flex-1 flex-col gap-6 md:max-w-134.5 lg:gap-7.5">
          <motion.p
            initial={{ opacity: 0, y: 34 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, delay: 0.22, ease: EDITORIAL_EASE }}
            className="text-lg font-medium text-subheading text-burgundy-dark md:text-[1.1875rem] lg:text-2xl"
          >
            Since 1810, generation after generation has continued to refine and
            grow this unique expertise. From silver craftsmanship to gold
            jewellery, the family’s know-how has been passed down with care and
            precision, always guided by a deep respect for detail and quality.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, delay: 0.34, ease: EDITORIAL_EASE }}
            className="text-base font-normal text-body text-muted-text md:text-sm lg:text-[0.9375rem]"
          >
            Today, DUO wedding rings are designed and crafted in Belgium,
            combining traditional artisanal skills with modern techniques. Each
            ring is made from carefully selected 18-carat gold and often set
            with high-quality diamonds, ensuring both durability and elegance.
            Behind every creation lies the same philosophy: to transform a
            symbolic object into a lasting memory. A wedding ring is more than
            jewellery, it is a personal story, shaped by time, emotion, and
            commitment, and made to be worn every day of a lifetime.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
