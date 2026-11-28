import type { ReactNode } from "react"

import { cn } from "@workspace/ui/lib/utils"

type StageSurfaceProps = {
  children: ReactNode
  className?: string
}

/** Rounded main canvas/stage region — reserves space for floating chrome. */
function StageSurface({ children, className }: StageSurfaceProps) {
  return (
    <main
      className={cn(
        "relative flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden rounded-[18px] bg-stage-canvas",
        className
      )}
    >
      {children}
    </main>
  )
}

export { StageSurface }