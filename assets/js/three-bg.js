// Three.js Abstract Background
const initThreeJsBg = (containerId) => {
    const container = document.getElementById(containerId);
    if (!container) return;

    // Load Three.js if not already loaded
    if (typeof THREE === 'undefined') {
        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r134/three.min.js';
        script.onload = () => createScene(container);
        document.head.appendChild(script);
    } else {
        createScene(container);
    }

    function createScene(container) {
        const scene = new THREE.Scene();
        
        // Match theme: let's do a stylish dark/light mesh
        // The background color can be transparent so it blends with CSS
        
        const camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
        camera.position.z = 5;

        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        renderer.setSize(container.clientWidth, container.clientHeight);
        renderer.setPixelRatio(window.devicePixelRatio);
        container.appendChild(renderer.domElement);

        // Create abstract geometry (Icosahedron for that tech agency look)
        const geometry = new THREE.IcosahedronGeometry(2.5, 1);
        const material = new THREE.MeshStandardMaterial({
            color: 0x000000,
            wireframe: true,
            transparent: true,
            opacity: 0.15
        });

        // Let's add some floating particles
        const particlesGeometry = new THREE.BufferGeometry();
        const particlesCount = 700;
        const posArray = new Float32Array(particlesCount * 3);

        for(let i = 0; i < particlesCount * 3; i++) {
            // Spread particles
            posArray[i] = (Math.random() - 0.5) * 15;
        }

        particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
        const particlesMaterial = new THREE.PointsMaterial({
            size: 0.02,
            color: 0x000000,
            transparent: true,
            opacity: 0.4
        });

        const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
        scene.add(particlesMesh);

        const sphere = new THREE.Mesh(geometry, material);
        scene.add(sphere);

        // Lighting
        const ambientLight = new THREE.AmbientLight(0xffffff, 1);
        scene.add(ambientLight);

        // Animation Loop
        let mouseX = 0;
        let mouseY = 0;

        document.addEventListener('mousemove', (event) => {
            mouseX = event.clientX / window.innerWidth - 0.5;
            mouseY = event.clientY / window.innerHeight - 0.5;
        });

        const clock = new THREE.Clock();

        const animate = function () {
            requestAnimationFrame(animate);

            const elapsedTime = clock.getElapsedTime();

            sphere.rotation.x += 0.002;
            sphere.rotation.y += 0.003;

            particlesMesh.rotation.y = -mouseX * 0.5 + elapsedTime * 0.05;
            particlesMesh.rotation.x = -mouseY * 0.5;

            renderer.render(scene, camera);
        };

        animate();

        // Handle Resize
        window.addEventListener('resize', () => {
            camera.aspect = container.clientWidth / container.clientHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(container.clientWidth, container.clientHeight);
        });
    }
};

window.initThreeJsBg = initThreeJsBg;
