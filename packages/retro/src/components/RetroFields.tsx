import type { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";
import { cn } from "../utils/cn";

export function RetroInput({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn("retro-field w-full rounded-[4px] px-2.5 py-1.5 text-xs", className)} {...props} />;
}

export function RetroTextarea({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea className={cn("retro-field w-full rounded-[4px] px-2.5 py-1.5 text-xs", className)} {...props} />
  );
}

export function RetroSelect({ className, ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return <select className={cn("retro-field w-full rounded-[4px] px-2.5 py-1.5 text-xs", className)} {...props} />;
}
