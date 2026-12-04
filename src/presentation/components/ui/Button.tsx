/* UI Component */
import { ButtonHTMLAttributes, ReactNode } from "react";

/* Props */
type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
};
export function Button({
  children,
  type = "button",
  className = "",
  ...rest
}: ButtonProps) {
  /* Renderização */
  return (
    <>
      <button
        type={type}
        className={`            
            rounded-lg
            bg-blue-600
            px-4
            py-2
            font-medium
            text-white
            transition-colors
            hover:bg-blue-700
            ${className}`}
        {...rest}
      >
        {children}
      </button>
    </>
  );
}
