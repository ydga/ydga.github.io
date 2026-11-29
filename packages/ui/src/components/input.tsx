import * as React from "react"
import { type VariantProps } from "class-variance-authority"

import { fieldControlInputVariants } from "@workspace/ui/lib/field-control-size"
import { cn } from "@workspace/ui/lib/utils"

function Input({
  className,
  type,
  size = "default",
  ...props
}: Omit<React.ComponentProps<"input">, "size"> &
  VariantProps<typeof fieldControlInputVariants>) {
  return (
    <input
      type={type}
      data-slot="input"
      data-size={size}
      className={cn(fieldControlInputVariants({ size }), className)}
      {...props}
    />
  )
}

export { Input, fieldControlInputVariants }