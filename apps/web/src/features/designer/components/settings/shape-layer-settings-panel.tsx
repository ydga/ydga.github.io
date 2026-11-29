import { useCallback } from "react"

import { DimensionField } from "@workspace/ui/components/settings/dimension-field"
import { FillBackgroundField } from "@/features/designer/components/settings/fill-background-field"
import { SettingSection } from "@workspace/ui/components/settings/setting-section"
import { ColorPickerField } from "@workspace/ui/components/settings/color-picker"
import { SlidingSegmentedTabs } from "@workspace/ui/components/settings/sliding-segmented-tabs"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@workspace/ui/components/input-group"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@workspace/ui/components/tooltip"
import {
  panelSectionClassName,
  settingsControlHeightClassName,
  settingsControlLineHeightClassName,
  settingsControlSizeClasses,
  settingsInlineLabelAddonClassName,
  settingsInlineLabelClassName,
  settingsInputGroupClasses,
  settingsNumberFieldClassName,
  settingsNumericTextClassName,
} from "@workspace/ui/components/settings/settings-field-styles"
import { useScrubNumber } from "@workspace/ui/components/settings/use-scrub-number"
import { normalizeHexColor } from "@workspace/ui/lib/color-utils"
import { cn } from "@workspace/ui/lib/utils"

import type {
  ShapeLayer,
  ShapeLayerUpdatePatch,
} from "@/features/designer/model/layers"
import { backgroundSettingsReducer } from "@/features/designer/lib/background-settings-reducer"
import {
  DEFAULT_SHAPE_STROKE,
  DEFAULT_STROKE_DASH,
  DEFAULT_STROKE_GAP,
  MAX_STROKE_DASH,
  MAX_STROKE_GAP,
  MIN_STROKE_DASH,
  MIN_STROKE_GAP,
  resolveShapeLayerFillBackground,
  resolveShapeLayerOpacity,
  resolveShapeLayerStroke,
  resolveShapeLayerStrokeDash,
  resolveShapeLayerStrokeDashStyle,
  resolveShapeLayerStrokeGap,
  resolveShapeLayerStrokeWidth,
  type StrokeDashStyle,
} from "@/features/designer/model/shape-layer-style"

type ShapeLayerSettingsPanelProps = {
  layer: ShapeLayer
  trimWidthPx: number
  trimHeightPx: number
  onUpdate: (patch: ShapeLayerUpdatePatch) => void
  onFillImageUpload: (file: File | null) => void
}

type OpacityPercentFieldProps = {
  value: number
  onChange: (value: number) => void
  className?: string
}

function OpacityPercentField({
  value,
  onChange,
  className,
}: OpacityPercentFieldProps) {
  const onOpacityScrub = useCallback(
    (next: number) => onChange(Math.min(100, Math.max(0, Math.round(next)))),
    [onChange]
  )

  const { isScrubbing, scrubHandlers } = useScrubNumber({
    value,
    onChange: onOpacityScrub,
    min: 0,
    max: 100,
    step: 1,
  })

  return (
    <InputGroup
      size="sm"
      className={cn(
        settingsInputGroupClasses(
          cn(
            settingsControlHeightClassName,
            "w-16 shrink-0 cursor-ew-resize",
            className
          )
        ),
        isScrubbing && "select-none"
      )}
      {...scrubHandlers}
    >
      <InputGroupAddon
        align="inline-start"
        className={cn(settingsInlineLabelAddonClassName, "cursor-ew-resize")}
      >
        <Tooltip>
          <TooltipTrigger asChild>
            <span
              className={cn(
                settingsInlineLabelClassName,
                "cursor-ew-resize select-none"
              )}
            >
              %
            </span>
          </TooltipTrigger>
          <TooltipContent side="top">Opacity</TooltipContent>
        </Tooltip>
      </InputGroupAddon>
      <InputGroupInput
        type="number"
        min={0}
        max={100}
        step={1}
        value={value}
        aria-label="Opacity"
        className={cn(
          settingsNumberFieldClassName,
          settingsControlHeightClassName,
          settingsControlLineHeightClassName,
          settingsNumericTextClassName,
          "min-w-0 py-0 pr-2 pl-0 text-right"
        )}
        onChange={(event) => {
          const parsed = Number.parseFloat(event.target.value)
          if (!Number.isNaN(parsed)) {
            onChange(Math.min(100, Math.max(0, Math.round(parsed))))
          }
        }}
      />
    </InputGroup>
  )
}

