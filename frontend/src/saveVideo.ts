// En iPhone/iPad, una PWA instalada no guarda bien los archivos con <a download>.
// La hoja nativa de compartir sí ofrece "Guardar video", que lo envía a Fotos.

const isIOS = () =>
  /iPad|iPhone|iPod/.test(navigator.userAgent) ||
  // iPadOS se identifica como Mac, pero con pantalla táctil
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)

export function createVideoFile(blob: Blob, title: string): File {
  const safeTitle = title.replace(/[\\/:*?"<>|\s]+/g, ' ').trim().slice(0, 50).trim() || 'video'
  return new File([blob], `${safeTitle}_HD.mp4`, { type: 'video/mp4' })
}

export function needsShareSheet(file: File): boolean {
  return isIOS() && !!navigator.canShare?.({ files: [file] })
}

export function downloadFile(file: File) {
  const downloadUrl = window.URL.createObjectURL(file)
  const link = document.createElement('a')
  link.href = downloadUrl
  link.download = file.name
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  window.URL.revokeObjectURL(downloadUrl)
}
