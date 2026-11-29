/** How {@link TextLayer.lineHeight} is interpreted: `em` relative to font size, trim-space `px`, or `auto` (browser/canvas metrics). */
export type TextLayerLineHeightUnit = "px" | "em" | "auto"

import type { BackgroundSettings } from "@/features/designer/model/types"

/** How {@link TextLayer.letterSpacing} is stored: trim-space `px` or `em` (relative to font size). */
export type TextLayerLetterSpacingUnit = "px" | "em"

export type ShapeType =
  | "circle"
  | "square"
  | "triangle"
  | "line"
  | "pen"
  | "polygon"

export type TextLayer = {
  id: string
  frameId: string
  kind: "text"
  name: string
  x: number
  y: number
  width: number
  text: string
  height: number
  /** CSS `font-family` stack (trim-space pixels). */
  fontFamily?: string
  /** Font size in trim-space pixels (matches canvas export). */
  fontSizePx?: number
  /** CSS numeric `font-weight` (100–900). */
  fontWeight?: number
  /** Text fill, hex (e.g. `#111827`). */
  color?: string
  /** Line height: `em`, trim-space `px`, or `auto` (font-normal spacing). */
  lineHeight?: number
  lineHeightUnit?: TextLayerLineHeightUnit
  /**
   * `auto-width` — width and height follow text (line breaks only on newlines).
   * `auto-height` — fixed width, height follows wrapped text.
   * `fixed` — explicit width and height with wrap-to-width.
   * Legacy `hug` is treated as `auto-width`.
   */
  textSizing?: "auto-width" | "auto-height" | "fixed" | "hug"
  /** Horizontal alignment inside the text box (canvas, export, and editor). */
  textAlign?: "left" | "center" | "right"
  /** Vertical alignment of the line stack inside the box height. */
  verticalAlign?: "top" | "middle" | "bottom"
  /** Layer opacity 0–100 (default 100 = fully opaque). */
  opacity?: number
  /** When false, layer is hidden on canvas and export. Default true. */
  visible?: boolean
  /** Letter spacing value (in `letterSpacingUnit`; default 0 px). */
  letterSpacing?: number
  /** Unit for {@link TextLayer.letterSpacing}. Defaults to `"px"`. */
  letterSpacingUnit?: TextLayerLetterSpacingUnit
  /** CSS `text-decoration-line: underline` when true. */
  textUnderline?: boolean
  /** CSS `text-decoration-line: line-through` when true. */
  textStrikethrough?: boolean
  /** CSS `text-transform`: `"uppercase"` | `"lowercase"` | `"none"` (default). */
  textTransform?: "none" | "uppercase" | "lowercase"
  /** When false, text may draw outside the box (editor + export). Default true. */
  clip?: boolean
  /**
   * When true and sizing is `fixed`, changing width or height in the panel keeps
   * the previous width:height ratio. Default false.
   */
  maintainBoundsAspect?: boolean
  /** Rotation in degrees around the box center. Default 0. */
  rotation?: number
}

export type TextLayerUpdatePatch = Partial<
  Pick<
    TextLayer,
    | "text"
    | "x"
    | "y"
    | "width"
    | "height"
    | "fontFamily"
    | "fontSizePx"
    | "fontWeight"
    | "color"
    | "lineHeight"
    | "lineHeightUnit"
    | "opacity"
    | "visible"
    | "letterSpacing"
    | "letterSpacingUnit"
    | "textSizing"
    | "textAlign"
    | "verticalAlign"
    | "textUnderline"
    | "textStrikethrough"
    | "textTransform"
    | "clip"
    | "maintainBoundsAspect"
    | "rotation"
  >
>

export type ShapeLayer = {
  id: string
  frameId: string
  kind: "shape"
  name: string
  shapeType: ShapeType
  x: number
  y: number
  width: number
  height: number
  /**
   * Polyline vertices relative to {@link x}/{@link y}. Used by lines (≥2 points).
   * Legacy lines without `points` render as the box diagonal (0,0)→(width,height).
   */
  points?: Array<{ x: number; y: number }>
  /** Fill for closed shapes; solid, gradient, image, or transparent. Ignored for lines. */
  fill?: BackgroundSettings | string
  /** Stroke color; primary color for lines. */
  stroke?: string
  /** Stroke width in trim-space pixels. */
  strokeWidth?: number
  /** Solid vs dashed stroke. Defaults to solid. */
  strokeDashStyle?: "solid" | "dashed"
  /** Dash segment length in trim-space px (when dashed). */
  strokeDash?: number
  /** Gap between dashes in trim-space px (when dashed). */
  strokeGap?: number
  /** Layer opacity 0–100 (default 100 = fully opaque). */
  opacity?: number
  /** When false, layer is hidden on canvas and export. Default true. */
  visible?: boolean
  /** Rotation in degrees around the box center. Default 0. */
  rotation?: number
}

