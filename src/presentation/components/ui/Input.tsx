/* UI Component */
import { InputHTMLAttributes } from "react";

/* Props */
type InputProps = InputHTMLAttributes<HTMLInputElement>;

export function Input(props: InputProps) {
  /* Renderização */
  return (
    <input
      type="text"
      {...props}
      className="
        w-full
        border
        rounded-lg
        px-3
        py-2
      "
    />
  );
}
