import { useEffect, useRef } from 'react'
import { BufferAttribute, BufferGeometry, IcosahedronGeometry, LineBasicMaterial, LineSegments, PerspectiveCamera, Points, PointsMaterial, Scene, WebGLRenderer, WireframeGeometry } from 'three'

export default function ParticleField() {
  const mountRef = useRef(null)
  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return undefined
    let renderer
    try {
      const scene = new Scene()
      const camera = new PerspectiveCamera(55, mount.clientWidth / mount.clientHeight, 0.1, 100)
      camera.position.z = 5
      renderer = new WebGLRenderer({ alpha: true, antialias: true })
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8)); renderer.setSize(mount.clientWidth, mount.clientHeight); mount.appendChild(renderer.domElement)
      const geometry = new BufferGeometry(); const points = new Float32Array(1500 * 3)
      for (let i = 0; i < points.length; i += 3) { points[i] = (Math.random() - .5) * 8; points[i + 1] = (Math.random() - .5) * 5.5; points[i + 2] = (Math.random() - .5) * 4 }
      geometry.setAttribute('position', new BufferAttribute(points, 3))
      const material = new PointsMaterial({ color: 0x72ffe0, size: .045, sizeAttenuation: true, transparent: true, opacity: .9 }); const particles = new Points(geometry, material); scene.add(particles)
      const coreGeometry = new IcosahedronGeometry(1.55, 2)
      const core = new LineSegments(new WireframeGeometry(coreGeometry), new LineBasicMaterial({ color: 0x4dffd2, transparent: true, opacity: .42 }))
      const coreGlow = new LineSegments(new WireframeGeometry(new IcosahedronGeometry(1.62, 2)), new LineBasicMaterial({ color: 0x1bd6ba, transparent: true, opacity: .14 }))
      scene.add(core, coreGlow)
      const velocities = Array.from({ length: 1500 }, () => .006 + Math.random() * .014); const pointer = { x: 0, y: 0 }; let targetZoom = 5; let pulse = 1; let visible = true; let frame; let running = true
      const onMove = (event) => { const bounds = mount.getBoundingClientRect(); const x = (event.clientX - bounds.left) / bounds.width - .5; const y = (event.clientY - bounds.top) / bounds.height - .5; pointer.x = x * .55; pointer.y = y * .35; targetZoom = 4.25 + Math.min(Math.abs(x) + Math.abs(y), 1) * 1.1 }
      const onLeave = () => { pointer.x = 0; pointer.y = 0; targetZoom = 5 }
      const onClick = () => { pulse = 1.22 }
      const onResize = () => { const width = mount.clientWidth; const height = mount.clientHeight; camera.aspect = width / height; camera.updateProjectionMatrix(); renderer.setSize(width, height) }
      const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting })
      const animate = () => { if (!running) return; if (visible && !document.hidden) { const positions = geometry.attributes.position.array; for (let i = 1; i < positions.length; i += 3) { positions[i] -= velocities[(i - 1) / 3]; if (positions[i] < -3.2) positions[i] = 3.2 + Math.random() * 1.5 }; geometry.attributes.position.needsUpdate = true; particles.rotation.y += .0004; core.rotation.y -= .002; core.rotation.x += .0007; coreGlow.rotation.y -= .0014; coreGlow.rotation.x += .0005; particles.position.x += (pointer.x - particles.position.x) * .025; particles.position.y += (-pointer.y - particles.position.y) * .025; core.position.x += (pointer.x * .55 - core.position.x) * .035; core.position.y += (-pointer.y * .55 - core.position.y) * .035; coreGlow.position.copy(core.position); camera.position.z += (targetZoom - camera.position.z) * .035; pulse += (1 - pulse) * .08; core.scale.setScalar(pulse); coreGlow.scale.setScalar(pulse * 1.04); renderer.render(scene, camera) }; frame = requestAnimationFrame(animate) }
      const onVisibilityChange = () => { if (document.hidden) { running = false; cancelAnimationFrame(frame) } else if (!running) { running = true; animate() } }
      observer.observe(mount); mount.addEventListener('pointermove', onMove); mount.addEventListener('pointerleave', onLeave); mount.addEventListener('pointerdown', onClick); addEventListener('resize', onResize); document.addEventListener('visibilitychange', onVisibilityChange); animate()
      return () => { running = false; cancelAnimationFrame(frame); observer.disconnect(); mount.removeEventListener('pointermove', onMove); mount.removeEventListener('pointerleave', onLeave); mount.removeEventListener('pointerdown', onClick); removeEventListener('resize', onResize); document.removeEventListener('visibilitychange', onVisibilityChange); geometry.dispose(); material.dispose(); coreGeometry.dispose(); coreGlow.geometry.dispose(); core.material.dispose(); coreGlow.material.dispose(); renderer.dispose(); if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement) }
    } catch { mount.classList.add('particle-fallback'); return () => mount.classList.remove('particle-fallback') }
  }, [])
  return <div className="particle-field" ref={mountRef} aria-hidden="true" />
}
