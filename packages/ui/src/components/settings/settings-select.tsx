import type { ComponentProps, ReactNode } from "react"
import { ChevronDown } from "lucide-react"

import {
  InputGroup,
  InputGroupAddon,
} from "@workspace/ui/components/input-group"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@workspace/ui/components/tooltip"
import { cn } from "@workspace/ui/lib/utils"
import {
  settingsControlSizeClasses,
  settingsInputGroupClasses,
  settingsLabelClassName,
  settingsNumericTextClassName,
  type SettingsControlSize,
} from "./settings-field-styles"

type SettingsSelectProps = Omit<ComponentProps<"select">, "size"> & {
  size?: SettingsControlSize
  label?: ReactNode
  labelTooltip?: string
  wrapperClassName?: string
}

function SettingsSelect({
  className,
  size = "sm",
  wrapperClassName,
  label,
  labelTooltip,
  children,
  ...props
}: SettingsSelectProps) {
  const sizeClasses = settingsControlSizeClasses(size)
  const hasLabel = label != null

  const labelNode = hasLabel ? (
    labelTooltip ? (
      <Tooltip>
        <TooltipTrigger asChild>
          <span
            className={cn(
              settingsLabelClassName,
              sizeClasses.lineHeight,
              sizeClasses.inlineLabel,
              "select-none"
            )}
          >
            {label}
          </span>
        </TooltipTrigger>
        <TooltipContent side="top">{labelTooltip}</TooltipContent>
      </Tooltip>
    ) : (
      <span
        className={cn(
          settingsLabelClassName,
          sizeClasses.lineHeight,
          sizeClasses.inlineLabel,
          "select-none"
        )}
      >
        {label}
      </span>
    )
  ) : null

  return (
    <InputGroup
      size={size}
      className={settingsInputGroupClasses(
        cn("relative w-fit gap-0", sizeClasses.height, wrapperClassName)
      )}
    >
      {labelNode ? (
        <InputGroupAddon
          align="inline-start"
          className={sizeClasses.inlineLabelAddon}
        >
          {labelNode}
        </InputGroupAddon>
      ) : null}
      <select
        data-slot="input-group-control"
        className={cn(
          sizeClasses.height,
          settingsNumericTextClassName,
          "min-w-0 flex-1 cursor-pointer appearance-none rounded-none border-0 bg-transparent py-0 pr-7 shadow-none outline-none focus:outline-none focus-visible:border-0 focus-visible:ring-0 focus-visible:outline-none",
          hasLabel ? "pl-0 text-right" : "pl-2 text-left",
          sizeClasses.lineHeight,
          size === "sm" ? "text-xs" : "text-sm",
          className
        )}
        {...props}
      >
        {children}
      </select>
      <ChevronDown
        aria-hidden
        className={cn(
          "pointer-events-none absolute top-1/2 -translate-y-1/2 text-muted-foreground",
          sizeClasses.selectChevron
        )}
      />
    </InputGroup>
  )
}

export { SettingsSelect }