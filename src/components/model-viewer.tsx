
"use client";

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface ModelViewerProps {
  modelType: 'sofa' | 'lamp' | 'table';
}

export function ModelViewer({ modelType }: ModelViewerProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    let reqId: number;
    const currentMount = mountRef.current;

    const scene = new THREE.Scene();
    scene.background = null;

    const camera = new THREE.PerspectiveCamera(50, currentMount.clientWidth / currentMount.clientHeight, 0.1, 1000);
    camera.position.set(0, 1.5, 4);
    
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    currentMount.appendChild(renderer.domElement);

    const primaryColor = new THREE.Color("hsl(262, 85%, 58%)");
    const accentColor = new THREE.Color("hsl(330, 85%, 61%)");

    const model = new THREE.Group();
    
    if (modelType === 'sofa') {
      const sofaMaterial = new THREE.MeshStandardMaterial({ color: primaryColor, roughness: 0.75, metalness: 0.05 });
      const cushionMaterial = new THREE.MeshStandardMaterial({ color: primaryColor, roughness: 0.8, metalness: 0.05 });
      
      // Base frame
      const base = new THREE.Mesh(new THREE.BoxGeometry(4, 0.5, 1.8), sofaMaterial);
      base.position.y = 0.25;
      base.castShadow = true;
      base.receiveShadow = true;
      model.add(base);

      // Back frame
      const back = new THREE.Mesh(new THREE.BoxGeometry(4, 1.5, 0.4), sofaMaterial);
      back.position.y = 1.25;
      back.position.z = -0.7;
      back.rotation.x = -0.1;
      back.castShadow = true;
      back.receiveShadow = true;
      model.add(back);

      // Armrests
      const armrestGeometry = new THREE.BoxGeometry(0.4, 0.8, 1.8);
      const leftArm = new THREE.Mesh(armrestGeometry, sofaMaterial);
      leftArm.position.set(-2.2, 0.9, 0);
      leftArm.castShadow = true;
      leftArm.receiveShadow = true;
      model.add(leftArm);
      const rightArm = new THREE.Mesh(armrestGeometry, sofaMaterial);
      rightArm.position.set(2.2, 0.9, 0);
      rightArm.castShadow = true;
      rightArm.receiveShadow = true;
      model.add(rightArm);
      
      // Seat Cushions
      const cushionGeometry = new THREE.BoxGeometry(1.9, 0.5, 1.6);
      const leftCushion = new THREE.Mesh(cushionGeometry, cushionMaterial);
      leftCushion.position.set(-1, 0.75, 0);
      leftCushion.castShadow = true;
      leftCushion.receiveShadow = true;
      model.add(leftCushion);
      const rightCushion = new THREE.Mesh(cushionGeometry, cushionMaterial);
      rightCushion.position.set(1, 0.75, 0);
      rightCushion.castShadow = true;
      rightCushion.receiveShadow = true;
      model.add(rightCushion);

      camera.position.set(0, 2.5, 6);
    } else if (modelType === 'lamp') {
        const metalMaterial = new THREE.MeshStandardMaterial({ color: 0xd4d4d8, roughness: 0.1, metalness: 0.9 });
        const shadeMaterial = new THREE.MeshStandardMaterial({ color: accentColor, roughness: 0.6, metalness: 0.2, side: THREE.DoubleSide });
        
        const base = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.7, 0.1, 32), metalMaterial);
        base.position.y = 0.05;
        base.castShadow = true;
        base.receiveShadow = true;
        model.add(base);
        
        const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.04, 2, 32), metalMaterial);
        stem.position.y = 1.05;
        stem.castShadow = true;
        stem.receiveShadow = true;
        model.add(stem);
        
        const shadeGeometry = new THREE.CylinderGeometry(0.3, 0.6, 0.8, 32, 1, true);
        const shade = new THREE.Mesh(shadeGeometry, shadeMaterial);
        shade.position.y = 2.25;
        shade.castShadow = true;
        shade.receiveShadow = true;
        model.add(shade);
        camera.position.y = 1.5;
    } else if (modelType === 'table') {
        const woodMaterial = new THREE.MeshStandardMaterial({ color: 0x8a5a2a, roughness: 0.6, metalness: 0.1 });
        
        const top = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, 0.15, 64), woodMaterial);
        top.position.y = 1;
        top.castShadow = true;
        top.receiveShadow = true;
        model.add(top);

        const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.2, 0.8, 32), woodMaterial);
        pedestal.position.y = 0.6;
        pedestal.castShadow = true;
        pedestal.receiveShadow = true;
        model.add(pedestal);

        const tableBase = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.6, 0.2, 4));
        tableBase.position.y = 0.1;
        tableBase.rotation.y = Math.PI / 4;
        tableBase.castShadow = true;
        tableBase.receiveShadow = true;
        model.add(tableBase);
        
        camera.position.y = 2;
    }

    scene.add(model);

    // Ground plane
    const planeGeometry = new THREE.PlaneGeometry(10, 10);
    const planeMaterial = new THREE.ShadowMaterial({ opacity: 0.2 });
    const plane = new THREE.Mesh(planeGeometry, planeMaterial);
    plane.rotation.x = -Math.PI / 2;
    plane.position.y = 0;
    plane.receiveShadow = true;
    scene.add(plane);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
    scene.add(ambientLight);

    const hemiLight = new THREE.HemisphereLight(0xffffff, 0x8d8d8d, 1.8);
    hemiLight.position.set(0, 20, 0);
    scene.add(hemiLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 2.5);
    directionalLight.position.set(5, 10, 7.5);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.set(2048, 2048);
    directionalLight.shadow.camera.left = -5;
    directionalLight.shadow.camera.right = 5;
    directionalLight.shadow.camera.top = 5;
    directionalLight.shadow.camera.bottom = -5;
    directionalLight.shadow.bias = -0.0001;
    scene.add(directionalLight);

    const mouse = new THREE.Vector2();

    const onMouseMove = (event: MouseEvent) => {
        if (currentMount) {
            const rect = currentMount.getBoundingClientRect();
            mouse.x = ((event.clientX - rect.left) / currentMount.clientWidth) * 2 - 1;
            mouse.y = -((event.clientY - rect.top) / currentMount.clientHeight) * 2 + 1;
        }
    };
    currentMount.addEventListener('mousemove', onMouseMove);
    
    const animate = () => {
        reqId = requestAnimationFrame(animate);
        model.rotation.y += (mouse.x * Math.PI * 0.1 - model.rotation.y) * 0.05;
        model.rotation.x += (mouse.y * Math.PI * 0.05 - model.rotation.x) * 0.05;
        renderer.render(scene, camera);
    };
    animate();
    
    const handleResize = () => {
        if (currentMount) {
            camera.aspect = currentMount.clientWidth / currentMount.clientHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
        }
    };
    window.addEventListener('resize', handleResize);

    return () => {
        window.removeEventListener('resize', handleResize);
        if (currentMount) {
            currentMount.removeEventListener('mousemove', onMouseMove);
            currentMount.removeChild(renderer.domElement);
        }
        cancelAnimationFrame(reqId);
    };
  }, [modelType]);

  return <div ref={mountRef} className="w-full h-full aspect-video rounded-xl" />;
}
