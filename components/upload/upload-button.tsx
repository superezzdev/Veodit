"use client";

import React from "react";
import { Upload } from "lucide-react";
import { cn } from "@/lib/utils";

export interface UploadButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode;
  icon?: React.ReactNode;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "default" | "lg" | "sm";
}

export function UploadButton({
  children,
  icon = <Upload className="size-4" />,
  variant = "primary",
  size = "default",
  className,
  disabled,
  ...props
}: UploadButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 font-semibold transition-all duration-200 select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500/50 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none active:scale-[0.98]";

  const variantStyles = {
    primary:
      "bg-gradient-to-r from-violet-600 to-cyan-500 text-white rounded-xl shadow-xl shadow-violet-500/25 hover:opacity-90 hover:shadow-violet-500/40 border border-white/10",
    secondary:
      "bg-white/10 text-zinc-100 rounded-xl border border-white/15 hover:bg-white/15 hover:text-white backdrop-blur-md",
    outline:
      "bg-transparent text-zinc-300 rounded-xl border border-white/15 hover:bg-white/5 hover:text-white hover:border-white/25",
    ghost:
      "bg-transparent text-zinc-400 rounded-xl hover:bg-white/5 hover:text-zinc-200",
  };

  const sizeStyles = {
    sm: "h-9 px-4 text-xs rounded-lg gap-1.5",
    default: "h-11 px-6 text-sm rounded-xl gap-2",
    lg: "h-12 px-8 text-base rounded-xl gap-2.5",
  };

  return (
    <button
      type="button"
      className={cn(baseStyles, variantStyles[variant], sizeStyles[size], className)}
      disabled={disabled}
      {...props}
    >
      {icon}
      <span>{children || "Upload Video"}</span>
    </button>
  );
}
