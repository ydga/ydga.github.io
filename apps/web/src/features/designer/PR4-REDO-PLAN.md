# PR #4 redo plan (reference: `cursor/element-drag-on-first-press-3ea8`)

PR #4 was closed; ideas are re-landed on `main` in focused branches.

## Slices

| Slice | Branch | Scope | Status |
|-------|--------|--------|--------|
| 1 | `cursor/canvas-interaction-first-drag-31c5` | First-press move, handle vs move, proportional corners, Shift+Option duplicate-drag, w/h resize fix | Merged ([#10](https://github.com/ydga/ydga.github.io/pull/10)) |
| 2 | `cursor/canvas-pen-lines-31c5` | Line draw/edit, dashes, pen, polygon close, vertex nudge | Merged ([#11](https://github.com/ydga/ydga.github.io/pull/11)) |
| 3 | `cursor/canvas-rotation-31c5` | Rotation handles, export | Merged ([#12](https://github.com/ydga/ydga.github.io/pull/12)) |
| 4 | `cursor/layers-groups-31c5` | Groups, ⌘/Ctrl+G/U, list UX, rename | Merged ([#14](https://github.com/ydga/ydga.github.io/pull/14)) |

## Already on `main` (do not reintroduce from old PR)

- Floating sidebar (#1), app shell (#7), frame name focus (#8), export ZIP + page duplicate (#9)
- Preview guides off by default

## Related

- Image tool redo: `IMAGE-TOOL-REDO-PLAN.md` (ex–[PR #2](https://github.com/ydga/ydga.github.io/pull/2))

## Reference

Old branch tip: `5f0399d` — full diff vs merge-base when implementing a slice.