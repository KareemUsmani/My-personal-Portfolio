import { useEffect, useRef } from 'react'
import * as THREE from 'three'

/**
 * Lightweight Three.js layer used behind the hero.
 * A drifting particle constellation + slow wireframe rings, tinted in brand red.
 */
export default function ThreeScene() {
  const mountRef = useRef(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let width = mount.clientWidth || window.innerWidth
    let height = mount.clientHeight || window.innerHeight

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 100)
    camera.position.set(0, 0, 13)

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' })
    } catch (error) {
      return undefined
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(width, height)
    renderer.setClearColor(0x000000, 0)
    mount.appendChild(renderer.domElement)

    const disposables = []
    const group = new THREE.Group()
    scene.add(group)

    /* ---------------- particles ---------------- */
    const count = 150
    const positions = new Float32Array(count * 3)
    const speeds = new Float32Array(count)

    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 26
      positions[i * 3 + 1] = (Math.random() - 0.5) * 15
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 1
      speeds[i] = 0.0015 + Math.random() * 0.004
    }

    // soft round dot texture (default points render as hard squares)
    const spriteCanvas = document.createElement('canvas')
    spriteCanvas.width = 64
    spriteCanvas.height = 64
    const spriteContext = spriteCanvas.getContext('2d')
    const gradient = spriteContext.createRadialGradient(32, 32, 0, 32, 32, 32)
    gradient.addColorStop(0, 'rgba(255,255,255,1)')
    gradient.addColorStop(1, 'rgba(255,255,255,0)')
    spriteContext.fillStyle = gradient
    spriteContext.fillRect(0, 0, 64, 64)
    const spriteTexture = new THREE.CanvasTexture(spriteCanvas)

    const pointsGeometry = new THREE.BufferGeometry()
    pointsGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const pointsMaterial = new THREE.PointsMaterial({
      color: 0xe10600,
      map: spriteTexture,
      size: 0.14,
      transparent: true,
      opacity: 0.35,
      depthWrite: false,
      sizeAttenuation: true,
    })
    const points = new THREE.Points(pointsGeometry, pointsMaterial)
    group.add(points)
    disposables.push(pointsGeometry, pointsMaterial)

    /* ---------------- connective lines ---------------- */
    const linePositions = []
    for (let i = 0; i < count; i += 1) {
      for (let j = i + 1; j < count; j += 1) {
        const dx = positions[i * 3] - positions[j * 3]
        const dy = positions[i * 3 + 1] - positions[j * 3 + 1]
        if (Math.hypot(dx, dy) < 2.2 && Math.random() > 0.72) {
          linePositions.push(
            positions[i * 3],
            positions[i * 3 + 1],
            positions[i * 3 + 2],
            positions[j * 3],
            positions[j * 3 + 1],
            positions[j * 3 + 2],
          )
        }
      }
    }

    const lineGeometry = new THREE.BufferGeometry()
    lineGeometry.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3))
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0xe10600,
      transparent: true,
      opacity: 0.055,
      depthWrite: false,
    })
    const lines = new THREE.LineSegments(lineGeometry, lineMaterial)
    group.add(lines)
    disposables.push(lineGeometry, lineMaterial, spriteTexture)

    /* ---------------- wireframe rings ---------------- */
    const rings = new THREE.Group()
    rings.position.set(7.2, 2.1, -2)

    const ringConfigs = [
      { radius: 1.5, opacity: 0.2, rotation: [Math.PI / 2.4, 0.2, 0] },
      { radius: 2.1, opacity: 0.11, rotation: [Math.PI / 1.7, 0.6, 0.3] },
      { radius: 2.7, opacity: 0.06, rotation: [Math.PI / 3, -0.4, 0.1] },
    ]

    const ringMeshes = []
    ringConfigs.forEach((config) => {
      const geometry = new THREE.TorusGeometry(config.radius, 0.006, 6, 160)
      const material = new THREE.MeshBasicMaterial({
        color: 0xe10600,
        transparent: true,
        opacity: config.opacity,
        depthWrite: false,
      })
      const mesh = new THREE.Mesh(geometry, material)
      mesh.rotation.set(...config.rotation)
      rings.add(mesh)
      ringMeshes.push(mesh)
      disposables.push(geometry, material)
    })
    group.add(rings)

    /* ---------------- interaction ---------------- */
    const mouse = { x: 0, y: 0 }
    const target = { x: 0, y: 0 }

    const handlePointer = (event) => {
      target.x = (event.clientX / window.innerWidth - 0.5) * 2
      target.y = (event.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('pointermove', handlePointer, { passive: true })

    const resize = () => {
      width = mount.clientWidth || window.innerWidth
      height = mount.clientHeight || window.innerHeight
      if (!width || !height) return
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
    }
    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(mount)

    /* ---------------- loop ---------------- */
    const clock = new THREE.Clock()
    let frame = 0
    let visible = true

    const handleVisibility = () => {
      visible = document.visibilityState === 'visible'
      if (visible) clock.start()
    }
    document.addEventListener('visibilitychange', handleVisibility)

    const animate = () => {
      frame = requestAnimationFrame(animate)
      if (!visible) return

      const delta = Math.min(clock.getDelta(), 0.05)
      const time = clock.elapsedTime

      mouse.x += (target.x - mouse.x) * 0.045
      mouse.y += (target.y - mouse.y) * 0.045

      if (!reduceMotion) {
        const attribute = pointsGeometry.getAttribute('position')
        for (let i = 0; i < count; i += 1) {
          const yIndex = i * 3 + 1
          attribute.array[yIndex] += speeds[i]
          if (attribute.array[yIndex] > 7.5) attribute.array[yIndex] = -7.5
        }
        attribute.needsUpdate = true

        points.rotation.y = Math.sin(time * 0.08) * 0.12
        ringMeshes.forEach((mesh, index) => {
          mesh.rotation.z += delta * (0.05 + index * 0.03)
          mesh.rotation.x += delta * 0.02
        })
        rings.rotation.y = Math.sin(time * 0.2) * 0.15
      }

      camera.position.x += (mouse.x * 0.9 - camera.position.x) * 0.05
      camera.position.y += (-mouse.y * 0.6 - camera.position.y) * 0.05
      camera.lookAt(0, 0, 0)

      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', handlePointer)
      document.removeEventListener('visibilitychange', handleVisibility)
      resizeObserver.disconnect()
      disposables.forEach((item) => item.dispose())
      renderer.dispose()
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement)
      }
    }
  }, [])

  return <div className="hero__canvas" ref={mountRef} aria-hidden="true" />
}
