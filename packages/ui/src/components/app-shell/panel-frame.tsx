import type { ReactNode } from "react"

import {
  panelBodyClassName,
  panelHeaderClassName,
  panelPaddingClassName,
  panelStickyFooterClassName,
  panelTitleClassName,
} from "@workspace/ui/components/settings/settings-field-styles"
import { cn } from "@workspace/ui/lib/utils"

type PanelFrameProps = {
  children: ReactNode
  className?: string
}

function PanelFrame({ children, className }: PanelFrameProps) {
  return (
    <div className={cn("flex h-full min-h-0 flex-col", className)}>
      {children}
    </div>
  )
}

type PanelHeaderProps = {
  title: ReactNode
  actions?: ReactNode
  className?: string
}

function PanelHeader({ title, actions, className }: PanelHeaderProps) {
  return (
    <div className={cn(panelHeaderClassName, className)}>
      <h2 className={panelTitleClassName}>{title}</h2>
      {actions}
    </div>
  )
}

type PanelBodyProps = {
  children: ReactNode
  className?: string
  /** When true, body is a flex column that fills remaining height (e.g. export). */
  fill?: boolean
}

function PanelBody({ children, className, fill }: PanelBodyProps) {
  return (
    <div
      className={cn(
        fill ? panelBodyClassName : "flex min-h-0 flex-1 flex-col",
        className
      )}
    >
      {children}
    </div>
  )
}

type PanelScrollAreaProps = {
  children: ReactNode
  className?: string
  /** Include horizontal padding from panel tokens. */
  padded?: boolean
}

function PanelScrollArea({
  children,
  className,
  padded = true,
}: PanelScrollAreaProps) {
  return (
    <div
      className={cn(
        "min-h-0 flex-1 overflow-y-auto overscroll-contain",
        padded && panelPaddingClassName,
        className
      )}
    >
      {children}
    </div>
  )
}

type PanelFooterProps = {
  children: ReactNode
  className?: string
}

function PanelFooter({ children, className }: PanelFooterProps) {
  return (
    <div className={cn(panelStickyFooterClassName, className)}>{children}</div>
  )
}

export {
  PanelBody,
  PanelFooter,
  PanelFrame,
  PanelHeader,
  PanelScrollArea,
}