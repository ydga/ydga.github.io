import { settingsInputGroupClassName } from "@workspace/ui/components/settings/settings-field-styles"
import { cn } from "@workspace/ui/lib/utils"

/** Matches settings field surfaces across the stage and viewport. */
export const stageChromeClassName = cn(
  settingsInputGroupClassName,
  "border-0 shadow-none"
)