export type ShapeLayerUpdatePatch = Partial<
  Pick<
    ShapeLayer,
    | "x"
    | "y"
    | "width"
    | "height"
    | "points"
    | "fill"
    | "stroke"
    | "strokeWidth"
    | "strokeDashStyle"
    | "strokeDash"
    | "strokeGap"
    | "opacity"
    | "visible"
    | "rotation"
  >
>

export type Layer = TextLayer | ShapeLayer

const TEXT_LAYER_LABEL_MAX = 28

export function textLayerDisplayName(text: string) {
  const trimmed = text.trim()
  if (!trimmed) {
    return "Text"
  }

  const firstLine = trimmed.split("\n")[0] ?? trimmed
  return firstLine.length > TEXT_LAYER_LABEL_MAX
    ? `${firstLine.slice(0, TEXT_LAYER_LABEL_MAX)}…`
    : firstLine
}

export function isTextLayer(layer: Layer): layer is TextLayer {
  return layer.kind === "text"
}

export function isShapeLayer(layer: Layer): layer is ShapeLayer {
  return layer.kind === "shape"
}

export function getLayersForFrame(layers: Layer[], frameId: string) {
  return layers.filter((layer) => layer.frameId === frameId)
}

/** Deep-clone all layers on `sourceFrameId` onto `targetFrameId` (new layer ids). */
export function duplicateLayersForFrame(
  layers: Layer[],
  sourceFrameId: string,
  targetFrameId: string
): { layers: Layer[]; shapeClones: Array<{ fromId: string; toId: string }> } {
  const sourceLayers = getLayersForFrame(layers, sourceFrameId)
  if (sourceLayers.length === 0) {
    return { layers, shapeClones: [] }
  }

  const clones = sourceLayers.map((layer) => ({
    ...structuredClone(layer),
    id: crypto.randomUUID(),
    frameId: targetFrameId,
  }))

  const shapeClones = sourceLayers.flatMap((layer, index) => {
    if (layer.kind !== "shape") {
      return []
    }
    const clone = clones[index]!
    return [{ fromId: layer.id, toId: clone.id }]
  })

  let insertAt = layers.length
  for (let i = layers.length - 1; i >= 0; i -= 1) {
    if (layers[i]!.frameId === sourceFrameId) {
      insertAt = i + 1
      break
    }
  }

  const next = [...layers]
  next.splice(insertAt, 0, ...clones)
  return { layers: next, shapeClones }
}

export function removeLayersForFrame(layers: Layer[], frameId: string) {
  return layers.filter((layer) => layer.frameId !== frameId)
}

export function reorderFrameLayers(
  layers: Layer[],
  frameId: string,
  fromIndex: number,
  toIndex: number
): Layer[] {
  const frameEntries = layers.flatMap((layer, index) =>
    layer.frameId === frameId ? [{ layer, index }] : []
  )
  const frameLayers = frameEntries.map(({ layer }) => layer)
  const reordered = reorderLayers(frameLayers, fromIndex, toIndex)

  if (reordered === frameLayers) {
    return layers
  }

  const next = [...layers]
  frameEntries.forEach(({ index }, position) => {
    next[index] = reordered[position]!
  })
  return next
}

export function reorderLayers(
  layers: Layer[],
  fromIndex: number,
  toIndex: number
): Layer[] {
  if (
    fromIndex === toIndex ||
    fromIndex < 0 ||
    toIndex < 0 ||
    fromIndex >= layers.length ||
    toIndex >= layers.length
  ) {
    return layers
  }

  const next = [...layers]
  const [moved] = next.splice(fromIndex, 1)
  next.splice(toIndex, 0, moved)
  return next
}

/** Deep-enough clone for drag-duplicate; caller supplies a fresh id. */
export function cloneLayer(layer: Layer, newId: string): Layer {
  if (layer.kind === "text") {
    return { ...layer, id: newId }
  }

  const points = layer.points?.map((p) => ({ ...p }))
  const fill = layer.fill
  if (fill && typeof fill === "object") {
    return {
      ...layer,
      id: newId,
      points,
      fill: {
        ...fill,
        gradientStops: fill.gradientStops.map((stop) => ({ ...stop })),
      },
    }
  }

  return { ...layer, id: newId, points }
}

/**
 * Insert a clone of `layerId` immediately after it (below in paint order).
 * Optional `at` pins the clone (used when the source already moved mid-drag).
 */
export function duplicateLayerInPlace(
  layers: Layer[],
  layerId: string,
  at?: { x: number; y: number }
): Layer[] {
  const index = layers.findIndex((layer) => layer.id === layerId)
  if (index === -1) {
    return layers
  }

  const source = layers[index]!
  const clone = cloneLayer(source, crypto.randomUUID())
  if (at) {
    clone.x = at.x
    clone.y = at.y
  }
  const next = [...layers]
  next.splice(index + 1, 0, clone)
  return next
}
