import Link from "next/link";

export default function Notfounded() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-zinc-50 px-6 py-24 font-sans dark:bg-black">
      <main className="flex w-full max-w-lg flex-col items-center gap-6 rounded-2xl border border-black/[.08] bg-white p-10 text-center dark:border-white/[.145] dark:bg-zinc-950">
        <span className="rounded-full bg-black/[.06] px-3 py-1 font-mono text-sm font-medium text-zinc-700 dark:bg-white/[.08] dark:text-zinc-300">
          404
        </span>
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-semibold tracking-tight text-black dark:text-zinc-50">
            Page not found
          </h1>
          <p className="text-base leading-7 text-zinc-600 dark:text-zinc-400">
            The page you are looking for doesn&apos;t exist or has been moved.
          </p>
        </div>
        <Link
          href="/"
          className="flex h-11 items-center justify-center rounded-full bg-foreground px-6 text-sm font-medium text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc]"
        >
          Back to Home
        </Link>
      </main>
    </div>
  );
}
