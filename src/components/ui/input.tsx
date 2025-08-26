import { cn } from "@/lib/utils";
import * as React from "react";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  error?: string;
};

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, error, ...props }, ref) => (
    <div className="w-full">
      <input
        ref={ref}
        className={cn(
          "flex h-10 w-full rounded-md border px-3 py-2 text-sm",
          // light theme
          "border-neutral-300 bg-white text-black placeholder:text-neutral-400",
          // dark theme
          "dark:border-neutral-700 dark:bg-neutral-900 dark:text-white dark:placeholder:text-neutral-500",
          // focus
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
          // disabled
          "disabled:cursor-not-allowed disabled:opacity-50",
          // error
          error &&
            "border-red-500 focus-visible:ring-red-500 dark:border-red-500",
          className
        )}
        {...props}
      />
      {error ? (
        <p role="alert" className="mt-1 text-xs text-red-600 dark:text-red-400">
          {error}
        </p>
      ) : null}
    </div>
  )
);
Input.displayName = "Input";
export { Input };
