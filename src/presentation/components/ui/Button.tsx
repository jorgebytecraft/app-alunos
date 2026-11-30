type ButtonProps = {
  children: React.ReactNode;
  type?: "button" | "submit";
  className?: string;
};
export function Button({
  children,
  type = "button",
  className = "",
}: ButtonProps) {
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
      >
        {children}
      </button>
    </>
  );
}
