"use client";
import React, { useState } from "react";
import {
  ArrowRight,
  Star,
  Award,
  Sparkles,
  CheckCircle2,
  Paintbrush,
  Palette,
  ShieldCheck,
  Users,
  BookOpen,
  ChevronRight,
  Info,
} from "lucide-react";

interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
  icon?: React.ReactNode;
}

interface StatItemProps {
  value: string;
  label: string;
}

const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  size = "md",
  disabled = false,
  onClick,
  className = "",
  icon,
}) => {
  const sizeClasses = {
    sm: "px-3.5 py-2 text-xs font-medium rounded-full",
    md: "px-6 py-3 text-sm font-semibold rounded-full",
    lg: "px-8 py-4 text-base font-semibold rounded-full",
  };

  const variantClasses = {
    primary:
      "bg-[#F97316] hover:bg-[#9d310f] text-white shadow-md hover:shadow-lg transition-all duration-200 active:scale-95",
    secondary:
      "bg-[#f2ece4] hover:bg-[#e6dccf] text-[#332a24] border border-[#e5ded4] transition-all duration-200 active:scale-95",
    outline:
      "bg-transparent hover:bg-[#f5ede3] text-[#2b2118] border border-[#332a24]/20 transition-all duration-200",
    ghost:
      "bg-transparent hover:bg-[#000000]/5 text-[#332a24] transition-all duration-200",
  };

  return (
    <button
      className={`inline-flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer ${
        sizeClasses[size]
      } ${variantClasses[variant]} ${
        disabled ? "opacity-50 cursor-not-allowed" : ""
      } ${className}`}
      disabled={disabled}
      onClick={onClick}
    >
      <span>{children}</span>
      {icon && (
        <span className="transition-transform group-hover:translate-x-1">
          {icon}
        </span>
      )}
    </button>
  );
};
export default Button;
