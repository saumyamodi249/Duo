"use client";

import Image from "next/image";
import { SelectMenu } from "@/component/common/SelectMenu";
import { CONTACT_INFO, CONTACT_SUBJECTS } from "@/data/contact";
import { useContactForm } from "@/hooks/useContactForm";

export function Form() {
  const { form, handleFieldChange, toggleAgreed, handleSubmit } =
    useContactForm();

  return (
    <section className="w-full bg-cream-light px-[9.5px] py-20 md:px-8 md:py-24 lg:px-[51px] lg:py-30">
      <div className="flex flex-col justify-between gap-10 md:gap-12 lg:flex-row lg:gap-0">
        {/* Left: 30% */}
        <div className="w-full lg:w-[50%]">
          <div className="text-[36px] font-medium leading-[1.1] tracking-[-0.01em] text-burgundy-dark md:text-[42px] lg:text-[48px]">
            Infos contact
          </div>

          <div className="flex flex-col gap-[10px] pt-[30px] text-[16px] font-normal text-contact-text md:gap-[15px] md:pt-5 md:text-[15px]">
            {CONTACT_INFO.map((item) => (
              <div key={item.id} className="flex items-center gap-3">
                <Image
                  src={item.icon}
                  alt=""
                  width={16}
                  height={16}
                  className="h-4 w-4 shrink-0"
                />
                <div>{item.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: 70% */}
        <form
          onSubmit={handleSubmit}
          className="flex w-full lg:w-[70%] flex-col gap-[10px] md:gap-6"
        >
          <div className="grid grid-cols-1 gap-[10px] md:grid-cols-2">
            <div className="flex flex-col gap-3 rounded-[12px] border border-transparent bg-hero-text px-5 py-4 focus-within:border-burgundy">
              <div className="text-[11px] font-medium leading-[1.5] tracking-[0.15em] uppercase text-burgundy">
                First Name
              </div>
              <input
                type="text"
                value={form.firstName}
                onChange={(e) => handleFieldChange("firstName", e.target.value)}
                placeholder="Macke..."
                className="w-full bg-transparent text-[14px] text-burgundy-dark placeholder:text-muted-text/70 focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-3 rounded-[12px] border border-transparent bg-hero-text px-5 py-4 focus-within:border-burgundy">
              <div className="text-[11px] font-medium leading-[1.5] tracking-[0.15em] uppercase text-burgundy">
                Last Name
              </div>
              <input
                type="text"
                value={form.lastName}
                onChange={(e) => handleFieldChange("lastName", e.target.value)}
                placeholder="Benoit"
                className="w-full bg-transparent text-[14px] text-burgundy-dark placeholder:text-burgundy-dark focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-[10px] md:grid-cols-2">
            <div className="flex flex-col gap-3 rounded-[12px] border border-transparent bg-hero-text px-5 py-4 focus-within:border-burgundy">
              <div className="text-[11px] font-medium leading-[1.5] tracking-[0.15em] uppercase text-burgundy">
                Email
              </div>
              <input
                type="email"
                value={form.email}
                onChange={(e) => handleFieldChange("email", e.target.value)}
                placeholder="Name@email.com"
                className="w-full bg-transparent text-[14px] text-burgundy-dark placeholder:text-muted-text/70 focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-3 rounded-[12px] border border-transparent bg-hero-text px-5 py-4 focus-within:border-burgundy">
              <div className="text-[11px] font-medium leading-[1.5] tracking-[0.15em] uppercase text-burgundy">
                Phone
              </div>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => handleFieldChange("phone", e.target.value)}
                placeholder="+32 475 89 23 14"
                className="w-full bg-transparent text-[14px] text-burgundy-dark placeholder:text-muted-text/70 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-col gap-3 rounded-[12px] border border-transparent bg-hero-text px-5 py-4 focus-within:border-burgundy">
            <div className="text-[11px] font-medium leading-[1.5] tracking-[0.15em] uppercase text-burgundy">
              Sujets
            </div>
            <SelectMenu
              value={form.subject}
              onChange={(val) => handleFieldChange("subject", val)}
              placeholder="Choisissez un sujet"
              ariaLabel="Sujets"
              menuClassName="-inset-x-[21px]"
              options={CONTACT_SUBJECTS.map((s) => ({ label: s, value: s }))}
            />
          </div>

          <div className="flex flex-col gap-3 rounded-[12px] border border-transparent bg-hero-text px-5 py-4 focus-within:border-burgundy">
            <div className="text-[11px] font-medium leading-[1.5] tracking-[0.15em] uppercase text-burgundy">
              Message
            </div>
            <textarea
              rows={6}
              value={form.message}
              onChange={(e) => handleFieldChange("message", e.target.value)}
              placeholder="Votre message..."
              className="w-full resize-none bg-transparent text-[14px] text-burgundy-dark placeholder:text-muted-text/70 focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={toggleAgreed}
              aria-pressed={form.agreed}
              className="flex h-4 w-4 cursor-pointer items-center justify-center rounded-[3px] bg-burgundy text-hero-text"
            >
              {form.agreed && (
                <svg
                  width="10"
                  height="8"
                  viewBox="0 0 10 8"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M1 4L3.5 6.5L9 1"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </button>
            <div className="text-[13px] text-burgundy-dark">
              I agree to the{" "}
              <button type="button" className="underline cursor-pointer">
                privacy policy
              </button>
            </div>
          </div>

          <div className="pt-2 md:pt-1 lg:pt-0">
            <button
              type="submit"
              className="inline-flex w-full max-w-[350px] cursor-pointer items-center justify-between gap-2 rounded-[8px] bg-burgundy px-4 py-3.5 text-[14px] font-medium text-nav-tracked text-cream sm:gap-3 sm:px-5 sm:py-4 md:w-[260px] md:whitespace-nowrap md:px-[30px] md:py-[22px] md:text-[15px]"
            >
              <div>Send your message</div>
              <Image
                src="/common-assets/arrow-up-right.svg"
                alt=""
                width={9}
                height={9}
                className="h-2.5 w-2.5 shrink-0"
              />
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
