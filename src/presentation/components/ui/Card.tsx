import React from "react";
type CardProps = React.ComponentProps<"div">;

export function Card({ children, className = "", ...props }: CardProps) {
  return (
    <>
      <div className={`bg-white p-6 rounded-xl shadow ${className}`} {...props}>
        {" "}
        {children}
      </div>
    </>
  );
}
