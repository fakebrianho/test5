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
		// color: 0xffffff, // Keep it white/neutral for clear glass
		metalness: 0.8, // Glass isn't metallic
		roughness: 0, // Lower for clear, higher for frosted glass
		// transmission: 1.0, // Enables real transparency
		thickness: 1.5, // Adjust based on model scale
		ior: 1.5, // Index of refraction for glass
		// transparent: true, // Must be true for transparency to work
		// opacity: 1.0, // Keep this at 1.0 when using transmission
		// envMapIntensity: 1.0,
		// metalness: 0.7,
		roughnessMap: roughness,
		transmissionMap: transmission,
		transparent: true,
		opacity: 1,
		map: color,
		normalMap: normal,
		aoMap: ao,
		aoMapIntensity: 1,
		displacementMap: displace,
		displacementScale: 0.2,
	})
	const mesh = new THREE.Mesh(geometry, material)
	return mesh
}
