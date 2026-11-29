import { zipSync } from "fflate"
import { jsPDF } from "jspdf"

import { drawExportGuides } from "@/features/designer/lib/draw-export-guides"
import { drawShapeLayersOnContext } from "@/features/designer/lib/draw-shape-layers"
import { drawTextLayersOnContext } from "@/features/designer/lib/draw-text-layers"
import {
  isPrintDocument,
  isScreenDocument,
} from "@/features/designer/lib/document-intent"
import { getExportDimensions } from "@/features/designer/lib/dimensions"
import {
  mergeExportOverrides,
  type PageExportOverrides,
} from "@/features/designer/lib/export-settings"
import { renderBackground } from "@/features/designer/lib/render-background"
import type { Layer } from "@/features/designer/model/layers"
import type { CanvasSettings } from "@/features/designer/model/types"

const JPEG_QUALITY = 0.92

export type ExportJob = {
  frameId: string
  pageName: string
  settings: CanvasSettings
  overrides: PageExportOverrides
  sourceCanvas: HTMLCanvasElement | null
  layers: Layer[]
}

function drawFrameLayersOnContext(
  context: CanvasRenderingContext2D,
  layers: Layer[],
  trimOffsetPx: number
) {
  const ordered = [...layers].reverse()

  return ordered.reduce<Promise<void>>(async (chain, layer) => {
    await chain

    if (layer.kind === "shape") {
      await drawShapeLayersOnContext(context, [layer], trimOffsetPx)
    } else if (layer.kind === "text") {
      drawTextLayersOnContext(context, [layer], trimOffsetPx)
    }
  }, Promise.resolve())
}

export async function renderExportCanvas(
  settings: CanvasSettings,
  sourceCanvas: HTMLCanvasElement | null,
  layers: Layer[]
): Promise<HTMLCanvasElement> {
  const exportDimensions = getExportDimensions(settings)
  const { exportWidthPx, exportHeightPx, bleedPx } = exportDimensions

  const canvas = document.createElement("canvas")
  canvas.width = exportWidthPx
  canvas.height = exportHeightPx

  const context = canvas.getContext("2d")
  if (!context) {
    throw new Error("Could not create export canvas context")
  }

  context.clearRect(0, 0, exportWidthPx, exportHeightPx)

  if (
    sourceCanvas &&
    sourceCanvas.width === exportWidthPx &&
    sourceCanvas.height === exportHeightPx
  ) {
    context.drawImage(sourceCanvas, 0, 0)
  } else {
    await renderBackground(
      context,
      exportWidthPx,
      exportHeightPx,
      settings.background
    )
  }

  if (layers.length > 0) {
    await drawFrameLayersOnContext(context, layers, bleedPx)
  }

  drawExportGuides(context, settings, settings.export.burnIn)

  return canvas
}

function sanitizeFilename(name: string) {
  const trimmed = name.trim() || "Untitled"
  return trimmed.replace(/[^\w\- ]+/g, "").replace(/\s+/g, "-")
}

function buildExportBasename(
  pageName: string,
  jobIndex: number,
  jobCount: number,
  frameId: string
) {
  const base = sanitizeFilename(pageName)
  if (jobCount <= 1) {
    return base
  }

  const suffix = `${jobIndex + 1}-${frameId.slice(0, 8)}`
  return `${base}-page-${suffix}`
}

export async function downloadExport(
  settings: CanvasSettings,
  sourceCanvas: HTMLCanvasElement | null,
  pageName: string,
  layers: Layer[] = []
) {
  await downloadExports([
    {
      frameId: "export",
      pageName,
      settings,
      overrides: {
        pixelScale: settings.pixelScale,
        screenFormat: settings.export.screenFormat,
        dpi: settings.dpi,
      },
      sourceCanvas,
      layers,
    },
  ])
}

type ExportFilePayload = {
  filename: string
  data: Uint8Array
}

