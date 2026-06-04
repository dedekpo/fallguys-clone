import { useCallback, useEffect, useRef } from 'react'
import { useThree } from '@react-three/fiber'
import { type MouseLookDelta } from '../../core/systems/camera-input-system'

export type ConsumeMouseLookDelta = () => MouseLookDelta

export function usePointerMouseLook(): ConsumeMouseLookDelta {
  const deltaRef = useRef<MouseLookDelta>({ dx: 0, dy: 0 })
  const canvas = useThree((s) => s.gl.domElement)

  useEffect(() => {
    function requestLock() {
      if (document.pointerLockElement !== canvas) canvas.requestPointerLock()
    }

    function onMouseMove(event: MouseEvent) {
      if (document.pointerLockElement !== canvas) return
      deltaRef.current.dx += event.movementX
      deltaRef.current.dy += event.movementY
    }

    canvas.addEventListener('click', requestLock)
    document.addEventListener('mousemove', onMouseMove)
    return () => {
      canvas.removeEventListener('click', requestLock)
      document.removeEventListener('mousemove', onMouseMove)
    }
  }, [canvas])

  return useCallback(() => {
    const delta = { dx: deltaRef.current.dx, dy: deltaRef.current.dy }
    deltaRef.current.dx = 0
    deltaRef.current.dy = 0
    return delta
  }, [])
}
