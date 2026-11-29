import * as React from "react"
import { Label as LabelPrimitive } from "radix-ui"

import { fieldControlTextClasses, type FieldControlSize } from "@workspace/ui/lib/field-control-size"
import { cn } from "@workspace/ui/lib/utils"

function Label({
  className,
  size = "default",
  ...props
}: React.ComponentProps<typeof LabelPrimitive.Root> & {
  size?: FieldControlSize
}) {
  return (
    <LabelPrimitive.Root
      data-slot="label"
      data-size={size}
      className={cn(
        "flex items-center gap-2 leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        fieldControlTextClasses[size],
        className
      )}
      {...props}
    />
  )
}

export { Label }