import { cn } from "@/lib/utils/cn"
import { cva, type VariantProps } from "class-variance-authority"

const spinnerVariants = cva(
  "animate-spin rounded-full border-2 border-gray-300",
  {
    variants: {
      size: {
        sm: "h-4 w-4 border-t-gray-600",
        md: "h-8 w-8 border-t-gray-900",
        lg: "h-12 w-12 border-t-gray-900",
      },
    },
    defaultVariants: {
      size: "md",
    },
  }
)

export interface LoadingSpinnerProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof spinnerVariants> {}

export function LoadingSpinner({ className, size, ...props }: LoadingSpinnerProps) {
  return (
    <div
      className={cn(spinnerVariants({ size }), className)}
      {...props}
    />
  )
}
