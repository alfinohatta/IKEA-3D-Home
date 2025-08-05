
"use client";

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export function IkeaCanvas() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    let reqId: number;
    const currentMount = mountRef.current;

    const scene = new THREE.Scene();
    scene.background = null; 
    
    const camera = new THREE.PerspectiveCamera(50, currentMount.clientWidth / currentMount.clientHeight, 0.1, 1000);
    camera.position.z = 5;
    camera.position.y = 1;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    currentMount.appendChild(renderer.domElement);
    
    const primaryColor = new THREE.Color("hsl(262, 85%, 58%)").getHex();
    const accentColor = new THREE.Color("hsl(330, 85%, 61%)").getHex();

    const woodMaterial = new THREE.MeshStandardMaterial({ color: accentColor, roughness: 0.55, metalness: 0.1 });
    const seatMaterial = new THREE.MeshStandardMaterial({ color: primaryColor, roughness: 0.7, metalness: 0.05 });

    const chair = new THREE.Group();

    // Seat
    const seatGeometry = new THREE.CylinderGeometry(1.1, 1.1, 0.2, 64);
    const seat = new THREE.Mesh(seatGeometry, seatMaterial);
    seat.position.y = 1;
    seat.castShadow = true;
    seat.receiveShadow = true;
    chair.add(seat);

    // Backrest supports
    const supportGeometry = new THREE.CylinderGeometry(0.05, 0.05, 1.2, 8);
    const support1 = new THREE.Mesh(supportGeometry, woodMaterial);
    support1.position.set(-0.5, 1.6, -0.8);
    support1.rotation.x = 0.2;
    chair.add(support1);

    const support2 = new THREE.Mesh(supportGeometry, woodMaterial);
    support2.position.set(0.5, 1.6, -0.8);
    support2.rotation.x = 0.2;
    chair.add(support2);
    
    // Backrest
    const backrestShape = new THREE.Shape();
    backrestShape.moveTo(-1, 0);
    backrestShape.absarc(0, 0, 1.2, Math.PI, Math.PI * 2, false);
    backrestShape.absarc(0, 0, 1, Math.PI * 2, Math.PI, true);

    const extrudeSettings = { depth: 0.1, bevelEnabled: true, bevelSegments: 4, steps: 2, bevelSize: 0.05, bevelThickness: 0.05 };
    const backrestGeometry = new THREE.ExtrudeGeometry(backrestShape, extrudeSettings);
    const backrest = new THREE.Mesh(backrestGeometry, woodMaterial);
    backrest.position.y = 2.4;
    backrest.position.z = -0.9;
    backrest.rotation.x = 0.3;
    backrest.castShadow = true;
    backrest.receiveShadow = true;
    chair.add(backrest);
    
    // Legs
    const legGeometry = new THREE.CylinderGeometry(0.1, 0.07, 2, 8);
    const legPositions = [
        { x: -0.8, z: -0.8, rotY: Math.PI / 4 },
        { x: 0.8, z: -0.8, rotY: -Math.PI / 4 },
        { x: -0.8, z: 0.8, rotY: Math.PI / 4 },
        { x: 0.8, z: 0.8, rotY: -Math.PI / 4 },
    ];

    legPositions.forEach(pos => {
        const leg = new THREE.Mesh(legGeometry, woodMaterial);
        leg.position.set(pos.x, 0, pos.z);
        leg.rotation.y = pos.rotY;
        leg.castShadow = true;
        leg.receiveShadow = true;
        chair.add(leg);
    });
    
    chair.position.y = -1;
    scene.add(chair);
    
    // Ground plane
    const planeGeometry = new THREE.PlaneGeometry(20, 20);
    const planeMaterial = new THREE.ShadowMaterial({ opacity: 0.1 });
    const plane = new THREE.Mesh(planeGeometry, planeMaterial);
    plane.rotation.x = -Math.PI / 2;
    plane.position.y = -1;
    plane.receiveShadow = true;
    scene.add(plane);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.2);
    scene.add(ambientLight);
    
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0x8d8d8d, 1.5);
    hemiLight.position.set(0, 20, 0);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.0);
    keyLight.position.set(-5, 5, 5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 2048;
    keyLight.shadow.mapSize.height = 2048;
    keyLight.shadow.camera.left = -5;
    keyLight.shadow.camera.right = 5;
    keyLight.shadow.camera.top = 5;
    keyLight.shadow.camera.bottom = -5;
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 50;
    keyLight.shadow.bias = -0.0001;
    scene.add(keyLight);
    
    const fillLight = new THREE.DirectionalLight(0xffffff, 0.8);
    fillLight.position.set(5, 2, 5);
    scene.add(fillLight);

    const backLight = new THREE.PointLight(0xffffff, 0.7);
    backLight.position.set(0, 5, -10);
    scene.add(backLight);


    const mouse = new THREE.Vector2();

    const onMouseMove = (event: MouseEvent) => {
      if(currentMount) {
        const rect = currentMount.getBoundingClientRect();
        mouse.x = ((event.clientX - rect.left) / currentMount.clientWidth) * 2 - 1;
        mouse.y = -((event.clientY - rect.top) / currentMount.clientHeight) * 2 + 1;
      }
    };
    window.addEventListener('mousemove', onMouseMove);

    const clock = new THREE.Clock();

    const animate = () => {
      reqId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();
      
      const targetRotationY = mouse.x * 0.4;
      const targetRotationX = mouse.y * 0.2;
      
      chair.rotation.y += (targetRotationY - chair.rotation.y) * 0.05;
      chair.rotation.x += (targetRotationX - chair.rotation.x) * 0.05;
      
      chair.rotation.y += 0.0005;

      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
        if(currentMount) {
            camera.aspect = currentMount.clientWidth / currentMount.clientHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
        }
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', onMouseMove);
      if (currentMount) {
        currentMount.removeChild(renderer.domElement);
      }
      cancelAnimationFrame(reqId);
    };
  }, []);

  return <div ref={mountRef} className="w-full h-full cursor-grab" />;
}
