import * as THREE from 'three'

export const addTexturedMesh = () => {
	const tloader = new THREE.TextureLoader()
	const color = tloader.load('/t1/color.jpg')

	const geometry = new THREE.SphereGeometry(1.5, 32, 32)
	const material = new THREE.MeshStandardMaterial({ map: color })
	const mesh = new THREE.Mesh(geometry, material)
	return mesh
}
