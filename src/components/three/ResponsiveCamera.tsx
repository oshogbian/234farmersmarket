import { useLayoutEffect } from 'react'
import { useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { TOUCH } from 'three'
import type { SceneCameraConfig } from '../../hooks/useSceneViewport'

interface ResponsiveCameraProps {
  config: SceneCameraConfig
  enableControls: boolean
  autoRotate: boolean
  isMobile: boolean
}

export function ResponsiveCamera({
  config,
  enableControls,
  autoRotate,
  isMobile,
}: ResponsiveCameraProps) {
  const { camera, size } = useThree()

  useLayoutEffect(() => {
    if (!('fov' in camera)) return
    camera.position.set(...config.position)
    camera.fov = config.fov
    camera.near = 0.1
    camera.far = 100
    camera.updateProjectionMatrix()
  }, [camera, config, size.width, size.height])

  const controlsEnabled = enableControls || isMobile

  return (
    <OrbitControls
      enabled={controlsEnabled}
      enableZoom={false}
      enablePan={false}
      enableRotate={controlsEnabled}
      autoRotate={autoRotate && !controlsEnabled}
      autoRotateSpeed={0.6}
      rotateSpeed={isMobile ? 0.85 : 0.55}
      maxPolarAngle={Math.PI / 2.12}
      minPolarAngle={Math.PI / 4.8}
      target={config.target}
      touches={{
        ONE: TOUCH.ROTATE,
        TWO: TOUCH.DOLLY_PAN,
      }}
    />
  )
}