type StrokeWidthFieldProps = {
  value: number
  onChange: (value: number) => void
}

function StrokeWidthField({ value, onChange }: StrokeWidthFieldProps) {
  const onStrokeWidthScrub = useCallback(
    (next: number) => onChange(Math.min(48, Math.max(0, Math.round(next)))),
    [onChange]
  )

  const { isScrubbing, scrubHandlers } = useScrubNumber({
    value,
    onChange: onStrokeWidthScrub,
    min: 0,
    max: 48,
    step: 1,
  })

  return (
    <InputGroup
      size="sm"
      className={cn(
        settingsInputGroupClasses(
          cn(settingsControlHeightClassName, "w-16 shrink-0 cursor-ew-resize")
        ),
        isScrubbing && "select-none"
      )}
      {...scrubHandlers}
    >
      <InputGroupInput
        type="number"
        aria-label="Stroke width"
        min={0}
        max={48}
        step={1}
        value={value}
        className={cn(
          settingsNumberFieldClassName,
          settingsControlHeightClassName,
          settingsControlLineHeightClassName,
          settingsNumericTextClassName,
          "min-w-0 py-0 pr-2 pl-2 text-right"
        )}
        onChange={(event) => {
          const parsed = Number.parseFloat(event.target.value)
          if (!Number.isNaN(parsed)) {
            onChange(Math.min(48, Math.max(0, Math.round(parsed))))
          }
        }}
      />
    </InputGroup>
  )
}

type StrokeDashMeasureFieldProps = {
  label: string
  ariaLabel: string
  value: number
  min: number
  max: number
  onChange: (value: number) => void
}

function StrokeDashMeasureField({
  label,
  ariaLabel,
  value,
  min,
  max,
  onChange,
}: StrokeDashMeasureFieldProps) {
  const onScrub = useCallback(
    (next: number) => onChange(Math.min(max, Math.max(min, Math.round(next)))),
    [max, min, onChange]
  )

  const { isScrubbing, scrubHandlers } = useScrubNumber({
    value,
    onChange: onScrub,
    min,
    max,
    step: 1,
  })

  const sizeClasses = settingsControlSizeClasses("sm")

  return (
    <InputGroup
      size="sm"
      className={cn(
        settingsInputGroupClasses(
          cn(
            settingsControlHeightClassName,
            "min-w-0 flex-1 cursor-ew-resize"
          )
        ),
        isScrubbing && "select-none"
      )}
      {...scrubHandlers}
    >
      <InputGroupAddon
        align="inline-start"
        className={cn(
          sizeClasses.height,
          "min-w-9 shrink-0 px-1.5 cursor-ew-resize"
        )}
      >
        <Tooltip>
          <TooltipTrigger asChild>
            <span
              className={cn(
                sizeClasses.text,
                "inline-flex items-center justify-center cursor-ew-resize select-none"
              )}
            >
              {label}
            </span>
          </TooltipTrigger>
          <TooltipContent side="top">{ariaLabel}</TooltipContent>
        </Tooltip>
      </InputGroupAddon>
      <InputGroupInput
        type="number"
        aria-label={ariaLabel}
        min={min}
        max={max}
        step={1}
        value={value}
        className={cn(
          settingsNumberFieldClassName,
          settingsControlHeightClassName,
          settingsControlLineHeightClassName,
          settingsNumericTextClassName,
          "min-w-0 py-0 pr-2 pl-0 text-right"
        )}
        onChange={(event) => {
          const parsed = Number.parseFloat(event.target.value)
          if (!Number.isNaN(parsed)) {
            onChange(Math.min(max, Math.max(min, Math.round(parsed))))
          }
        }}
      />
    </InputGroup>
  )
}

