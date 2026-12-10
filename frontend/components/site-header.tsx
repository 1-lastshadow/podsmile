import Link from "next/link";
import { brand } from "@/lib/config";

export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 md:px-8">
        <Link
          href="/"
          className="font-display text-2xl font-semibold tracking-tight text-ink md:text-[1.7rem]"
        >
          {brand}
        </Link>
        <nav className="flex items-center gap-5 text-sm font-medium text-ink-soft">
          <a href="#how" className="hidden transition hover:text-aqua-deep sm:inline">
            How it works
          </a>
          <a href="#faq" className="hidden transition hover:text-aqua-deep md:inline">
            FAQ
          </a>
          <Link
            href="/checkout"
            className="rounded-full bg-ink px-4 py-2 text-pearl transition hover:bg-ink-soft"
          >
            Order COD
          </Link>
        </nav>
      </div>
    </header>
  );
}
