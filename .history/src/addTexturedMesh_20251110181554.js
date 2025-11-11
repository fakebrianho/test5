import * as THREE from 'three'

export const addTexturedMesh = () => {
	const tloader = new THREE.TextureLoader()
	const color = tloader.load('/t1/color.jpg')
	const normal = tloader.load('/t1/normal.jpg')

	const geometry = new THREE.SphereGeometry(1, 32, 32)
	const material = new THREE.MeshStandardMaterial({
		map: color,
		normalMap: normal,
	})
	const mesh = new THREE.Mesh(geometry, material)
	return mesh
}
