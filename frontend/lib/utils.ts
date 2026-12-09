import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatKwd(amount: number | string): string {
  const n = typeof amount === "string" ? Number(amount) : amount;
  return `${n.toFixed(3)} KWD`;
}
