import type { ReactNode, Ref } from "react"

import { cn } from "@workspace/ui/lib/utils"

type StageChromePosition = "top-right" | "bottom-center"

type StageChromeProps = {
  position: StageChromePosition
  variant?: "frosted" | "ghost"
  fitChromeRef?: Ref<HTMLDivElement>
  children: ReactNode
  className?: string
  innerClassName?: string
}

const positionClassName: Record<StageChromePosition, string> = {
  "top-right":
    "absolute top-[var(--stage-chrome-inset)] right-[var(--stage-chrome-inset)] z-20",
  "bottom-center": "absolute inset-x-0 bottom-4 z-20 flex justify-center px-4",
}

/**
 * Floating controls on the stage (toolbar, zoom). Pointer events pass through
 * except on the chrome content.
 */
function StageChrome({
  position,
  variant = "ghost",
  fitChromeRef,
  children,
  className,
  innerClassName,
}: StageChromeProps) {
  const inner =
    variant === "frosted" ? (
      <div
        className={cn(
          "pointer-events-auto rounded-squircle bg-background/90 p-1.5 shadow-lg backdrop-blur-md",
          innerClassName
        )}
      >
        {children}
      </div>
    ) : (
      <div className={cn("pointer-events-auto", innerClassName)}>{children}</div>
    )

  return (
    <div
      ref={fitChromeRef}
      className={cn(
        "pointer-events-none",
        positionClassName[position],
        className
      )}
    >
      {inner}
    </div>
  )
}

/** In-flow strip at the bottom of the stage (page tabs, status). */
type StageFooterProps = {
  children: ReactNode
  chromeRef?: Ref<HTMLDivElement>
  className?: string
}

function StageFooter({ children, chromeRef, className }: StageFooterProps) {
  return (
    <div ref={chromeRef} className={cn("relative z-20 shrink-0", className)}>
      {children}
    </div>
  )
}

export {
  StageChrome,
  StageFooter,
  type StageChromePosition,
  type StageChromeProps,
}