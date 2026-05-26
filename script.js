import * as THREE from '/03-basic-scene/three.module.min.js';

// The scene holds all the objects that are to be rendered
const scene = new THREE.Scene();

// Create a box geometry
const BoxGeometry = new THREE.BoxGeometry(1, 1, 1);

// Create a box material
const BoxMaterial = new THREE.MeshBasicMaterial({ color: '#ff0000'});

// Create a box mesh (the mesh is the object that is rendered)
const BoxMesh = new THREE.Mesh(BoxGeometry, BoxMaterial);

// Add the mesh to the scene
scene.add(BoxMesh);

// Scene sizes
const sizes = { width: 800, height: 600};

// Create a camera
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 1000);
camera.position.z = 3
// Add the camera to the scene
scene.add(camera);

// Select the canvas element from the HTML
const canvas = document.querySelector('.webgl');
// Create a renderer
const renderer = new THREE.WebGLRenderer({
    canvas: canvas
})
// console.log(renderer)
renderer.setSize(sizes.width, sizes.height)
renderer.render(scene, camera)
