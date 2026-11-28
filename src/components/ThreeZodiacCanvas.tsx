"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export default function ThreeZodiacCanvas() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [activeSign, setActiveSign] = useState<string>("Aries (Mesha / மேஷம்)");

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    // Scene, Camera, Renderer
    const width = mount.clientWidth || 400;
    const height = mount.clientHeight || 400;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 7;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    // Group for all celestial objects
    const zodiacGroup = new THREE.Group();
    scene.add(zodiacGroup);

    // 1. Central Golden Sun / Cosmic Core
    const coreGeometry = new THREE.SphereGeometry(0.85, 32, 32);
    const coreMaterial = new THREE.MeshStandardMaterial({
      color: 0xE5A93C,
      roughness: 0.3,
      metalness: 0.8,
      emissive: 0x9A6308,
      emissiveIntensity: 0.4,
    });
    const coreMesh = new THREE.Mesh(coreGeometry, coreMaterial);
    zodiacGroup.add(coreMesh);

    // 2. Main Outer Golden Zodiac Ring (Torus)
    const ringGeometry = new THREE.TorusGeometry(2.3, 0.04, 16, 100);
    const ringMaterial = new THREE.MeshStandardMaterial({
      color: 0xF5C84C,
      metalness: 0.9,
      roughness: 0.2,
      emissive: 0xB3740A,
      emissiveIntensity: 0.3,
    });
    const mainRing = new THREE.Mesh(ringGeometry, ringMaterial);
    zodiacGroup.add(mainRing);

    // 3. Second Inclined Planetary Orbit Ring
    const orbitRing1 = new THREE.Mesh(
      new THREE.TorusGeometry(2.7, 0.02, 16, 100),
      new THREE.MeshBasicMaterial({ color: 0xE5A93C, transparent: true, opacity: 0.6 })
    );
    orbitRing1.rotation.x = Math.PI / 3;
    zodiacGroup.add(orbitRing1);

    // 4. Third Perpendicular Equatorial Orbit Ring
    const orbitRing2 = new THREE.Mesh(
      new THREE.TorusGeometry(3.0, 0.015, 16, 100),
      new THREE.MeshBasicMaterial({ color: 0xFDE68A, transparent: true, opacity: 0.4 })
    );
    orbitRing2.rotation.y = Math.PI / 4;
    zodiacGroup.add(orbitRing2);

    // 5. 12 Zodiac Sign Nodes around the Ring
    const zodiacSigns = [
      { name: "Mesha (Aries / மேஷம்)", color: 0xEA580C },
      { name: "Vrishabha (Taurus / ரிஷபம்)", color: 0xE5A93C },
      { name: "Mithuna (Gemini / மிதுனம்)", color: 0xF5C84C },
      { name: "Kataka (Cancer / கடகம்)", color: 0xFFFFFF },
      { name: "Simha (Leo / சிம்மம்)", color: 0xEA580C },
      { name: "Kanya (Virgo / கன்னி)", color: 0xE5A93C },
      { name: "Tula (Libra / துலாம்)", color: 0xF5C84C },
      { name: "Vrischika (Scorpio / விருச்சிகம்)", color: 0xDC2626 },
      { name: "Dhanusu (Sagittarius / தனுசு)", color: 0xB3740A },
      { name: "Makara (Capricorn / மகரம்)", color: 0x78350F },
      { name: "Kumbha (Aquarius / கும்பம்)", color: 0x3B82F6 },
      { name: "Meena (Pisces / மீனம்)", color: 0x10B981 },
    ];

    const nodeSpheres: THREE.Mesh[] = [];
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2;
      const nodeGeo = new THREE.SphereGeometry(0.12, 16, 16);
      const nodeMat = new THREE.MeshStandardMaterial({
        color: zodiacSigns[i].color,
        roughness: 0.2,
        metalness: 0.7,
        emissive: zodiacSigns[i].color,
        emissiveIntensity: 0.5,
      });
      const nodeMesh = new THREE.Mesh(nodeGeo, nodeMat);
      nodeMesh.position.x = Math.cos(angle) * 2.3;
      nodeMesh.position.y = Math.sin(angle) * 2.3;
      zodiacGroup.add(nodeMesh);
      nodeSpheres.push(nodeMesh);
    }

    // 6. Floating Ambient Cosmic Gold Stars
    const starsCount = 180;
    const starGeo = new THREE.BufferGeometry();
    const starPos = new Float32Array(starsCount * 3);
    for (let i = 0; i < starsCount * 3; i += 3) {
      starPos[i] = (Math.random() - 0.5) * 12;
      starPos[i + 1] = (Math.random() - 0.5) * 12;
      starPos[i + 2] = (Math.random() - 0.5) * 8;
    }
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0xF5C84C,
      size: 0.045,
      transparent: true,
      opacity: 0.8,
    });
    const starPoints = new THREE.Points(starGeo, starMat);
    scene.add(starPoints);

    // 7. Volumetric Ambient & Directional Lights
    const ambientLight = new THREE.AmbientLight(0xFFFBEB, 1.2);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xF5C84C, 2.5, 20);
    pointLight.position.set(3, 4, 5);
    scene.add(pointLight);

    const rimLight = new THREE.PointLight(0xEA580C, 1.8, 15);
    rimLight.position.set(-3, -3, -2);
    scene.add(rimLight);

    // Interactive Mouse Tracking
    let mouseX = 0;
    let mouseY = 0;
    let targetRotationX = 0.2;
    let targetRotationY = 0.3;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = mount.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      mouseX = x;
      mouseY = y;
    };

    mount.addEventListener("mousemove", handleMouseMove);

    // Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Continuous Slow Planetary Rotation
      zodiacGroup.rotation.z += 0.003;
      orbitRing1.rotation.y += 0.004;
      orbitRing2.rotation.x += 0.0035;

      // Mouse interactive tilting with inertia
      targetRotationY = mouseX * 0.5;
      targetRotationX = -mouseY * 0.5 + 0.2;
      zodiacGroup.rotation.y += (targetRotationY - zodiacGroup.rotation.y) * 0.05;
      zodiacGroup.rotation.x += (targetRotationX - zodiacGroup.rotation.x) * 0.05;

      // Gentle floating core pulsation
      const pulse = 1 + Math.sin(elapsedTime * 2) * 0.04;
      coreMesh.scale.set(pulse, pulse, pulse);

      // Starfield subtle shimmer
      starPoints.rotation.y = elapsedTime * 0.02;

      // Determine active sign based on rotation
      const currentAngleIndex = Math.floor(((zodiacGroup.rotation.z % (Math.PI * 2)) + Math.PI * 2) / ((Math.PI * 2) / 12)) % 12;
      setActiveSign(zodiacSigns[currentAngleIndex]?.name || zodiacSigns[0].name);

      renderer.render(scene, camera);
    };

    animate();

    // Window Resize Handler
    const handleResize = () => {
      if (!mount) return;
      const newWidth = mount.clientWidth;
      const newHeight = mount.clientHeight;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      mount.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div className="relative w-full h-[380px] sm:h-[440px] flex items-center justify-center">
      {/* Three.js Canvas Container */}
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Floating 3D HUD Tag displaying Active Rasi / Zodiac Node */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-warmIvory-50/90 border border-templeGold shadow-warm-gold backdrop-blur-md text-center pointer-events-none">
        <span className="text-[10px] font-extrabold uppercase tracking-widest text-sacredSaffron-dark block">
          3D Celestial Astrological Sphere (12 Rasis)
        </span>
        <span className="font-serif text-xs sm:text-sm font-bold text-templeMaroon">
          {activeSign}
        </span>
      </div>
    </div>
  );
}
