import {
  fieldControlGroupHeightClasses,
  fieldControlTextClasses,
  type FieldControlSize,
} from "@workspace/ui/lib/field-control-size"
import { cn } from "@workspace/ui/lib/utils"

export type SettingsControlSize = FieldControlSize

const settingsControlSizeTokens: Record<
  SettingsControlSize,
  {
    height: string
    text: string
    lineHeight: string
    inlineLabel: string
    inlineLabelAddon: string
    selectChevron: string
    colorSwatch: string
  }
> = {
  sm: {
    height: fieldControlGroupHeightClasses.sm,
    text: fieldControlTextClasses.sm,
    lineHeight: "leading-4",
    inlineLabel: "inline-flex size-7 items-center justify-center",
    inlineLabelAddon: "size-7 shrink-0 !p-0",
    selectChevron: "right-2 size-3.5",
    colorSwatch: "h-7 w-7",
  },
  default: {
    height: fieldControlGroupHeightClasses.default,
    text: fieldControlTextClasses.default,
    lineHeight: "leading-5",
    inlineLabel: "inline-flex size-9 items-center justify-center",
    inlineLabelAddon: "size-9 shrink-0 !p-0",
    selectChevron: "right-2.5 size-4",
    colorSwatch: "h-9 w-9",
  },
}

export function settingsControlSizeClasses(size: SettingsControlSize = "sm") {
  return settingsControlSizeTokens[size]
}

/** Inline / prefix label text — same scale as the control value, muted color. */
export function settingsControlLabelClasses(size: SettingsControlSize = "sm") {
  const tokens = settingsControlSizeTokens[size]
  return cn(
    "font-medium text-muted-foreground",
    tokens.text,
    tokens.lineHeight
  )
}

export function settingsInlineLabelClasses(size: SettingsControlSize = "sm") {
  const tokens = settingsControlSizeTokens[size]
  return cn(settingsControlLabelClasses(size), tokens.inlineLabel)
}

/** @deprecated Prefer `settingsControlSizeClasses("sm").height` or `size="sm"` on controls. */
export const settingsControlHeightClassName =
  settingsControlSizeTokens.sm.height

/** @deprecated Prefer `settingsControlSizeClasses(size).lineHeight`. */
export const settingsControlLineHeightClassName =
  settingsControlSizeTokens.sm.lineHeight
export const settingsNumericTextClassName = "settings-numeric"
/** Section / group headings above controls (not inline value labels). */
export const settingsLabelClassName =
  "text-xs font-medium text-muted-foreground"

/** Square label cell (Z, W, H) centered in compact controls. */
export const settingsInlineLabelAddonClassName =
  settingsControlSizeTokens.sm.inlineLabelAddon

export const settingsInlineLabelClassName = settingsInlineLabelClasses("sm")

export const settingsFieldClassName =
  "border-0 bg-muted shadow-none focus-visible:border focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 dark:bg-muted/80"

/**
 * Color swatch button: same height as settings inputs (`h-7`), same corner
 * radius as {@link Input} (`rounded-4xl`), subtle 1px border at 10% opacity.
 */
export const settingsColorSwatchTriggerClassName = cn(
  "relative inline-flex shrink-0 cursor-pointer overflow-hidden rounded-4xl border border-foreground/10 bg-transparent p-0 transition-colors outline-none hover:bg-muted/80 focus-visible:border focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 dark:hover:bg-muted/40",
  settingsControlSizeTokens.sm.colorSwatch
)

export const settingsNumberFieldClassName =
  "appearance-textfield [-moz-appearance:textfield] cursor-ew-resize [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-inner-spin-button]:m-0 [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-outer-spin-button]:m-0"

export const settingsInputGroupClassName =
  "border-0 bg-muted shadow-none items-center dark:bg-muted/80"

/** Context panel icon tiles — lock, close, export actions. */
export const panelIconTileClassName = "size-7 shrink-0 rounded-squircle"

export const panelIconClassName = "size-3.5"

export const panelPaddingClassName = "p-[var(--panel-padding)]"

export const panelPaddingXClassName = "px-[var(--panel-padding)]"

export const panelTitleClassName =
  "flex h-7 min-w-0 items-center truncate font-heading text-base font-medium leading-none text-foreground"

/** Smallest heading tier in panel surfaces (empty states, placeholders). */
export const panelEmptyTitleClassName =
  "font-heading text-sm font-medium leading-none text-foreground"

export const panelEmptyDescriptionClassName =
  "max-w-[220px] text-xs leading-relaxed text-muted-foreground"

export const panelEmptyMediaClassName =
  "flex size-10 shrink-0 items-center justify-center rounded-squircle bg-muted text-muted-foreground [&_svg:not([class*='size-'])]:size-4"

export const panelHeaderClassName = cn(
  "flex shrink-0 items-center justify-between gap-3 border-b border-border/30 py-5",
  panelPaddingXClassName
)

export const panelScrollContentClassName = cn(
  panelPaddingXClassName,
  "pt-[var(--panel-padding)]"
)

export const panelSectionClassName = "flex flex-col divide-y divide-border/30"

export const panelBodyClassName = "flex min-h-0 flex-1 flex-col"

export const panelStickyFooterClassName = "panel-sticky-footer"

export const panelCtaClassName = "h-11 w-full text-sm"

export function settingsFieldClasses(className?: string) {
  return cn(settingsFieldClassName, className)
}

export function settingsInputGroupClasses(className?: string) {
  return cn(settingsInputGroupClassName, className)
}
