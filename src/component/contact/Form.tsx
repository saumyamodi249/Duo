"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { LuCheck } from "react-icons/lu";
import {
  CONTACT_CHECK_MOTION,
  CONTACT_CHECKBOX_TAP,
  CONTACT_MESSAGE_MOTION,
  CONTACT_PRIVACY_MOTION,
  CONTACT_SUBJECT_MOTION,
  CONTACT_SUBMIT_BUTTON_MOTION,
  CONTACT_SUBMIT_WRAPPER_MOTION,
  CONTACT_TITLE_MOTION,
  getContactInfoMotion,
  getContactRowMotion,
} from "@/animation/contact";
import { SelectMenu } from "@/component/common/SelectMenu";
import {
  CONTACT_FORM_CONTENT,
  CONTACT_INFO,
  CONTACT_SUBJECTS,
  TEXT_FIELD_ROWS,
} from "@/data/contact";
import { useContactForm } from "@/hooks/useContactForm";

export function Form() {
  const { form, handleFieldChange, toggleAgreed, handleSubmit } =
    useContactForm();

  return (
    <section className="w-full bg-cream-light px-2.5 py-20 md:px-8 md:py-24 lg:px-12.75 lg:py-30">
      <div className="flex flex-col justify-between gap-10 md:gap-12 lg:flex-row lg:gap-0">
        {/* Left: Contact Info */}
        <div className="w-full lg:w-[50%]">
          <motion.div
            {...CONTACT_TITLE_MOTION}
            className="text-4xl font-medium text-section-title text-burgundy-dark md:text-[2.625rem] lg:text-5xl"
          >
            {CONTACT_FORM_CONTENT.heading}
          </motion.div>

          <div className="flex flex-col gap-2.5 pt-7.5 text-base font-normal text-contact-text md:gap-3.75 md:pt-5 md:text-[0.9375rem]">
            {CONTACT_INFO.map((item, idx) => (
              <motion.div
                key={item.id}
                {...getContactInfoMotion(idx)}
                className="flex w-fit items-center gap-3"
              >
                <Image
                  src={item.icon}
                  alt=""
                  width={16}
                  height={16}
                  className="h-4 w-4 shrink-0"
                />
                <div>{item.label}</div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right: Contact Form */}
        <form
          onSubmit={handleSubmit}
          className="flex w-full flex-col gap-2.5 md:gap-6 lg:w-[70%]"
        >
          {TEXT_FIELD_ROWS.map((row, rowIdx) => (
            <motion.div
              key={rowIdx}
              {...getContactRowMotion(rowIdx)}
              className="grid grid-cols-1 gap-2.5 md:grid-cols-2"
            >
              {row.map((field) => (
                <div
                  key={field.key}
                  className="flex h-15.75 flex-col justify-center gap-1 rounded-xl border border-transparent bg-hero-text px-5 py-2 transition-[border-color,box-shadow] duration-300 focus-within:border-burgundy focus-within:shadow-sm"
                >
                  <div className="text-[0.6875rem] font-medium text-form-label uppercase text-burgundy">
                    {field.label}
                  </div>
                  <input
                    type={field.type}
                    value={form[field.key]}
                    onChange={(e) => handleFieldChange(field.key, e.target.value)}
                    placeholder={field.placeholder}
                    className={`w-full bg-transparent text-sm text-burgundy-dark focus:outline-none ${
                      field.placeholderClassName ?? "placeholder:text-muted-text/70"
                    }`}
                  />
                </div>
              ))}
            </motion.div>
          ))}

          <motion.div
            {...CONTACT_SUBJECT_MOTION}
            className="relative z-20 flex h-15.75 flex-col justify-center gap-1 rounded-xl border border-transparent bg-hero-text px-5 py-2 transition-[border-color,box-shadow] duration-300 focus-within:border-burgundy focus-within:shadow-sm"
          >
            <div className="text-[0.6875rem] font-medium text-form-label uppercase text-burgundy">
              {CONTACT_FORM_CONTENT.subjectLabel}
            </div>
            <SelectMenu
              value={form.subject}
              onChange={(val) => handleFieldChange("subject", val)}
              placeholder={CONTACT_FORM_CONTENT.subjectPlaceholder}
              ariaLabel={CONTACT_FORM_CONTENT.subjectLabel}
              menuClassName="-inset-x-5.25"
              options={CONTACT_SUBJECTS.map((s) => ({ label: s, value: s }))}
            />
          </motion.div>

          <motion.div
            {...CONTACT_MESSAGE_MOTION}
            className="flex flex-col gap-3 rounded-xl border border-transparent bg-hero-text px-5 py-4 transition-[border-color,box-shadow] duration-300 focus-within:border-burgundy focus-within:shadow-sm"
          >
            <div className="text-[0.6875rem] font-medium text-form-label uppercase text-burgundy">
              {CONTACT_FORM_CONTENT.messageLabel}
            </div>
            <textarea
              rows={6}
              value={form.message}
              onChange={(e) => handleFieldChange("message", e.target.value)}
              placeholder={CONTACT_FORM_CONTENT.messagePlaceholder}
              className="w-full resize-none bg-transparent text-sm text-burgundy-dark placeholder:text-muted-text/70 focus:outline-none"
            />
          </motion.div>

          <motion.div
            {...CONTACT_PRIVACY_MOTION}
            className="my-2.5 flex items-center gap-3 md:my-0"
          >
            <motion.button
              type="button"
              onClick={toggleAgreed}
              aria-pressed={form.agreed}
              {...CONTACT_CHECKBOX_TAP}
              className="flex h-4 w-4 cursor-pointer items-center justify-center rounded-checkbox bg-burgundy text-hero-text"
            >
              <AnimatePresence initial={false}>
                {form.agreed && (
                  <motion.span
                    key="check"
                    {...CONTACT_CHECK_MOTION}
                    className="flex items-center justify-center"
                  >
                    <LuCheck size={10} strokeWidth={2.5} aria-hidden="true" />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
            <div className="text-[0.8125rem] text-burgundy-dark">
              {CONTACT_FORM_CONTENT.privacyPrefix}{" "}
              <button type="button" className="cursor-pointer underline">
                {CONTACT_FORM_CONTENT.privacyLink}
              </button>
            </div>
          </motion.div>

          <motion.div
            {...CONTACT_SUBMIT_WRAPPER_MOTION}
            className="pt-2 md:pt-1 lg:pt-0"
          >
            <motion.button
              type="submit"
              {...CONTACT_SUBMIT_BUTTON_MOTION}
              className="group inline-flex w-full max-w-87.5 cursor-pointer items-center justify-between gap-2 rounded-lg bg-burgundy px-4 py-3.5 text-sm font-medium text-nav-btn text-cream shadow-sm transition-shadow duration-300 hover:shadow-md sm:gap-3 sm:px-5 sm:py-4 md:w-65 md:whitespace-nowrap md:px-7.5 md:py-5.5 md:text-base"
            >
              <div>{CONTACT_FORM_CONTENT.submitLabel}</div>
              <Image
                src="/common-assets/arrow-up-right.svg"
                alt=""
                width={9}
                height={9}
                className="h-2.5 w-2.5 shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </motion.button>
          </motion.div>
        </form>
      </div>
    </section>
  );
}
