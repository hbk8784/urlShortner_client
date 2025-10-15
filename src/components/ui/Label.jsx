import { cn } from "../../utils/cn";

export function Label({ className, children, ...props }) {
  return (
    <label
      data-slot="label"
      className={cn(
        "flex items-center gap-2 text-sm leading-none mb-2 font-light",
        className
      )}
      {...props}
    >
      {children}
    </label>
  );
}
