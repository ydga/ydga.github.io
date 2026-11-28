import type { ReactNode } from "react"

import {
  panelBodyClassName,
  panelEmptyDescriptionClassName,
  panelEmptyMediaClassName,
  panelEmptyTitleClassName,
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
        "flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain",
        padded && panelPaddingClassName,
        className
      )}
    >
      <div className="flex min-h-full min-w-0 flex-1 flex-col">{children}</div>
    </div>
  )
}

const panelEmptyClassName =
  "flex min-h-full w-full min-w-0 flex-1 flex-col items-center justify-center gap-2 text-center text-balance"

type PanelEmptyProps = {
  children: ReactNode
  className?: string
}

function PanelEmpty({ children, className }: PanelEmptyProps) {
  return <div className={cn(panelEmptyClassName, className)}>{children}</div>
}

function PanelEmptyTitle({
  className,
  ...props
}: React.ComponentProps<"h3">) {
  return (
    <h3 className={cn(panelEmptyTitleClassName, className)} {...props} />
  )
}

function PanelEmptyDescription({
  className,
  ...props
}: React.ComponentProps<"p">) {
  return (
    <p className={cn(panelEmptyDescriptionClassName, className)} {...props} />
  )
}

function PanelEmptyMedia({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div className={cn(panelEmptyMediaClassName, className)} {...props} />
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
  PanelEmpty,
  PanelEmptyDescription,
  PanelEmptyMedia,
  PanelEmptyTitle,
  PanelFooter,
  PanelFrame,
  PanelHeader,
  PanelScrollArea,
  panelEmptyClassName,
}