export function ShapeLayerSettingsPanel({
  layer,
  trimWidthPx,
  trimHeightPx,
  onUpdate,
  onFillImageUpload,
}: ShapeLayerSettingsPanelProps) {
  const isLine = layer.shapeType === "line" || layer.shapeType === "pen"
  const fill = resolveShapeLayerFillBackground(layer)
  const stroke = resolveShapeLayerStroke(layer)
  const strokeWidth = resolveShapeLayerStrokeWidth(layer)
  const dashStyle = resolveShapeLayerStrokeDashStyle(layer)
  const strokeDash = resolveShapeLayerStrokeDash(layer)
  const strokeGap = resolveShapeLayerStrokeGap(layer)
  const opacity = Math.round(resolveShapeLayerOpacity(layer) * 100)

  const applyFillAction = useCallback(
    (action: Parameters<typeof backgroundSettingsReducer>[1]) => {
      onUpdate({
        fill: backgroundSettingsReducer(fill, action),
      })
    },
    [fill, onUpdate]
  )

  const setDashStyle = useCallback(
    (next: StrokeDashStyle) => {
      if (next === "dashed") {
        onUpdate({
          strokeDashStyle: "dashed",
          strokeDash: layer.strokeDash ?? DEFAULT_STROKE_DASH,
          strokeGap: layer.strokeGap ?? DEFAULT_STROKE_GAP,
        })
        return
      }
      onUpdate({ strokeDashStyle: "solid" })
    },
    [layer.strokeDash, layer.strokeGap, onUpdate]
  )

  return (
    <div className={panelSectionClassName}>
      <SettingSection title="Dimensions">
        <DimensionField
          label={null}
          width={Math.round(layer.width)}
          height={Math.round(layer.height)}
          minWidth={1}
          minHeight={1}
          maxWidth={trimWidthPx}
          maxHeight={trimHeightPx}
          step={1}
          onWidthChange={(value) =>
            onUpdate({
              width: Math.min(trimWidthPx, Math.max(1, Math.round(value))),
            })
          }
          onHeightChange={(value) =>
            onUpdate({
              height: Math.min(trimHeightPx, Math.max(1, Math.round(value))),
            })
          }
        />
      </SettingSection>

      <SettingSection title="Appearance">
        <div className="flex flex-col gap-3">
          {!isLine ? (
            <div className="flex w-full min-w-0 gap-2">
              <FillBackgroundField
                className="min-w-0 flex-1"
                background={fill}
                swatchAriaLabel="Edit shape fill"
                transparentHelpText="No fill on export."
                onAction={applyFillAction}
                onImageUpload={onFillImageUpload}
              />
              <OpacityPercentField
                value={opacity}
                onChange={(next) => onUpdate({ opacity: next })}
              />
            </div>
          ) : null}

          <div className="flex w-full min-w-0 gap-2">
            <ColorPickerField
              className="min-w-0 flex-1"
              triggerVariant="line"
              lineWidth={strokeWidth}
              value={stroke === "transparent" ? DEFAULT_SHAPE_STROKE : stroke}
              swatchLabel={isLine ? "Stroke color" : "Stroke"}
              hexLabel="Stroke color hex"
              onChange={(value) =>
                onUpdate({
                  stroke: normalizeHexColor(value) ?? DEFAULT_SHAPE_STROKE,
                })
              }
            />
            <StrokeWidthField
              value={strokeWidth}
              onChange={(next) => onUpdate({ strokeWidth: next })}
            />
            {isLine ? (
              <OpacityPercentField
                value={opacity}
                onChange={(next) => onUpdate({ opacity: next })}
              />
            ) : null}
          </div>

          {isLine ? (
            <div className="flex flex-col gap-2">
              <SlidingSegmentedTabs
                value={dashStyle}
                onValueChange={(value) =>
                  setDashStyle(value === "dashed" ? "dashed" : "solid")
                }
                items={[
                  {
                    value: "solid",
                    content: "Solid",
                    ariaLabel: "Solid line",
                    tooltip: "Solid",
                  },
                  {
                    value: "dashed",
                    content: "Dash",
                    ariaLabel: "Dashed line",
                    tooltip: "Dash",
                  },
                ]}
              />
              {dashStyle === "dashed" ? (
                <div className="flex w-full min-w-0 gap-2">
                  <StrokeDashMeasureField
                    label="Dash"
                    ariaLabel="Dash length"
                    value={strokeDash}
                    min={MIN_STROKE_DASH}
                    max={MAX_STROKE_DASH}
                    onChange={(next) => onUpdate({ strokeDash: next })}
                  />
                  <StrokeDashMeasureField
                    label="Gap"
                    ariaLabel="Gap length"
                    value={strokeGap}
                    min={MIN_STROKE_GAP}
                    max={MAX_STROKE_GAP}
                    onChange={(next) => onUpdate({ strokeGap: next })}
                  />
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </SettingSection>
    </div>
  )
}
