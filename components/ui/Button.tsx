import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "../../lib/utils"

const buttonVariants = cva(
    "inline-flex items-center justify-center rounded-lg text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none",
    {
        variants: {
            variant: {
                default: "bg-slate-900 text-white hover:bg-slate-800",
                destructive:
                    "bg-red-500 text-white hover:bg-red-600",
                outline:
                    "border border-slate-300 bg-transparent text-slate-900 hover:bg-[#f7f7f4]",
                secondary:
                    "bg-slate-100 text-slate-900 hover:bg-slate-200",
                ghost: "text-slate-600 hover:bg-slate-100 hover:text-slate-900",
                link: "text-emerald-700 underline-offset-4 hover:underline",
            },
            size: {
                default: "h-10 px-5 py-2.5",
                sm: "h-9 px-3",
                lg: "h-12 px-6",
                icon: "h-10 w-10",
            },
        },
        defaultVariants: {
            variant: "default",
            size: "default",
        },
    }
)

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement>,
        VariantProps<typeof buttonVariants> {
    asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant, size, asChild = false, children, ...props }, ref) => {
        const classes = cn(buttonVariants({ variant, size }), className)

        if (asChild && React.isValidElement<{ className?: string }>(children)) {
            // Render the child element directly (for example a Next.js Link)
            // instead of nesting an anchor inside a button.
            return React.cloneElement(children, {
                ...props,
                className: cn(classes, children.props.className),
                ref,
            } as React.Attributes & { className?: string; ref?: React.Ref<HTMLButtonElement> })
        }

        return (
            <button className={classes} ref={ref} {...props}>
                {children}
            </button>
        )
    }
)
Button.displayName = "Button"

export { Button, buttonVariants }
