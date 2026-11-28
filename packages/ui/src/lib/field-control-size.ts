import { cva, type VariantProps } from "class-variance-authority"

/** Compact panel controls vs full-width form fields on larger surfaces. */
export type FieldControlSize = NonNullable<
  VariantProps<typeof fieldControlInputVariants>["size"]
>

export const fieldControlInputVariants = cva(
  "w-full min-w-0 rounded-4xl border border-input bg-input/10 text-foreground transition-colors outline-none file:inline-flex file:border-0 file:bg-transparent file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
  {
    variants: {
      size: {
        sm: "h-7 px-2.5 py-1 text-xs file:h-6 file:text-xs file:font-medium",
        default:
          "h-9 px-3 py-2 text-sm file:h-7 file:text-sm file:font-medium",
      },
    },
    defaultVariants: {
      size: "default",
    },
  }
)

export const fieldControlSelectTriggerSizeClasses: Record<
  FieldControlSize,
  string
> = {
  sm: "h-7 gap-1 px-2.5 py-1 text-xs [&_svg:not([class*='size-'])]:size-3.5",
  default:
    "h-9 gap-1.5 px-3 py-2 text-sm [&_svg:not([class*='size-'])]:size-4",
}

export const fieldControlGroupHeightClasses: Record<FieldControlSize, string> = {
  sm: "h-7",
  default: "h-9",
}

export const fieldControlTextClasses: Record<FieldControlSize, string> = {
  sm: "text-xs",
  default: "text-sm",
}

export const fieldControlAddonTextClasses: Record<FieldControlSize, string> = {
  sm: "py-1 text-xs",
  default: "py-2 text-sm",
}