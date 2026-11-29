import { useCallback, useEffect, useRef, useState } from "react"

import {
  DEFAULT_FRAME_ID,
  MAX_VIEWPORT_ZOOM,
  MIN_VIEWPORT_ZOOM,
  type CanvasTool,
  type PanelMode,
  type Selection,
  type ShapeVariant,
  type ToolbarTool,
  type ZoomMode,
} from "@/features/designer/model/ui-types"

function clampZoom(value: number) {
  return Math.min(Math.max(value, MIN_VIEWPORT_ZOOM), MAX_VIEWPORT_ZOOM)
}

export function useDesignerUi() {
  const [selection, setSelection] = useState<Selection>({
    kind: "page",
    pageId: DEFAULT_FRAME_ID,
  })
  const [frameEngagedId, setFrameEngagedId] = useState<string | null>(
    DEFAULT_FRAME_ID
  )
  const [panelOpen, setPanelOpen] = useState(true)
  const [panelPinned, setPanelPinned] = useState(true)
  const [panelMode, setPanelMode] = useState<PanelMode>("layers")
  const [toolbarTool, setToolbarTool] = useState<ToolbarTool>("pointer")
  const [canvasTool, setCanvasToolState] = useState<CanvasTool>("select")
  const [shapeVariant, setShapeVariant] = useState<ShapeVariant>("square")
  const [zoomMode, setZoomMode] = useState<ZoomMode>("fit")
  const [manualZoom, setManualZoom] = useState(1)
  const [fitScale, setFitScaleState] = useState(1)
  const preservePanelModeRef = useRef(false)

  const setFitScale = useCallback((scale: number) => {
    setFitScaleState((current) =>
      Math.abs(current - scale) < 0.0001 ? current : scale
    )
  }, [])

  const selectPage = useCallback((pageId: string = DEFAULT_FRAME_ID) => {
    setSelection({ kind: "page", pageId })
  }, [])

  const selectElement = useCallback(
    (
      pageId: string,
      elementId: string,
      options?: {
        preservePanelMode?: boolean
        additionalElementIds?: string[]
      }
    ) => {
      setFrameEngagedId(null)
      if (options?.preservePanelMode) {
        preservePanelModeRef.current = true
      }
      const additional = options?.additionalElementIds?.filter(
        (id) => id !== elementId
      )
      setSelection({
        kind: "element",
        pageId,
        elementId,
        ...(additional && additional.length > 0
          ? { additionalElementIds: additional }
          : {}),
      })
    },
    []
  )

  const toggleElementSelection = useCallback(
    (
      pageId: string,
      elementId: string,
      options?: { preservePanelMode?: boolean }
    ) => {
      setSelection((prev) => {
        if (
          prev.kind === "element" &&
          prev.pageId === pageId &&
          prev.elementId === elementId &&
          !prev.additionalElementIds?.length
        ) {
          if (options?.preservePanelMode) {
            preservePanelModeRef.current = true
          }
          return { kind: "page", pageId }
        }
        if (options?.preservePanelMode) {
          preservePanelModeRef.current = true
        }
        return { kind: "element", pageId, elementId }
      })
    },
    []
  )

  const selectToolbarTool = useCallback(
    (tool: ToolbarTool, pageId: string = DEFAULT_FRAME_ID) => {
      setToolbarTool(tool)

      if (tool === "pointer") {
        setCanvasToolState("select")
        return
      }

      if (tool === "text") {
        setCanvasToolState("text")
        return
      }

      if (tool === "shape") {
        setCanvasToolState("shape")
        return
      }

      setCanvasToolState("select")
      setPanelMode(tool)
      setPanelOpen(true)

      if (tool === "document") {
        setFrameEngagedId(pageId)
        setSelection({ kind: "page", pageId })
      }
    },
    []
  )

  const selectTextTool = useCallback(() => {
    selectToolbarTool("text")
  }, [selectToolbarTool])

  const selectShapeTool = useCallback(
    (variant?: ShapeVariant) => {
      if (variant) {
        setShapeVariant(variant)
      }
      selectToolbarTool("shape")
    },
    [selectToolbarTool]
  )

  const selectPointerTool = useCallback(() => {
    selectToolbarTool("pointer")
  }, [selectToolbarTool])

  const selectPageAndOpen = useCallback((pageId: string = DEFAULT_FRAME_ID) => {
    setFrameEngagedId(pageId)
    setSelection({ kind: "page", pageId })
    setPanelMode("document")
    setPanelOpen(true)
  }, [])

  /** Switches panel mode and opens the panel. Pinning is only via `togglePanelPin` (sidebar control). */
  const togglePanelView = useCallback((view: PanelMode) => {
    setPanelMode(view)
    setPanelOpen(true)
  }, [])

  const togglePanelPin = useCallback(() => {
    setPanelPinned((pinned) => !pinned)
  }, [])

  const effectiveScale = zoomMode === "fit" ? fitScale : manualZoom

  const setZoomScale = useCallback((value: number) => {
    setZoomMode("manual")
    setManualZoom(clampZoom(value))
  }, [])

  /** Keep the context panel in sync with toolbar tool and canvas selection. */
  useEffect(() => {
    queueMicrotask(() => {
      if (preservePanelModeRef.current) {
        preservePanelModeRef.current = false
        // Layer-list selection: stay on layers while highlighting on canvas.
        setPanelMode("layers")
        setPanelOpen(true)
        return
      }

      if (toolbarTool === "pointer") {
        setPanelMode(selection.kind === "page" ? "layers" : "document")
        if (panelPinned) {
          setPanelOpen(true)
        }
        return
      }

      if (selection.kind !== "element") {
        return
      }

      setPanelMode("document")
      if (panelPinned) {
        setPanelOpen(true)
      }
    })
  }, [toolbarTool, selection, panelPinned])

  const floatingPanelShowsForToolbar =
    panelOpen &&
    (toolbarTool === "export" ||
      toolbarTool === "document" ||
      (toolbarTool === "pointer" &&
        selection.kind === "page" &&
        panelMode === "layers"))

  const isPanelVisible = panelPinned
    ? panelOpen
    : selection.kind === "element" || floatingPanelShowsForToolbar

  const zoomFit = useCallback(() => {
    setZoomMode("fit")
  }, [])

  return {
    selection,
    frameEngagedId,
    selectPage,
    selectElement,
    toggleElementSelection,
    selectPageAndOpen,
    toolbarTool,
    selectToolbarTool,
    canvasTool,
    shapeVariant,
    setShapeVariant,
    selectTextTool,
    selectShapeTool,
    selectPointerTool,
    panelOpen,
    setPanelOpen,
    panelPinned,
    isPanelVisible,
    panelMode,
    setPanelMode,
    togglePanelView,
    togglePanelPin,
    zoomMode,
    manualZoom,
    fitScale,
    setFitScale,
    effectiveScale,
    setZoomScale,
    zoomFit,
  }
}

export type DesignerUi = ReturnType<typeof useDesignerUi>