async function buildExportFilePayload(
  job: ExportJob,
  jobIndex: number,
  jobCount: number
): Promise<ExportFilePayload> {
  const settings = mergeExportOverrides(job.settings, job.overrides)
  const exportCanvas = await renderExportCanvas(
    settings,
    job.sourceCanvas,
    job.layers
  )
  const exportDimensions = getExportDimensions(settings)
  const baseName = buildExportBasename(
    job.pageName,
    jobIndex,
    jobCount,
    job.frameId
  )
  const sizeLabel = `${exportDimensions.exportWidthPx}x${exportDimensions.exportHeightPx}`

  if (isScreenDocument(settings)) {
    const format = settings.export.screenFormat
    const mimeType = format === "jpg" ? "image/jpeg" : "image/png"
    const dataUrl =
      format === "jpg"
        ? exportCanvas.toDataURL(mimeType, JPEG_QUALITY)
        : exportCanvas.toDataURL(mimeType)

    const blob = await fetch(dataUrl).then((response) => response.blob())

    return {
      filename: `${baseName}-${sizeLabel}.${format}`,
      data: new Uint8Array(await blob.arrayBuffer()),
    }
  }

  if (isPrintDocument(settings)) {
    const pngData = exportCanvas.toDataURL("image/png")
    const widthMm = (exportDimensions.exportWidthPx / settings.dpi) * 25.4
    const heightMm = (exportDimensions.exportHeightPx / settings.dpi) * 25.4
    const orientation = widthMm >= heightMm ? "landscape" : "portrait"

    const pdf = new jsPDF({
      orientation,
      unit: "mm",
      format: [widthMm, heightMm],
    })

    pdf.addImage(pngData, "PNG", 0, 0, widthMm, heightMm, undefined, "FAST")
    const blob = pdf.output("blob")

    return {
      filename: `${baseName}-${sizeLabel}.pdf`,
      data: new Uint8Array(await blob.arrayBuffer()),
    }
  }

  throw new Error("Unsupported export document type")
}

function uniqueZipName(
  zipFiles: Record<string, Uint8Array>,
  filename: string
) {
  if (!zipFiles[filename]) {
    return filename
  }

  const dot = filename.lastIndexOf(".")
  const stem = dot === -1 ? filename : filename.slice(0, dot)
  const ext = dot === -1 ? "" : filename.slice(dot)

  let counter = 2
  let candidate = `${stem}-${counter}${ext}`
  while (zipFiles[candidate]) {
    counter += 1
    candidate = `${stem}-${counter}${ext}`
  }

  return candidate
}

export async function downloadExports(jobs: ExportJob[]) {
  const jobCount = jobs.length
  if (jobCount === 0) {
    return
  }

  if (jobCount === 1) {
    const file = await buildExportFilePayload(jobs[0]!, 0, 1)
    await triggerDownloadFromBlob(new Blob([file.data as BlobPart]), file.filename)
    return
  }

  const zipFiles: Record<string, Uint8Array> = {}

  for (let index = 0; index < jobCount; index += 1) {
    const file = await buildExportFilePayload(jobs[index]!, index, jobCount)
    const zipName = uniqueZipName(zipFiles, file.filename)
    zipFiles[zipName] = file.data
  }

  const zipped = zipSync(zipFiles)
  const zipBase = sanitizeFilename(jobs[0]!.pageName)
  await triggerDownloadFromBlob(
    new Blob([zipped as BlobPart], { type: "application/zip" }),
    `${zipBase}-${jobCount}-pages.zip`
  )
}

async function triggerDownload(href: string, filename: string) {
  await new Promise<void>((resolve) => {
    requestAnimationFrame(() => resolve())
  })

  const link = document.createElement("a")
  link.download = filename
  link.href = href
  link.rel = "noopener"
  link.style.display = "none"
  document.body.appendChild(link)
  link.click()
  link.remove()
}

async function triggerDownloadFromBlob(blob: Blob, filename: string) {
  const href = URL.createObjectURL(blob)
  try {
    await triggerDownload(href, filename)
  } finally {
    window.setTimeout(() => URL.revokeObjectURL(href), 2_000)
  }
}