import { PanelLeft } from "lucide-react"

import { LayersPanel } from "@/features/designer/components/layers/layers-panel"
import {
  ObjectSettingsPanel,
  PageSettingsPanel,
} from "@/features/designer/components/layout/page-settings-panel"
import {
  getFramePanelTitle,
  getPanelTitle,
} from "@/features/designer/components/layout/panel-title"
import { TextLayerSettingsPanel } from "@/features/designer/components/settings/text-layer-settings-panel"
import { ShapeLayerSettingsPanel } from "@/features/designer/components/settings/shape-layer-settings-panel"
import { ExportSettingsPanel } from "@/features/designer/components/settings/export-settings-panel"
import { getExportDimensions } from "@/features/designer/lib/dimensions"
import type {
  Layer,
  ShapeLayer,
  ShapeLayerUpdatePatch,
  TextLayer,
  TextLayerUpdatePatch,
} from "@/features/designer/model/layers"
import {
  resolveContextPanelMode,
  type Selection,
} from "@/features/designer/model/ui-types"
import type { DesignerFrames } from "@/features/designer/state/use-designer-frames"
import type { DesignerUi } from "@/features/designer/state/use-designer-ui"
import {
  InspectorPanel,
  PanelBody,
  PanelFrame,
  PanelHeader,
  PanelScrollArea,
} from "@workspace/ui/components/app-shell"
import { PanelIconTileToggle } from "@workspace/ui/components/settings/panel-icon-tile-toggle"
import { panelIconClassName } from "@workspace/ui/components/settings/settings-field-styles"

type ContextPanelProps = {
  layout?: "docked" | "floating"
  ui: DesignerUi
  frames: DesignerFrames
  getCanvasForFrame: (frameId: string) => HTMLCanvasElement | null
  onImageUpload: (file: File | null) => void
  layers: Layer[]
  activeFrameId: string
  onReorderLayers: (
    frameId: string,
    fromLayerId: string,
    toLayerId: string
  ) => void
  onUpdateTextLayer: (layerId: string, patch: TextLayerUpdatePatch) => void
  onUpdateShapeLayer: (layerId: string, patch: ShapeLayerUpdatePatch) => void
  onUpdateGroupLayer: (
    layerId: string,
    patch: import("@/features/designer/model/layers").GroupLayerUpdatePatch
  ) => void
  onRenameLayer: (layerId: string, name: string) => void
  onGroupLayers: (frameId: string, layerIds: string[]) => string | null
  onUngroupLayer: (groupId: string) => void
  onRemoveLayer: (layerId: string) => void
  onShapeFillImageUpload: (layerId: string, file: File | null) => void
}

function getSelectedTextLayer(
  selection: Selection,
  layers: Layer[],
  activeFrameId: string
): TextLayer | null {
  if (selection.kind !== "element" || selection.pageId !== activeFrameId) {
    return null
  }

  const found = layers.find((l) => l.id === selection.elementId)
  return found?.kind === "text" ? found : null
}

function getSelectedShapeLayer(
  selection: Selection,
  layers: Layer[],
  activeFrameId: string
): ShapeLayer | null {
  if (selection.kind !== "element" || selection.pageId !== activeFrameId) {
    return null
  }

  const found = layers.find((l) => l.id === selection.elementId)
  return found?.kind === "shape" ? found : null
}

export function ContextPanel({
  layout = "docked",
  ui,
  frames,
  getCanvasForFrame,
  onImageUpload,
  layers,
  activeFrameId,
  onReorderLayers,
  onUpdateTextLayer,
  onUpdateShapeLayer,
  onUpdateGroupLayer,
  onRenameLayer,
  onGroupLayers,
  onUngroupLayer,
  onRemoveLayer,
  onShapeFillImageUpload,
}: ContextPanelProps) {
  const { selection, panelMode, toolbarTool } = ui
  const contextPanelMode = resolveContextPanelMode(
    toolbarTool,
    panelMode,
    selection
  )

  const selectedTextLayer = getSelectedTextLayer(
    selection,
    layers,
    activeFrameId
  )

  const selectedShapeLayer = getSelectedShapeLayer(
    selection,
    layers,
    activeFrameId
  )

  const { trimWidthPx, trimHeightPx } = getExportDimensions(frames.settings)

  const title =
    contextPanelMode === "export"
      ? "Export"
      : contextPanelMode === "layers"
        ? "Layers"
        : selection.kind === "page"
          ? getFramePanelTitle(frames.frameName)
          : selectedTextLayer != null
            ? "Text"
            : selectedShapeLayer != null
              ? "Shape"
              : getPanelTitle(selection)

  const panelContent = (
    <PanelFrame className={layout === "floating" ? "h-full" : undefined}>
      <PanelHeader
        title={title}
        actions={
          <PanelIconTileToggle
            type="button"
            aria-label={ui.panelPinned ? "Unpin sidebar" : "Pin sidebar"}
            pressed={ui.panelPinned}
            onPressedChange={() => ui.togglePanelPin()}
          >
            <PanelLeft className={panelIconClassName} />
          </PanelIconTileToggle>
        }
      />

      <PanelBody fill={contextPanelMode === "export"}>
        {contextPanelMode === "export" ? (
          <ExportSettingsPanel
            frames={frames.frames}
            getCanvasForFrame={getCanvasForFrame}
            onFrameNameChange={frames.setFrameNameForFrame}
            layers={layers}
          />
        ) : (
          <PanelScrollArea>
            {contextPanelMode === "layers" ? (
              <LayersPanel
                ui={ui}
                frameId={activeFrameId}
                layers={layers}
                onReorder={onReorderLayers}
                onUpdateLayer={onUpdateTextLayer}
                onUpdateShapeLayer={onUpdateShapeLayer}
                onUpdateGroupLayer={onUpdateGroupLayer}
                onRenameLayer={onRenameLayer}
                onGroupLayers={onGroupLayers}
                onUngroupLayer={onUngroupLayer}
                onRemoveLayer={onRemoveLayer}
              />
            ) : selection.kind === "page" ? (
              <PageSettingsPanel
                settings={frames.settings}
                dispatch={frames.dispatch}
                onImageUpload={onImageUpload}
              />
            ) : selectedTextLayer ? (
              <TextLayerSettingsPanel
                layer={selectedTextLayer}
                trimWidthPx={trimWidthPx}
                trimHeightPx={trimHeightPx}
                onUpdate={(patch) =>
                  onUpdateTextLayer(selectedTextLayer.id, patch)
                }
              />
            ) : selectedShapeLayer ? (
              <ShapeLayerSettingsPanel
                layer={selectedShapeLayer}
                trimWidthPx={trimWidthPx}
                trimHeightPx={trimHeightPx}
                onUpdate={(patch) =>
                  onUpdateShapeLayer(selectedShapeLayer.id, patch)
                }
                onFillImageUpload={(file) =>
                  onShapeFillImageUpload(selectedShapeLayer.id, file)
                }
              />
            ) : (
              <ObjectSettingsPanel />
            )}
          </PanelScrollArea>
        )}
      </PanelBody>
    </PanelFrame>
  )

  if (layout === "floating") {
    return (
      <aside
        className="flex h-full w-full min-h-0 flex-col overflow-hidden bg-background"
        aria-hidden={!ui.isPanelVisible}
      >
        {panelContent}
      </aside>
    )
  }

  return (
    <InspectorPanel open={ui.isPanelVisible}>
      {panelContent}
    </InspectorPanel>
  )
}