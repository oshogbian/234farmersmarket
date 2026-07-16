import { useEffect, useState } from 'react'

function detectWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas')
    return !!(
      canvas.getContext('webgl') || canvas.getContext('experimental-webgl')
    )
  } catch {
    return false
  }
}

export function useWebGLSupport(): boolean {
  const [supported, setSupported] = useState(true)

  useEffect(() => {
    setSupported(detectWebGL())
  }, [])

  return supported
}

export function useShouldUse3D(): boolean {
  const webgl = useWebGLSupport()
  const isMobile = typeof window !== 'undefined' && window.innerWidth <= 768
  return webgl && !isMobile
}
