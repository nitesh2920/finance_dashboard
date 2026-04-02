import React from "react"
import { cn } from "../../lib/utils"

const Button = React.forwardRef(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    
    const variants = {
      default: "btn-primary",
      destructive: "btn-error",
      outline: "btn-outline",
      secondary: "btn-secondary",
      ghost: "btn-ghost",
      link: "btn-link text-primary",
    };

    const sizes = {
      default: "",
      sm: "btn-sm",
      lg: "btn-lg",
      icon: "btn-square btn-sm",
    };

    return (
      <button
        ref={ref}
        className={cn(
          "btn cursor-pointer",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }
