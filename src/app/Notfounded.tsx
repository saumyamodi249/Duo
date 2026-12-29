import Image from "next/image";
import Link from "next/link";

export default function Notfounded() {
  return (
    <main className="flex h-dvh w-full flex-col items-center justify-between overflow-hidden bg-cream-light px-5 pt-8.5 pb-12.5 md:px-0">
      <Link href="/" aria-label="DUO Home" className="shrink-0">
        <Image
          src="/notfoundpage/duo-logo.svg"
          alt="DUO"
          width={93}
          height={31}
          priority
          className="h-7.75 w-23.25 object-contain"
        />
      </Link>

      <div className="flex min-h-0 w-full flex-1 items-center justify-center py-4">
        <Image
          src="/notfoundpage/404-ring.svg"
          alt="404"
          width={866}
          height={568}
          priority
          className="h-auto max-h-full w-full max-w-75 object-contain sm:max-w-95 md:max-w-135 lg:max-w-155"
        />
      </div>

      <Link
        href="/"
        className="inline-flex min-h-12 w-full max-w-78.25 items-center justify-between gap-2 rounded-[12px] bg-burgundy px-4 py-3 text-[13px] font-medium text-body text-cream sm:gap-3 sm:px-5 sm:py-3.5 md:h-13.75 md:whitespace-nowrap md:pt-5 md:pr-5 md:pb-5 md:pl-7.5 md:text-[16px]"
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
