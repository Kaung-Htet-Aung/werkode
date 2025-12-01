import React from "react";

export interface TextProps {
  children: React.ReactNode;
  size?: "xs" | "sm" | "base" | "lg" | "xl";
  weight?: "normal" | "semibold" | "bold";
  color?: "primary" | "secondary" | "muted" | "error" | "success";
  className?: string;
}

export const Text: React.FC<TextProps> = ({
  children,
  size = "base",
  weight = "normal",
  color = "primary",
  className = "",
}) => {
  const sizes = {
    xs: "text-xs",
    sm: "text-sm",
    base: "text-base",
    lg: "text-lg",
    xl: "text-xl",
  };

  const weights = {
    normal: "font-normal",
    semibold: "font-semibold",
    bold: "font-bold",
  };

  const colors = {
    primary: "text-gray-900",
    secondary: "text-gray-600",
    muted: "text-gray-500",
    error: "text-red-600",
    success: "text-green-600",
  };

  const textClass = `${sizes[size]} ${weights[weight]} ${colors[color]} ${className}`;

  return <p className={textClass}>{children}</p>;
};
