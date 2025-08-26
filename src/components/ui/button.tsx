import { cn } from "@/lib/utils";
import * as React from "react";
import { Spinner } from "./spinner";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  isLoading?: boolean;
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, children, isLoading, disabled, ...props }, ref) => {
    const isDisabled = disabled || isLoading;
    return (
      <button
        ref={ref}
        disabled={isDisabled}
        className={cn(
          "inline-flex items-center justify-center gap-2",
          "h-10 rounded-md px-4 text-sm font-medium",
          // light theme
          "bg-blue-600 text-white hover:bg-blue-700",
          // dark theme
          "dark:bg-blue-500 dark:hover:bg-blue-600 dark:text-white",
          // disabled
          "disabled:opacity-60 disabled:cursor-not-allowed",
          // focus
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
          className
        )}
        {...props}
      >
        {isLoading ? <Spinner /> : null}
        <span>{children}</span>
      </button>
    );
  }
);
Button.displayName = "Button";
