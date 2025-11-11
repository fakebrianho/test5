import * as THREE from 'three'

export const addTexturedMesh = () => {
	const tloader = new THREE.TextureLoader()
	const color = tloader.load('/t2/color.png')
	const normal = tloader.load('/t2/normal.png')
	const ao = tloader.load('/t2/ao.png')
	const displace = tloader.load('/t2/displace.png')
	const transmission = tloader.load('/t2/transmissive.png')
	const roughness = tloader.load('/t2/roughness.png')

	const geometry = new THREE.SphereGeometry(1, 256, 256)
	const material = new THREE.MeshPhysicalMaterial({
		// metalness: 0, // Glass isn't metallic
		// roughnessMap: roughness,
		// transmissionMap: transmission,
		// transparent: true,
		// opacity: 1,
		// map: color,
		// normalMap: normal,
		// normalScale: new THREE.Vector2(50, 50),
		// aoMap: ao,
		// aoMapIntensity: 5,
		// displacementMap: displace,
		// displacementScale: 0.2,
		map: color,
		normalMap: normal,
		displacementMap: displace,
		displacementScale: 0.3,
		aoMap: ambientOcclusion,
		metalness: 0.1,
		roughness: 0,
		transmission: 0.5,
		ior: 2.33,
	})
	const mesh = new THREE.Mesh(geometry, material)
	return mesh
}
