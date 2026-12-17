import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

// Textura "massinha": ruído fino usado como bump para dar aspecto de argila
function clayBump() {
  const c = document.createElement('canvas'); c.width = c.height = 256
  const x = c.getContext('2d'); const img = x.createImageData(256, 256)
  for (let i = 0; i < img.data.length; i += 4) {
    const v = 110 + Math.random() * 60
    img.data[i] = img.data[i + 1] = img.data[i + 2] = v; img.data[i + 3] = 255
  }
  x.putImageData(img, 0, 0)
  for (let i = 0; i < 90; i++) { // marcas de dedo
    x.strokeStyle = `rgba(${Math.random() < .5 ? 0 : 255},0,0,.08)`
    x.lineWidth = 2 + Math.random() * 5
    x.beginPath(); const a = Math.random() * 256, b = Math.random() * 256
    x.arc(a, b, 10 + Math.random() * 30, 0, Math.random() * 3); x.stroke()
  }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2, 2)
  return t
}

// Tela do celular: mini site de hamburgueria desenhado em canvas
function screenTex() {
  const c = document.createElement('canvas'); c.width = 512; c.height = 1040
  const x = c.getContext('2d')
  const r = (X, Y, W, H, R, f) => { x.fillStyle = f; x.beginPath(); x.roundRect(X, Y, W, H, R); x.fill() }
  x.fillStyle = '#f6ecdc'; x.fillRect(0, 0, 512, 1040)
  x.fillStyle = '#d9431a'; x.fillRect(0, 0, 512, 300)
  x.fillStyle = '#fff'; x.font = '800 54px "Inter Tight", sans-serif'; x.fillText('Brasa Burger', 36, 150)
  x.font = '500 28px "Inter Tight", sans-serif'; x.globalAlpha = .85; x.fillText('Aberto agora · até 23h', 36, 200); x.globalAlpha = 1
  r(36, 228, 180, 44, 22, 'rgba(255,255,255,.22)')
  x.fillStyle = '#fff'; x.font = '600 24px "Inter Tight", sans-serif'; x.fillText('★ 4,9 no Google', 52, 258)
  const items = [['Smash duplo', 'R$ 32'], ['Bacon cheddar', 'R$ 36'], ['Batata rústica', 'R$ 18'], ['Milkshake', 'R$ 19']]
  items.forEach(([n, p], i) => {
    const y = 340 + i * 130
    r(28, y, 456, 108, 22, '#fff')
    r(46, y + 16, 76, 76, 18, ['#f2a541', '#e0693a', '#f3c66b', '#e9b8a5'][i])
    x.fillStyle = '#21170f'; x.font = '700 32px "Inter Tight", sans-serif'; x.fillText(n, 142, y + 50)
    x.fillStyle = '#8a7a6a'; x.font = '500 26px "Inter Tight", sans-serif'; x.fillText(p, 142, y + 86)
    r(404, y + 30, 54, 48, 16, '#21170f'); x.fillStyle = '#fff'; x.font = '700 34px sans-serif'; x.fillText('+', 420, y + 66)
  })
  r(28, 900, 456, 96, 26, '#25d366')
  x.fillStyle = '#05240f'; x.font = '800 32px "Inter Tight", sans-serif'; x.fillText('Pedir no WhatsApp', 112, 960)
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4
  return t
}

