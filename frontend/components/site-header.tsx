import Link from "next/link";
import { brand } from "@/lib/config";

export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 md:px-8">
        <Link
          href="/"
          className="font-display text-xl font-semibold tracking-tight text-ink md:text-2xl"
        >
          {brand}
        </Link>
        <nav className="flex items-center gap-4 text-sm font-medium text-ink-soft">
          <Link href="/checkout" className="transition hover:text-aqua-deep">
            Order COD
          </Link>
        </nav>
      </div>
    </header>
  );
}
