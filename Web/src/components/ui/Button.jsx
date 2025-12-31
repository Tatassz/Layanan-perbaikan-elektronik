import React from "react";
import clsx from "clsx";

/**
 * Reusable Button Component
 *
 * Props:
 * - text: string (opsional, jika ingin menampilkan tulisan)
 * - icon: ReactNode (opsional, bisa pakai <img> atau react-icons)
 * - onClick: function
 * - disabled: boolean (default: false)
 * - active: boolean (default: false)
 * - variant: string ("primary" | "secondary")
 */
export default function Button({
  text,
  icon,
  onClick,
  disabled = false,
  active = false,
  variant = "primary",
}) {
  const baseStyle =
    "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 font-medium transition-colors duration-200";

  const variantStyle = {
    primary:
      "bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800 disabled:bg-gray-400 disabled:cursor-not-allowed",
    secondary:
      "bg-gray-200 text-gray-800 hover:bg-gray-300 active:bg-gray-400 disabled:bg-gray-300 disabled:cursor-not-allowed",
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={clsx(
        baseStyle,
        variantStyle[variant],
        active && "ring-2 ring-offset-2 ring-blue-400"
      )}
    >
      {icon && <span className="w-5 h-5 flex items-center">{icon}</span>}
      {text && <span>{text}</span>}
    </button>
  );
}
