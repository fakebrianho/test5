import * as THREE from 'three'

export const addTexturedMesh = (scene, geometry, textureURL, position) => {
	const tloader = new THREE.TextureLoader()
	const color = tloader.load('.t1/color.jpg')
}
