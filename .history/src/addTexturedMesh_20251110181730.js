import * as THREE from 'three'

export const addTexturedMesh = () => {
	const tloader = new THREE.TextureLoader()
	const color = tloader.load('/t1/color.jpg')
	const normal = tloader.load('/t1/normal.jpg')
	const ao = tloader.load('/t1/ao.jpg')
	const displace = tloader.load('/t1/displace.png')

	const geometry = new THREE.SphereGeometry(1, 128, 128)
	const material = new THREE.MeshStandardMaterial({
		metalness: 0.7,
		transparent: true,
        opacity: 0.7
		map: color,
		normalMap: normal,
		aoMap: ao,
		aoMapIntensity: 1,
		displacementMap: displace,
	})
	const mesh = new THREE.Mesh(geometry, material)
	return mesh
}
