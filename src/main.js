import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

// Cena
const scene = new THREE.Scene()
scene.background = new THREE.Color(0x222222)

// Câmera
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
)
camera.position.set(3, 3, 5)

// Renderizador
const renderer = new THREE.WebGLRenderer({ antialias: true })
renderer.setSize(window.innerWidth, window.innerHeight)

// 🔥 Ativar sombras
renderer.shadowMap.enabled = true
renderer.shadowMap.type = THREE.PCFSoftShadowMap

document.body.appendChild(renderer.domElement)

// Cubo
const geometry = new THREE.BoxGeometry()
const material = new THREE.MeshStandardMaterial({
  color: 0x00ff00,
  roughness: 0.4,
  metalness: 0.2
})
const cube = new THREE.Mesh(geometry, material)

cube.castShadow = true // projeta sombra
cube.position.y = 0.5

scene.add(cube)

// Chão
const planeGeometry = new THREE.PlaneGeometry(10, 10)
const planeMaterial = new THREE.MeshStandardMaterial({ color: 0xaaaaaa })
const plane = new THREE.Mesh(planeGeometry, planeMaterial)

plane.rotation.x = -Math.PI / 2
plane.position.y = 0
plane.receiveShadow = true // recebe sombra

scene.add(plane)

// Luz direcional (principal para sombras)
const light = new THREE.DirectionalLight(0xffffff, 1)
light.position.set(3, 5, 2)

light.castShadow = true

light.shadow.mapSize.width = 1024
light.shadow.mapSize.height = 1024
light.shadow.camera.near = 0.5
light.shadow.camera.far = 50

scene.add(light)

// Luz ambiente (suave)
scene.add(new THREE.AmbientLight(0xffffff, 0.2))

// Controles
const controls = new OrbitControls(camera, renderer.domElement)
controls.enableDamping = true

// Responsividade
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight
  camera.updateProjectionMatrix()
  renderer.setSize(window.innerWidth, window.innerHeight)
})

// Loop
function animate() {
  requestAnimationFrame(animate)


  controls.update()

  renderer.render(scene, camera)
}

animate()