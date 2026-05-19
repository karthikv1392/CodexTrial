import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatMinutes(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}

export function complexityLabel(c: "beginner" | "intermediate" | "advanced") {
  return { beginner: "Beginner", intermediate: "Intermediate", advanced: "Advanced" }[c];
}

export function complexityColor(c: "beginner" | "intermediate" | "advanced") {
  return {
    beginner: "bg-emerald-100 text-emerald-800",
    intermediate: "bg-amber-100 text-amber-800",
    advanced: "bg-rose-100 text-rose-800",
  }[c];
}
