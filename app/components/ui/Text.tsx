import React from "react";

interface TextProps {
  children: React.ReactNode;
  size?: "small" | "medium" | "large" | "heading";
  weight?: "normal" | "medium" | "bold";
  color?: "primary" | "secondary" | "muted" | "orange";
  className?: string;
}

const Text = ({
  children,
  size = "medium",
  weight = "normal",
  color = "primary",
  className = "",
}: TextProps) => {
  const sizeClasses = {
    small: "text-[12px]",
    medium: "text-[16px]",
    large: "text-[32px]",
    heading: "text-[40px] md:text-[60px]",
  };

  const weightClasses = {
    normal: "font-normal",
    medium: "font-medium",
    bold: "font-bold",
  };

  const colorClasses = {
    primary: "text-[#1c1512]",
    secondary: "text-[#736356]",
    orange: "text-[#b83b14]",
    muted: "text-gray-400",
  };

  return (
    <p
      className={`
        ${sizeClasses[size]}
        ${weightClasses[weight]}
        ${colorClasses[color]}
        ${className}
      `}
    >
      {children}
    </p>
  );
};

export default Text;
