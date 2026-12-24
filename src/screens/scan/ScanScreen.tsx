/**
 * Scan — photograph any English textbook page, crop it, and read it at your own level.
 * Camera via <input type="file" capture>, crop + shrink on the phone, POST /scan, open in the reader.
 */
import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import { useScan } from '../../api/queries'
import { Button, LoadingDots, Mascot, Screen } from '../../components'
import { useOnline } from '../../hooks/useOnline'
import { feedback } from '../../lib/feedback'
import { t } from '../../lib/i18n'
import { cropImage } from '../../lib/image'
import type { CropRect } from '../../lib/image'
import { ROUTES } from '../../routes'
import { useAppStore } from '../../store/useAppStore'
import { useScanStore } from '../../store/useScanStore'
import { CropBox } from './CropBox'

const FULL: CropRect = { x: 0.05, y: 0.05, w: 0.9, h: 0.9 }

export function ScanScreen() {
  const navigate = useNavigate()
  const lang = useAppStore((s) => s.language)
  const studentId = useAppStore((s) => s.student?.id)
  const setResult = useScanStore((s) => s.setResult)
  const online = useOnline()
  const scan = useScan()

  const cameraInput = useRef<HTMLInputElement>(null)
  const galleryInput = useRef<HTMLInputElement>(null)
  const imgRef = useRef<HTMLImageElement>(null)
  const [photo, setPhoto] = useState<string | null>(null)
  const [rect, setRect] = useState<CropRect>(FULL)

  useEffect(() => () => void (photo && URL.revokeObjectURL(photo)), [photo])

  const onFile = (f: File | undefined) => {
    if (!f) return
    setPhoto(URL.createObjectURL(f))
    setRect(FULL)
    scan.reset()
  }

  const send = async () => {
    if (!imgRef.current || !studentId) return
    const blob = await cropImage(imgRef.current, rect)
    scan.mutate(
      { image: blob, studentId, lang },
      {
        onSuccess: (res) => {
          feedback.correct()
          setResult(res.sentences, URL.createObjectURL(blob))
          navigate(ROUTES.scanResult)
        },
        onError: () => feedback.wrong(),
      },
    )
  }

  const inputs = (
    <>
      <input ref={cameraInput} type="file" accept="image/*" capture="environment" hidden onChange={(e) => onFile(e.target.files?.[0])} />
      <input ref={galleryInput} type="file" accept="image/*" hidden onChange={(e) => onFile(e.target.files?.[0])} />
    </>
  )

  if (scan.isPending) {
    return (
      <Screen title={t('scanTitle', lang)}>
        <div className="flex min-h-[60dvh] flex-col items-center justify-center gap-4">
          <Mascot pose="loading" size={140} />
          <LoadingDots label={t('reading', lang)} />
        </div>
      </Screen>
    )
  }

  if (!photo) {
    return (
      <Screen
        title={t('scanTitle', lang)}
        onBack={() => navigate(ROUTES.home)}
        action={
          <Button fullWidth size="lg" disabled={!online} onClick={() => cameraInput.current?.click()}>
            {online ? t('openCamera', lang) : t('needsInternet', lang)}
          </Button>
        }
      >
        {inputs}
        <div className="flex flex-col items-center gap-5 pt-6 text-center">
          <Mascot pose="happy" size={130} />
          <p className="text-lg font-bold">Take a photo of any English page from your textbook.</p>
          <p className="text-base text-muted">SETU will show it at your level, sentence by sentence.</p>
          <Button variant="ghost" onClick={() => galleryInput.current?.click()}>
            Choose from gallery
          </Button>
        </div>
      </Screen>
    )
  }

  return (
    <Screen
      title={t('scanTitle', lang)}
      onBack={() => setPhoto(null)}
      action={
        <div className="flex gap-3">
          <Button variant="secondary" className="flex-1" onClick={() => cameraInput.current?.click()}>
            Retake
          </Button>
          <Button className="flex-[2]" disabled={!online} onClick={send}>
            {t('useThisPart', lang)}
          </Button>
        </div>
      }
    >
      {inputs}
      <p className="mb-3 text-base text-muted">Drag the corners around the paragraph you want to read.</p>
      <CropBox src={photo} rect={rect} onChange={setRect} imgRef={imgRef} />
      {scan.isError && <p className="mt-3 text-center font-bold text-danger">Could not read the page. Try a clearer photo.</p>}
    </Screen>
  )
}
