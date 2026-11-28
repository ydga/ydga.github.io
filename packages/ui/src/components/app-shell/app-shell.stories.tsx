import type { Meta, StoryObj } from "@storybook/react-vite"
import { useState } from "react"
import { Layers, MousePointer2, PanelLeft, Shapes, Square } from "lucide-react"

import { Button } from "@workspace/ui/components/button"
import { NavIconButton } from "@workspace/ui/components/settings/nav-icon-button"
import { PanelIconTileButton } from "@workspace/ui/components/settings/panel-icon-tile-button"
import { panelIconClassName } from "@workspace/ui/components/settings/settings-field-styles"
import { SettingSection } from "@workspace/ui/components/settings/setting-section"
import { SlidingNavIndicator, SlidingNavItem } from "@workspace/ui/components/settings/sliding-nav-indicator"
import { ProTooltipProvider } from "@workspace/ui/components/tooltip"
import {
  AppShell,
  InspectorPanel,
  PanelBody,
  PanelFrame,
  PanelHeader,
  PanelScrollArea,
  StageChrome,
  StageFooter,
  StageSurface,
} from "@workspace/ui/components/app-shell"

const meta = {
  title: "App shell/Designer layout",
  tags: ["ai-generated"],
  decorators: [
    (Story) => (
      <ProTooltipProvider>
        <div className="h-svh w-full">
          <Story />
        </div>
      </ProTooltipProvider>
    ),
  ],
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: function Render() {
    const [panelOpen, setPanelOpen] = useState(true)
    const [tool, setTool] = useState("pointer")

    return (
      <AppShell>
        <StageSurface>
          <StageChrome position="top-right" variant="frosted" innerClassName="overflow-visible">
            <nav className="flex flex-col gap-0.5" aria-label="Tools">
              <NavIconButton
                aria-label="Select"
                active={tool === "pointer"}
                onClick={() => setTool("pointer")}
              >
                <MousePointer2 className="size-4" />
              </NavIconButton>
              <NavIconButton
                aria-label="Text"
                active={tool === "text"}
                onClick={() => setTool("text")}
              >
                <Square className="size-4" />
              </NavIconButton>
              <NavIconButton
                aria-label="Shape"
                active={tool === "shape"}
                onClick={() => setTool("shape")}
              >
                <Shapes className="size-4" />
              </NavIconButton>
            </nav>
          </StageChrome>

          <div className="flex min-h-0 flex-1 items-center justify-center p-8">
            <div className="flex aspect-square w-64 max-w-full items-center justify-center rounded-lg border border-dashed border-foreground/20 bg-background/50 text-sm text-muted-foreground shadow-sm">
              Canvas area
            </div>
          </div>

          <StageFooter>
            <div className="flex items-center justify-between gap-4 px-4 py-2">
              <SlidingNavIndicator activeIndex={0} variant="segmented" className="flex h-7">
                <SlidingNavItem>
                  <button
                    type="button"
                    className="flex size-7 items-center justify-center rounded-squircle text-xs font-medium"
                  >
                    1
                  </button>
                </SlidingNavItem>
                <SlidingNavItem>
                  <button
                    type="button"
                    className="flex size-7 items-center justify-center rounded-squircle text-xs text-muted-foreground"
                  >
                    2
                  </button>
                </SlidingNavItem>
              </SlidingNavIndicator>
              <Button variant="outline" size="sm">
                100%
              </Button>
            </div>
          </StageFooter>
        </StageSurface>

        <InspectorPanel open={panelOpen}>
          <PanelFrame>
            <PanelHeader
              title="Frame"
              actions={
                <PanelIconTileButton
                  type="button"
                  aria-label="Toggle sidebar"
                  onClick={() => setPanelOpen((open) => !open)}
                >
                  <PanelLeft className={panelIconClassName} />
                </PanelIconTileButton>
              }
            />
            <PanelBody>
              <PanelScrollArea>
                <SettingSection title="Dimensions">
                  <p className="text-xs text-muted-foreground">
                    Inspector content scrolls independently of the stage.
                  </p>
                </SettingSection>
                <SettingSection title="Presets">
                  <div className="flex gap-2">
                    <Layers className="size-4 text-muted-foreground" aria-hidden />
                    <span className="text-xs text-muted-foreground">
                      Use shell primitives in the designer feature.
                    </span>
                  </div>
                </SettingSection>
              </PanelScrollArea>
            </PanelBody>
          </PanelFrame>
        </InspectorPanel>
      </AppShell>
    )
  },
}