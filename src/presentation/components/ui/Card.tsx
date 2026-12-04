/* UI Component */
import React from "react";

/* Props */
type CardProps = React.ComponentProps<"div">;

export function Card({ children, className = "", ...props }: CardProps) {
  /* Renderização */
  return (
    <>
      <div className={`bg-white p-6 rounded-xl shadow ${className}`} {...props}>
        {" "}
        {children}
      </div>
    </>
  );
}
