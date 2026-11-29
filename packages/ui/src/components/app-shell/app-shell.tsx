import type { ReactNode } from "react"

import { cn } from "@workspace/ui/lib/utils"

type AppShellProps = {
  children: ReactNode
  className?: string
  /** Overlays (e.g. floating inspector) rendered inside the relative viewport shell. */
  overlay?: ReactNode
}

/** Full-viewport shell: primary stage plus optional right inspector. */
function AppShell({ children, className, overlay }: AppShellProps) {
  return (
    <div className={cn("relative h-svh overflow-hidden bg-background", className)}>
      <div className="flex h-full min-h-0 pl-2 pt-2 pb-2">{children}</div>
      {overlay}
    </div>
  )
}

type AppShellWorkspaceProps = {
  children: ReactNode
  className?: string
}

/** Horizontal workspace row inside {@link AppShell}. */
function AppShellWorkspace({ children, className }: AppShellWorkspaceProps) {
  return (
    <div className={cn("flex h-full min-h-0 w-full", className)}>
      {children}
    </div>
  )
}

export { AppShell, AppShellWorkspace }