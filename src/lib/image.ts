/** Crop + shrink a photo before upload (cheap phones, slow networks). Rect is in 0–1 fractions. */
export interface CropRect { x: number; y: number; w: number; h: number }

export async function cropImage(img: HTMLImageElement, rect: CropRect, maxSide = 1600, quality = 0.85): Promise<Blob> {
  const sx = rect.x * img.naturalWidth
  const sy = rect.y * img.naturalHeight
  const sw = rect.w * img.naturalWidth
  const sh = rect.h * img.naturalHeight
  const scale = Math.min(1, maxSide / Math.max(sw, sh))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(sw * scale)
  canvas.height = Math.round(sh * scale)
  const ctx = canvas.getContext('2d')!
  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height)
  return new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Could not read image'))), 'image/jpeg', quality),
  )
}
