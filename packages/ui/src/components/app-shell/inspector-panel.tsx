import type { ReactNode } from "react"

import { cn } from "@workspace/ui/lib/utils"

type InspectorPanelProps = {
  open: boolean
  children: ReactNode
  className?: string
}

/**
 * Collapsible right rail for properties, layers, or export. Width animates;
 * inner content stays at fixed width to avoid layout squish.
 */
function InspectorPanel({ open, children, className }: InspectorPanelProps) {
  return (
    <aside
      className={cn(
        "flex shrink-0 flex-col bg-background transition-[width,margin] duration-200 ease-out",
        open ? "w-[var(--panel-width)]" : "w-0 overflow-hidden",
        className
      )}
      aria-hidden={!open}
    >
      <div className="flex h-full w-[var(--panel-width)] flex-col">{children}</div>
    </aside>
  )
}

export { InspectorPanel }