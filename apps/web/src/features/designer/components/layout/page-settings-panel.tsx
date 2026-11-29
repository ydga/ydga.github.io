import { BackgroundSettingsSection } from "@/features/designer/components/settings/background-settings-section"
import {
  CanvasSettingsSection,
  PresetsSection,
} from "@/features/designer/components/settings/canvas-settings-section"
import { GuidesSettingsSection } from "@/features/designer/components/settings/guides-settings-section"
import type { CanvasSettings } from "@/features/designer/model/types"
import type { DesignerDispatch } from "@/features/designer/state/use-designer-settings"
import {
  PanelEmpty,
  PanelEmptyDescription,
  PanelEmptyTitle,
} from "@workspace/ui/components/app-shell"
import { panelSectionClassName } from "@workspace/ui/components/settings/settings-field-styles"

type PageSettingsPanelProps = {
  settings: CanvasSettings
  dispatch: DesignerDispatch
  onImageUpload: (file: File | null) => void
}

export function PageSettingsPanel({
  settings,
  dispatch,
  onImageUpload,
}: PageSettingsPanelProps) {
  return (
    <div className={panelSectionClassName}>
      <CanvasSettingsSection settings={settings} dispatch={dispatch} />
      <BackgroundSettingsSection
        settings={settings}
        dispatch={dispatch}
        onImageUpload={onImageUpload}
      />
      <PresetsSection settings={settings} dispatch={dispatch} />
      <GuidesSettingsSection settings={settings} dispatch={dispatch} />
    </div>
  )
}

export function ObjectSettingsPanel() {
  return (
    <PanelEmpty className="gap-3">
      <PanelEmptyTitle>Object settings</PanelEmptyTitle>
      <PanelEmptyDescription>
        Select an element to edit its properties. Coming with element tools.
      </PanelEmptyDescription>
    </PanelEmpty>
  )
}
