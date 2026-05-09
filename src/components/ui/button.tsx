import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm font-medium ring-offset-background transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]",
  {
    variants: {
      variant: {
        default: "bg-[#242424] text-white! hover:bg-[#111111] hover:-translate-y-[1px] shadow-sm",
        destructive:
          "bg-red-500 text-white! hover:bg-red-600 hover:-translate-y-[1px]",
        outline:
          "border border-zinc-200 bg-white/50 backdrop-blur-sm hover:bg-zinc-50 hover:text-zinc-900! hover:-translate-y-[1px] shadow-sm",
        secondary:
          "bg-zinc-100 text-zinc-900! hover:bg-zinc-200 hover:-translate-y-[1px]",
        ghost: "hover:bg-zinc-100 hover:text-zinc-900!",
        link: "text-zinc-900! underline-offset-4 hover:underline",
        glow: "bg-[#242424] text-white! hover:bg-[#111111] hover:-translate-y-[1px] shadow-[0_4px_14px_0_rgba(0,0,0,0.15)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.25)]",
      },
      size: {
        default: "h-10 px-5 py-2",
        sm: "h-9 rounded-md px-4",
        lg: "h-12 rounded-lg px-8 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  },
)
Button.displayName = "Button"

export { Button, buttonVariants }