export default function ClayPhone() {
  const box = useRef(null)
  useEffect(() => {
    const el = box.current
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    let renderer
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }) } catch { el.classList.add('no3d'); return }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75))
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    el.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const cam = new THREE.PerspectiveCamera(32, 1, .1, 100); cam.position.set(0, 0, 13)
    scene.add(new THREE.HemisphereLight(0xffe2c4, 0x2a160c, 1.1))
    const key = new THREE.DirectionalLight(0xfff1e0, 2.2); key.position.set(-4, 5, 6); scene.add(key)
    const rim = new THREE.PointLight(0xff6b1a, 90, 30); rim.position.set(3, 1, -3); scene.add(rim)
    const rim2 = new THREE.PointLight(0xff8a3d, 40, 20); rim2.position.set(-3, -3, -2); scene.add(rim2)

    const bump = clayBump()
    const clay = (color, rough = .92) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0, bumpMap: bump, bumpScale: .9 })

    const world = new THREE.Group(); scene.add(world)
    // Celular de massinha (mesma capinha creme do avatar)
    const phone = new THREE.Group(); world.add(phone)
    const body = new THREE.Mesh(new RoundedBoxGeometry(3.3, 6.6, .5, 8, .5), clay(0xefe0c6)); phone.add(body)
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(2.9, 5.9), new THREE.MeshBasicMaterial({ map: screenTex(), toneMapped: false }))
    screen.position.z = .26; phone.add(screen)
    const notch = new THREE.Mesh(new RoundedBoxGeometry(.9, .22, .05, 4, .1), clay(0x1a1410)); notch.position.set(0, 2.78, .29); phone.add(notch)
    // Câmeras na traseira
    const camBlock = new THREE.Mesh(new RoundedBoxGeometry(1.3, 1.3, .2, 6, .3), clay(0xe6d4b5)); camBlock.position.set(-.8, 2.2, -.3); phone.add(camBlock)
    ;[[-1.1, 2.5], [-.5, 2.5], [-1.1, 1.9]].forEach(([a, b]) => {
      const l = new THREE.Mesh(new THREE.CylinderGeometry(.22, .22, .16, 24), clay(0x1a1410, .5)); l.rotation.x = Math.PI / 2; l.position.set(a, b, -.42); phone.add(l)
    })

    // Balão do WhatsApp
    const bubble = new THREE.Group()
    const bb = new THREE.Mesh(new THREE.SphereGeometry(.75, 32, 24), clay(0x25d366)); bb.scale.set(1, 1, .55); bubble.add(bb)
    const tail = new THREE.Mesh(new THREE.ConeGeometry(.28, .6, 16), clay(0x25d366)); tail.position.set(-.5, -.6, 0); tail.rotation.z = -.7; bubble.add(tail)
    const ph = new THREE.Mesh(new THREE.TorusGeometry(.3, .08, 10, 24, Math.PI * 1.3), clay(0xffffff)); ph.position.z = .4; ph.rotation.z = 2.3; bubble.add(ph)
    bubble.position.set(2.4, 2.2, 1); world.add(bubble)

    // Pino de localização (aparecer no Google Maps)
    const pin = new THREE.Group()
    const ball = new THREE.Mesh(new THREE.SphereGeometry(.55, 32, 24), clay(0xff6b1a)); pin.add(ball)
    const cone = new THREE.Mesh(new THREE.ConeGeometry(.5, 1, 32), clay(0xff6b1a)); cone.position.y = -.62; cone.rotation.x = Math.PI; pin.add(cone)
    const hole = new THREE.Mesh(new THREE.SphereGeometry(.2, 20, 16), clay(0x2a160c)); hole.position.z = .45; hole.scale.z = .4; pin.add(hole)
    pin.position.set(-2.5, -1.4, .8); world.add(pin)

    // Hambúrguer de massinha
    const burger = new THREE.Group()
    const layer = (r, h, y, c, s = 1) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r * s, h, 32), clay(c)); m.position.y = y; burger.add(m) }
    const top = new THREE.Mesh(new THREE.SphereGeometry(.6, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), clay(0xe0943d)); top.position.y = .28; burger.add(top)
    layer(.62, .1, .24, 0xf4c542); layer(.6, .22, .1, 0x5a2e17); layer(.66, .06, -.04, 0x6fbf4a); layer(.6, .2, -.18, 0xd98a3a, .95)
    burger.position.set(2.3, -2.3, .6); burger.rotation.set(.35, 0, -.2); world.add(burger)

    // Estrela (avaliação)
    const sh = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 + Math.PI / 2, rr = i % 2 ? .22 : .5; i ? sh.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : sh.moveTo(Math.cos(a) * rr, Math.sin(a) * rr) }
    const star = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: .2, bevelEnabled: true, bevelSize: .08, bevelThickness: .08, bevelSegments: 4 }), clay(0xf4c542))
    star.position.set(-2.2, 2.6, .3); world.add(star)

    const floaters = [bubble, pin, burger, star]
    let px = 0, py = 0, tx = 0, ty = 0, raf = 0, vis = true
    const onMove = e => { tx = (e.clientX / innerWidth - .5) * .5; ty = (e.clientY / innerHeight - .5) * .3 }
    addEventListener('pointermove', onMove)

    const size = () => {
      const w = el.clientWidth, h = el.clientHeight
      renderer.setSize(w, h, false); cam.aspect = w / h
      cam.position.z = w / h < 1.15 ? 16 : 13
      cam.updateProjectionMatrix()
    }
    const ro = new ResizeObserver(size); ro.observe(el); size()
    const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (vis && !reduce) loop() }); io.observe(el)

    const clock = new THREE.Clock()
    const draw = () => {
      const t = clock.getElapsedTime()
      px += (tx - px) * .05; py += (ty - py) * .05
      phone.rotation.y = -.35 + Math.sin(t * .5) * .22 + px
      phone.rotation.x = .06 + py + Math.sin(t * .7) * .03
      phone.position.y = Math.sin(t * .9) * .12
      floaters.forEach((f, i) => { f.position.y += Math.sin(t * 1.1 + i * 1.7) * .003; f.rotation.y = Math.sin(t * .6 + i) * .5 })
      star.rotation.z = t * .4
      renderer.render(scene, cam)
    }
    const loop = () => { cancelAnimationFrame(raf); if (!vis) return; draw(); raf = requestAnimationFrame(loop) }
    if (reduce) { phone.rotation.y = -.3; draw() } else loop()

    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); removeEventListener('pointermove', onMove); renderer.dispose(); el.innerHTML = '' }
  }, [])
  return <div className="clay3d" ref={box} role="img" aria-label="Celular de massinha mostrando o site de uma hamburgueria com botão de pedir no WhatsApp" />
}
