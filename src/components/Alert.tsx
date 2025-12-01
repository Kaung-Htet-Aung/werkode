import React from "react";

interface AlertProps {
  type: "success" | "error" | "warning" | "info";
  title?: string;
  children: React.ReactNode;
  onClose?: () => void;
}

export const Alert: React.FC<AlertProps> = ({
  type,
  title,
  children,
  onClose,
}) => {
  const styles = {
    success: {
      bg: "bg-green-50",
      border: "border-green-200",
      title: "text-green-900",
      text: "text-green-800",
    },
    error: {
      bg: "bg-red-50",
      border: "border-red-200",
      title: "text-red-900",
      text: "text-red-800",
    },
    warning: {
      bg: "bg-yellow-50",
      border: "border-yellow-200",
      title: "text-yellow-900",
      text: "text-yellow-800",
    },
    info: {
      bg: "bg-blue-50",
      border: "border-blue-200",
      title: "text-blue-900",
      text: "text-blue-800",
    },
  };

  const style = styles[type];

  return (
    <div className={`${style.bg} ${style.border} border p-4 rounded-lg`}>
      <div className="flex justify-between items-start">
        <div>
          {title && <h3 className={`font-semibold ${style.title} mb-1`}>{title}</h3>}
          <p className={`text-sm ${style.text}`}>{children}</p>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            ✕
          </button>
        )}
      </div>
    </div>
  );
};
