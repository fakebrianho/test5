import * as THREE from 'three'

export const addTexturedMesh = () => {
	const tloader = new THREE.TextureLoader()
	const color = tloader.load('/t1/color.jpg')
	const normal = tloader.load('/t1/normal.jpg')
	const ao = tloader.load('/t1/ao.jpg')
	const displace = tloader.load('/t1/displace.png')

	const geometry = new THREE.SphereGeometry(1, 128, 128)
	const material = new THREE.MeshStandardMaterial({
        color: 0xffffff,         // Keep it white/neutral for clear glass
  metalness: 0,            // Glass isn't metallic
  roughness: 0,            // Lower for clear, higher for frosted glass
  transmission: 1.0,       // Enables real transparency
  thickness: 0.5,          // Adjust based on model scale
  ior: 1.5,                // Index of refraction for glass
  transparent: true,       // Must be true for transparency to work
  opacity: 1.0,            // Keep this at 1.0 when using transmission
  envMapIntensity: 1.0     
		metalness: 0.7,
		transparent: true,
		opacity: 0.9,
		map: color,
		normalMap: normal,
		aoMap: ao,
		aoMapIntensity: 1,
		displacementMap: displace,
	})
	const mesh = new THREE.Mesh(geometry, material)
	return mesh
}
