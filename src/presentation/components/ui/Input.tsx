import { InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement>;

export function Input(props: InputProps) {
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
