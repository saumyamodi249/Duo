import Image from "next/image";
import { FOOTER_COLUMNS, FOOTER_LEGAL_LINKS } from "@/data/footer";

export function Footer() {
  return (
    <footer className="-mx-2.5 -mb-2.5 bg-burgundy px-5 md:px-[60px] pt-20 pb-12 text-cream">
      <div className="flex flex-col lg:flex-row justify-between gap-12 lg:gap-0">
        <div className="flex max-w-[300px] flex-col gap-5 self-start text-2xl md:text-[32px] font-medium leading-[1.1] tracking-[-0.01em] text-hero-text">
          The perfect ring
          <br />
          to say yes.
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-12 md:gap-20">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title} className="flex flex-col gap-5">
              <div className="text-[13px] font-normal text-footer-muted">
                {col.title}
              </div>
              <div className="flex flex-col gap-5 text-[15px] font-normal text-hero-text">
                {col.items.map((item, idx) => (
                  <div key={idx} className="whitespace-pre-line">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-15 mb-10 -mx-5 md:-mx-[60px] h-0 border-t border-footer-divider" />

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div>
          <Image
            src="/header/logo.svg"
            alt="DUO"
            width={440}
            height={146}
            className="h-auto w-[240px] md:w-[440px]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-6 md:gap-10 text-[11px] font-medium tracking-widest text-hero-text">
          {FOOTER_LEGAL_LINKS.map((label, idx) => (
            <button key={idx} type="button" className="cursor-pointer">
              {label}
            </button>
          ))}
        </div>
      </div>
    </footer>
  );
}
