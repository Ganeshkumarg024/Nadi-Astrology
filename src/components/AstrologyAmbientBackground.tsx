"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function AstrologyAmbientBackground() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-10, 10, 6, -6, 0.1, 50);
    camera.position.z = 18;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "low-power",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.setAttribute("aria-hidden", "true");
    renderer.domElement.className = "astrology-ambient-canvas";
    host.appendChild(renderer.domElement);

    const wheels: THREE.Group[] = [];

    for (let wheelIndex = 0; wheelIndex < 2; wheelIndex += 1) {
      const isBookingWheel = wheelIndex === 1;
      const orbitMaterial = new THREE.MeshBasicMaterial({
        color: 0xc78d38,
        transparent: true,
        opacity: isBookingWheel ? 0.8 : 0.42,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const fineOrbitMaterial = new THREE.MeshBasicMaterial({
        color: 0xe6bd76,
        transparent: true,
        opacity: isBookingWheel ? 0.6 : 0.28,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const wheel = new THREE.Group();
      wheel.userData.side = wheelIndex === 0 ? -1 : 1;
      scene.add(wheel);
      wheels.push(wheel);

      const mainRing = new THREE.Mesh(new THREE.TorusGeometry(1, 0.014, 5, 144), orbitMaterial);
      const innerRing = new THREE.Mesh(new THREE.TorusGeometry(0.78, 0.009, 4, 120), fineOrbitMaterial);
      const outerRing = new THREE.Mesh(new THREE.TorusGeometry(1.2, 0.008, 4, 160), fineOrbitMaterial);
      mainRing.rotation.set(isBookingWheel ? 0.38 : 0.17, 0.08, 0);
      innerRing.rotation.set(isBookingWheel ? -0.48 : 0.05, -0.13, 0);
      outerRing.rotation.set(isBookingWheel ? 0.58 : -0.22, 0.08, 0);
      wheel.add(mainRing, innerRing, outerRing);

      const spokePositions: number[] = [];
      for (let spoke = 0; spoke < 24; spoke += 1) {
        const angle = (spoke / 24) * Math.PI * 2;
        const innerRadius = spoke % 2 === 0 ? 0.84 : 0.94;
        spokePositions.push(
          Math.cos(angle) * innerRadius,
          Math.sin(angle) * innerRadius,
          0.015,
          Math.cos(angle) * 1.08,
          Math.sin(angle) * 1.08,
          0.015,
        );
      }
      const spokeGeometry = new THREE.BufferGeometry();
      spokeGeometry.setAttribute("position", new THREE.Float32BufferAttribute(spokePositions, 3));
      wheel.add(new THREE.LineSegments(spokeGeometry, new THREE.LineBasicMaterial({
        color: 0xe5ad50,
        transparent: true,
        opacity: isBookingWheel ? 0.42 : 0.28,
        depthWrite: false,
      })));

      for (let marker = 0; marker < 12; marker += 1) {
        const angle = (marker / 12) * Math.PI * 2 - Math.PI / 2;
        const bead = new THREE.Mesh(
          new THREE.SphereGeometry(isBookingWheel ? 0.035 : 0.025, 12, 10),
          new THREE.MeshBasicMaterial({
            color: marker % 3 === 0 ? 0xffcf73 : 0xc78d38,
            transparent: true,
            opacity: isBookingWheel ? 1 : 0.68,
          }),
        );
        bead.position.set(Math.cos(angle) * 1.02, Math.sin(angle) * 1.02, 0.08);
        wheel.add(bead);
      }

      const sun = new THREE.Mesh(
        new THREE.SphereGeometry(isBookingWheel ? 0.16 : 0.12, 20, 16),
        new THREE.MeshBasicMaterial({ color: 0xffcf73, transparent: true, opacity: isBookingWheel ? 0.82 : 0.55 }),
      );
      wheel.add(sun);
    }

    const starCount = 150;
    const starPositions = new Float32Array(starCount * 3);
    const starSizes = new Float32Array(starCount);
    for (let index = 0; index < starCount; index += 1) {
      starPositions[index * 3] = (Math.random() - 0.5) * 28;
      starPositions[index * 3 + 1] = (Math.random() - 0.5) * 13;
      starPositions[index * 3 + 2] = -2 - Math.random() * 4;
      starSizes[index] = 0.35 + Math.random() * 0.75;
    }
    const starGeometry = new THREE.BufferGeometry();
    starGeometry.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
    starGeometry.setAttribute("size", new THREE.BufferAttribute(starSizes, 1));
    const stars = new THREE.Points(starGeometry, new THREE.PointsMaterial({
      color: 0xffd98a,
      size: 0.025,
      transparent: true,
        opacity: 0.62,
      sizeAttenuation: true,
      depthWrite: false,
    }));
    scene.add(stars);

    const updateWheelPositions = () => {
      const width = Math.max(1, window.innerWidth);
      const height = Math.max(1, window.innerHeight);
      const aspect = width / height;
      wheels.forEach((wheel, index) => {
        const section = document.querySelector<HTMLElement>(index === 0 ? "#why-choose-us" : "#booking-cta");
        if (!section) {
          wheel.visible = false;
          return;
        }

        const bounds = section.getBoundingClientRect();
        wheel.visible = bounds.bottom > 0 && bounds.top < height;
        const halfWidth = 6 * aspect;
        const radius = Math.min(1.3, Math.max(0.45, aspect * 0.78), (bounds.height / height) * 6 * 0.72);
        const centerY = 6 - ((bounds.top + bounds.height / 2) / height) * 12;
        wheel.position.set(wheel.userData.side * (halfWidth - radius * 1.15), centerY, 0);
        wheel.scale.setScalar(index === 1 ? radius * 1.12 : radius);
      });
      renderer.render(scene, camera);
    };

    const resize = () => {
      const width = Math.max(1, window.innerWidth);
      const height = Math.max(1, window.innerHeight);
      const halfWidth = 6 * (width / height);
      camera.left = -halfWidth;
      camera.right = halfWidth;
      camera.top = 6;
      camera.bottom = -6;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      updateWheelPositions();
    };
    resize();

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let animationFrame = 0;
    let lastFrame = 0;
    const render = (time: number) => {
      if (document.hidden) return;
      if (time - lastFrame >= 40) {
        lastFrame = time;
        if (!reducedMotion) {
          wheels[0].rotation.z += 0.0007;
          wheels[1].rotation.z -= 0.00055;
          stars.rotation.z += 0.000025;
        }
        renderer.render(scene, camera);
      }
      if (!reducedMotion) animationFrame = window.requestAnimationFrame(render);
    };
    renderer.render(scene, camera);
    if (!reducedMotion) animationFrame = window.requestAnimationFrame(render);

    const handleVisibility = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(animationFrame);
      } else if (!reducedMotion) {
        animationFrame = window.requestAnimationFrame(render);
      }
    };
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("scroll", updateWheelPositions, { passive: true });
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", updateWheelPositions);
      document.removeEventListener("visibilitychange", handleVisibility);
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Points || object instanceof THREE.LineSegments) {
          object.geometry.dispose();
          const material = object.material;
          (Array.isArray(material) ? material : [material]).forEach((item) => item.dispose());
        }
      });
      if (host.contains(renderer.domElement)) host.removeChild(renderer.domElement);
      renderer.dispose();
      renderer.forceContextLoss();
    };
  }, []);

  return <div ref={hostRef} className="astrology-ambient" aria-hidden="true" />;
}
