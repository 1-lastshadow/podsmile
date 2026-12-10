import Link from "next/link";
import { formatAed } from "@/lib/utils";

type Props = {
  price: number;
  compareAt?: number | null;
};

export function StickyCodBar({ price, compareAt }: Props) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-pearl/95 backdrop-blur-md md:hidden">
      <div className="flex items-center justify-between gap-3 px-4 py-3">
        <div>
          <p className="text-sm font-semibold text-ink">{formatAed(price)}</p>
          {compareAt ? (
            <p className="text-xs text-ink-mute line-through">{formatAed(compareAt)}</p>
          ) : null}
        </div>
        <Link
          href="/checkout"
          className="rounded-full bg-aqua px-5 py-2.5 text-sm font-semibold text-white"
        >
          COD — Order now
        </Link>
      </div>
    </div>
  );
}
