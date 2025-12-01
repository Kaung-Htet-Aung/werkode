import React from "react";

export interface CardProps {
  children: React.ReactNode;
  className?: string;
  border?: boolean;
  shadow?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = "",
  border = true,
  shadow = false,
}) => {
  const borderClass = border ? "border border-gray-200" : "";
  const shadowClass = shadow ? "shadow-md" : "";

  return (
    <div className={`p-6 rounded-lg ${borderClass} ${shadowClass} ${className}`}>
      {children}
    </div>
  );
};
