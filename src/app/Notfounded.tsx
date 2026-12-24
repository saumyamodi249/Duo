import Image from "next/image";
import Link from "next/link";

export default function Notfounded() {
  return (
    <main className="flex h-dvh w-full flex-col items-center justify-between overflow-hidden bg-cream-light px-5 pt-[34px] pb-[50px] md:px-0">
      <Link href="/" aria-label="DUO Home" className="shrink-0">
        <Image
          src="/notfoundpage/duo-logo.svg"
          alt="DUO"
          width={93}
          height={31}
          priority
          className="h-[31px] w-[93px] object-contain"
        />
      </Link>

      <div className="flex min-h-0 w-full flex-1 items-center justify-center py-4">
        <Image
          src="/notfoundpage/404-ring.svg"
          alt="404"
          width={866}
          height={568}
          priority
          className="h-auto max-h-full w-full max-w-[300px] object-contain sm:max-w-[380px] md:max-w-[540px] lg:max-w-[620px]"
        />
      </div>

      <Link
        href="/"
        className="inline-flex min-h-[48px] w-full max-w-[313px] items-center justify-between gap-2 rounded-[12px] bg-burgundy px-4 py-3 text-[13px] font-medium leading-[1.4] tracking-[0.02em] text-cream sm:gap-3 sm:px-5 sm:py-3.5 md:h-[55px] md:whitespace-nowrap md:pt-[20px] md:pr-[20px] md:pb-[20px] md:pl-[30px] md:text-[15px]"
      >
        <div>Back to homepage</div>
        <Image
          src="/common-assets/arrow-up-right.svg"
          alt=""
          width={9}
          height={9}
          className="h-2.5 w-2.5 shrink-0"
        />
      </Link>
    </main>
  );
}
