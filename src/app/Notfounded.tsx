import Image from "next/image";
import Link from "next/link";

export default function Notfounded() {
  return (
    <main className="flex h-dvh w-full flex-col items-center justify-between overflow-hidden bg-cream-light pt-[34px] pb-[50px]">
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
          className="max-h-full w-auto max-w-[620px] object-contain"
        />
      </div>

      <Link
        href="/"
        className="inline-flex h-[55px] w-full max-w-[313px] items-center justify-between rounded-[12px] bg-burgundy pt-[20px] pr-[20px] pb-[20px] pl-[30px] text-[15px] font-medium leading-[1.4] tracking-[0.02em] text-cream"
      >
        <div>Back to homepage</div>
        <Image
          src="/common-assets/arrow-up-right.svg"
          alt=""
          width={9}
          height={9}
          className="h-2.5 w-2.5"
        />
      </Link>
    </main>
  );
}
