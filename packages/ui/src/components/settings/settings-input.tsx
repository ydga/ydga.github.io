import type { ComponentProps } from "react"

import { Input } from "@workspace/ui/components/input"
import {
  settingsFieldClasses,
  type SettingsControlSize,
} from "./settings-field-styles"
import { SettingsNumberInput } from "./settings-number-input"

type SettingsInputProps = ComponentProps<typeof Input> & {
  size?: SettingsControlSize
}

function SettingsInput({
  className,
  type,
  size = "sm",
  ...props
}: SettingsInputProps) {
  if (type === "number") {
    return <SettingsNumberInput className={className} size={size} {...props} />
  }

  return (
    <Input
      className={settingsFieldClasses(className)}
      type={type}
      size={size}
      {...props}
    />
  )
}

export { SettingsInput }
