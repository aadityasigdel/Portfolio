import { useEffect, useRef } from 'react'
import { BufferAttribute, BufferGeometry, PerspectiveCamera, Points, PointsMaterial, Scene, WebGLRenderer } from 'three'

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
      const geometry = new BufferGeometry(); const points = new Float32Array(900 * 3)
      for (let i = 0; i < points.length; i += 3) { points[i] = (Math.random() - .5) * 9; points[i + 1] = (Math.random() - .5) * 6; points[i + 2] = (Math.random() - .5) * 5 }
      geometry.setAttribute('position', new BufferAttribute(points, 3))
      const material = new PointsMaterial({ color: 0x4dffd2, size: .018, transparent: true, opacity: .8 }); const particles = new Points(geometry, material); scene.add(particles)
      const pointer = { x: 0, y: 0 }; let visible = true; let frame; let running = true
      const onMove = (event) => { pointer.x = (event.clientX / innerWidth - .5) * .18; pointer.y = (event.clientY / innerHeight - .5) * .12 }
      const onResize = () => { const width = mount.clientWidth; const height = mount.clientHeight; camera.aspect = width / height; camera.updateProjectionMatrix(); renderer.setSize(width, height) }
      const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting })
      const animate = () => { if (!running) return; if (visible && !document.hidden) { particles.rotation.y += .0008; particles.rotation.x += .00025; particles.position.x += (pointer.x - particles.position.x) * .025; particles.position.y += (-pointer.y - particles.position.y) * .025; renderer.render(scene, camera) }; frame = requestAnimationFrame(animate) }
      const onVisibilityChange = () => { if (document.hidden) { running = false; cancelAnimationFrame(frame) } else if (!running) { running = true; animate() } }
      observer.observe(mount); addEventListener('pointermove', onMove); addEventListener('resize', onResize); document.addEventListener('visibilitychange', onVisibilityChange); animate()
      return () => { running = false; cancelAnimationFrame(frame); observer.disconnect(); removeEventListener('pointermove', onMove); removeEventListener('resize', onResize); document.removeEventListener('visibilitychange', onVisibilityChange); geometry.dispose(); material.dispose(); renderer.dispose(); if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement) }
    } catch { mount.classList.add('particle-fallback'); return () => mount.classList.remove('particle-fallback') }
  }, [])
  return <div className="particle-field" ref={mountRef} aria-hidden="true" />
}
