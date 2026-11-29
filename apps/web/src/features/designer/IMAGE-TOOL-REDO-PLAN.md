# PR #2 redo plan (reference: `cursor/image-tool-c648`)

[PR #2](https://github.com/ydga/ydga.github.io/pull/2) was closed (2026-11); land image support on `main` in focused branches.

Full spec draft: `projects/designer-image-tool.md` on reference branch (or cherry-pick that file in slice 0).

## Mental model

```
ImageLayer = bounds (x, y, width, height) + BackgroundSettings (image) + opacity/visible
```

Not `shape` + image fill.

## Slices

| Slice | Branch | Scope | Status |
|-------|--------|--------|--------|
| 1 | TBD `cursor/designer-image-model-31c5` | `ImageLayer` in `layers.ts`, layers list, `draw-image-layers`, PNG/PDF export | Planned |
| 2 | TBD `cursor/designer-image-canvas-31c5` | `image-layer-box`, move/resize (reuse shape handle patterns), smart snap | Planned |
| 3 | TBD `cursor/designer-image-toolbar-31c5` | Image tool in toolbar, file picker, place centered at intrinsic size, settings panel (fit, opacity, replace) | Planned |
| 4 | Optional `cursor/designer-placement-passthrough-31c5` | `pointer-events-none` on layers during placement tools only | Planned |

## Already on `main` (do not reintroduce from old PR #2)

- Floating sidebar, export ZIP, page duplicate, frame name focus
- Canvas interaction (#10), pen/line (#11), rotation (#12)
- Preview guides off by default

## Deferred (from v1 spec)

- Blob URL persistence across reloads
- Crop UI, drop-on-canvas, focal point, radius/border, filters

## Reference commits

Branch tip ~ `e31cff6` — cherry-pick per slice; prefer selective port over merge.