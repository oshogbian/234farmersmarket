import { useMemo } from 'react'
import { useMediaQuery } from './useMediaQuery'

export type SceneViewport = 'mobile' | 'tablet' | 'desktop'

export interface SceneCameraConfig {
  position: [number, number, number]
  fov: number
  target: [number, number, number]
}

export interface SceneQualityConfig {
  dpr: [number, number]
  shadows: boolean
  shadowMapSize: number
  boxScale: number
  packageScale: number
}

function getCameraForAspect(aspect: number, viewport: SceneViewport): SceneCameraConfig {
  if (viewport === 'mobile' || aspect < 0.85) {
    return { position: [0, 1.85, 4.35], fov: 46, target: [0, -0.05, 0] }
  }
  if (viewport === 'tablet' || aspect < 1.15) {
    return { position: [0, 1.7, 3.95], fov: 43, target: [0, -0.08, 0] }
  }
  return { position: [0, 1.55, 3.65], fov: 40, target: [0, -0.1, 0] }
}

export function useSceneViewport(containerAspect = 1): {
  viewport: SceneViewport
  isMobile: boolean
  isTablet: boolean
  camera: SceneCameraConfig
  quality: SceneQualityConfig
  sceneMinHeight: string
} {
  const isMobile = useMediaQuery('(max-width: 640px)')
  const isTablet = useMediaQuery('(min-width: 641px) and (max-width: 1024px)')

  const viewport: SceneViewport = isMobile ? 'mobile' : isTablet ? 'tablet' : 'desktop'

  return useMemo(() => {
    const camera = getCameraForAspect(containerAspect, viewport)

    const quality: SceneQualityConfig =
      viewport === 'mobile'
        ? {
            dpr: [1, 1.35],
            shadows: true,
            shadowMapSize: 512,
            boxScale: 1.05,
            packageScale: 0.48,
          }
        : viewport === 'tablet'
          ? {
              dpr: [1, 1.5],
              shadows: true,
              shadowMapSize: 768,
              boxScale: 1.1,
              packageScale: 0.5,
            }
          : {
              dpr: [1, 2],
              shadows: true,
              shadowMapSize: 1024,
              boxScale: 1.15,
              packageScale: 0.52,
            }

    const sceneMinHeight =
      viewport === 'mobile'
        ? 'h-[44vh] min-h-[280px] max-h-[400px]'
        : viewport === 'tablet'
          ? 'h-[55vh] min-h-[420px] max-h-[560px]'
          : 'h-[580px] xl:h-[640px]'

    return { viewport, isMobile, isTablet, camera, quality, sceneMinHeight }
  }, [containerAspect, viewport, isMobile, isTablet])
}
