import { Monitor, Moon, Sun } from "lucide-react"

import { useTheme } from "@/components/theme-provider"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@workspace/ui/components/dialog"
import { Label } from "@workspace/ui/components/label"
import { RadioGroup, RadioGroupItem } from "@workspace/ui/components/radio-group"
import { cn } from "@workspace/ui/lib/utils"

type ThemeChoice = "light" | "dark" | "system"

const THEME_OPTIONS: Array<{
  value: ThemeChoice
  label: string
  description: string
  icon: typeof Sun
}> = [
  {
    value: "light",
    label: "Light",
    description: "Always use a light appearance",
    icon: Sun,
  },
  {
    value: "dark",
    label: "Dark",
    description: "Always use a dark appearance",
    icon: Moon,
  },
  {
    value: "system",
    label: "System",
    description: "Match your device setting",
    icon: Monitor,
  },
]

type AppPreferencesDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function AppPreferencesDialog({
  open,
  onOpenChange,
}: AppPreferencesDialogProps) {
  const { theme, setTheme } = useTheme()

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Preferences</DialogTitle>
          <DialogDescription>
            Choices here are saved in this browser for your next visit.
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-3">
          <Label>Theme</Label>
          <RadioGroup
            value={theme}
            onValueChange={(value) => {
              if (value === "light" || value === "dark" || value === "system") {
                setTheme(value)
              }
            }}
            className="gap-2"
          >
            {THEME_OPTIONS.map(
              ({ value, label, description, icon: Icon }) => (
                <label
                  key={value}
                  htmlFor={`theme-${value}`}
                  className={cn(
                    "flex cursor-pointer items-start gap-3 rounded-2xl border border-border/60 p-3 transition-colors",
                    "hover:bg-muted/50 has-[[data-slot=radio-group-item][data-state=checked]]:border-ring has-[[data-slot=radio-group-item][data-state=checked]]:bg-muted/80"
                  )}
                >
                  <RadioGroupItem
                    id={`theme-${value}`}
                    value={value}
                    className="mt-0.5"
                  />
                  <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                    <span className="flex items-center gap-2 text-sm font-medium">
                      <Icon className="size-4 text-muted-foreground" aria-hidden />
                      {label}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {description}
                    </span>
                  </span>
                </label>
              )
            )}
          </RadioGroup>
        </div>
      </DialogContent>
    </Dialog>
  )
}