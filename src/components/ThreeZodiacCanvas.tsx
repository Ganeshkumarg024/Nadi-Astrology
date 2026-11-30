"use client";

import React, { KeyboardEvent, useEffect, useRef } from "react";
import * as THREE from "three";

type ZodiacSign = {
  id: number;
  nameEn: string;
  nameTa: string;
  sanskrit: string;
  symbol: string;
};

type ThreeZodiacCanvasProps = {
  signs: ZodiacSign[];
  selectedIndex: number;
  onSelect: (index: number) => void;
};

const TWO_PI = Math.PI * 2;
const SECTOR = TWO_PI / 12;

function createGlyphTexture(glyph: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const context = canvas.getContext("2d");
  if (!context) return null;

  context.clearRect(0, 0, canvas.width, canvas.height);
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.font = 'bold 152px "Segoe UI Symbol", "Noto Sans Symbols 2", serif';
  context.shadowColor = "rgba(245, 190, 87, .45)";
  context.shadowBlur = 16;
  context.fillStyle = "#f5cd75";
  context.fillText(glyph, 128, 132);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  return texture;
}

function createSunTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const context = canvas.getContext("2d");
  if (!context) return null;

  const center = 256;
  context.clearRect(0, 0, 512, 512);
  context.translate(center, center);

  context.strokeStyle = "rgba(246, 198, 103, .84)";
  context.lineWidth = 5;
  for (let ray = 0; ray < 24; ray += 1) {
    const angle = (ray / 24) * TWO_PI;
    const inner = ray % 2 === 0 ? 166 : 175;
    const outer = ray % 2 === 0 ? 226 : 206;
    context.beginPath();
    context.moveTo(Math.cos(angle) * inner, Math.sin(angle) * inner);
    context.lineTo(Math.cos(angle) * outer, Math.sin(angle) * outer);
    context.stroke();
  }

  const disk = context.createRadialGradient(-42, -55, 18, 0, 0, 168);
  disk.addColorStop(0, "#fff1b2");
  disk.addColorStop(.48, "#eab65e");
  disk.addColorStop(1, "#a85b22");
  context.fillStyle = disk;
  context.beginPath();
  context.arc(0, 0, 158, 0, TWO_PI);
  context.fill();
  context.strokeStyle = "#ffe3a0";
  context.lineWidth = 6;
  context.stroke();

  context.strokeStyle = "#6f351e";
  context.fillStyle = "#6f351e";
  context.lineWidth = 9;
  context.lineCap = "round";
  for (const eyeX of [-52, 52]) {
    context.beginPath();
    context.arc(eyeX, -25, 8, 0, TWO_PI);
    context.fill();
  }
  context.beginPath();
  context.moveTo(0, -6);
  context.lineTo(-8, 30);
  context.lineTo(8, 34);
  context.stroke();
  context.beginPath();
  context.arc(0, 47, 38, .18, Math.PI - .18);
  context.stroke();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  return texture;
}

function shortestAngle(from: number, to: number) {
  let difference = (to - from) % TWO_PI;
  if (difference > Math.PI) difference -= TWO_PI;
  if (difference < -Math.PI) difference += TWO_PI;
  return difference;
}

export default function ThreeZodiacCanvas({ signs, selectedIndex, onSelect }: ThreeZodiacCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const selectRef = useRef(onSelect);

  useEffect(() => { selectRef.current = onSelect; }, [onSelect]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount || signs.length !== 12) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, .1, 40);
    camera.position.set(0, 0, 10.2);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "low-power",
      });
      mount.dataset.webglUnavailable = "false";
    } catch {
      mount.dataset.webglUnavailable = "true";
      return () => { delete mount.dataset.webglUnavailable; };
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.domElement.style.display = "block";
    mount.appendChild(renderer.domElement);
    renderer.domElement.setAttribute("aria-hidden", "true");

    const plate = new THREE.Group();
    scene.add(plate);

    const burgundy = new THREE.MeshStandardMaterial({
      color: 0x4b071b,
      metalness: .46,
      roughness: .54,
    });
    const innerBurgundy = new THREE.MeshStandardMaterial({
      color: 0x310713,
      metalness: .58,
      roughness: .44,
    });
    const gold = new THREE.MeshBasicMaterial({ color: 0xd39a43, depthTest: false });
    const paleGold = new THREE.MeshBasicMaterial({ color: 0xffd783, depthTest: false });
    const goldLines = new THREE.LineBasicMaterial({ color: 0xd39a43, transparent: true, opacity: .9, depthTest: false });
    const paleGoldLines = new THREE.LineBasicMaterial({ color: 0xffd783, transparent: true, opacity: .95, depthTest: false });

    const body = new THREE.Mesh(new THREE.CylinderGeometry(3.18, 3.3, .24, 128), burgundy);
    body.rotation.x = Math.PI / 2;
    body.position.z = -.2;
    plate.add(body);

    const face = new THREE.Mesh(new THREE.CircleGeometry(3.12, 128), burgundy);
    face.position.z = -.055;
    plate.add(face);

    const ringSpecs = [
      { radius: 3.1, tube: .045, z: .04, material: paleGold },
      { radius: 2.84, tube: .025, z: .05, material: gold },
      { radius: 2.12, tube: .035, z: .05, material: paleGold },
      { radius: 1.7, tube: .024, z: .05, material: gold },
      { radius: 1.12, tube: .04, z: .05, material: paleGold },
    ];
    ringSpecs.forEach(({ radius, tube, z, material }) => {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(radius, tube, 8, 160), material);
      ring.position.z = z;
      ring.renderOrder = 4;
      plate.add(ring);
    });

    const tickPositions: number[] = [];
    for (let tick = 0; tick < 72; tick += 1) {
      const angle = (tick / 72) * TWO_PI - Math.PI / 2;
      const isMajor = tick % 6 === 0;
      const outer = isMajor ? 2.78 : tick % 2 === 0 ? 2.77 : 2.81;
      const inner = isMajor ? 2.52 : tick % 2 === 0 ? 2.66 : 2.72;
      tickPositions.push(
        Math.cos(angle) * inner, Math.sin(angle) * inner, .08,
        Math.cos(angle) * outer, Math.sin(angle) * outer, .08,
      );
    }
    const tickGeometry = new THREE.BufferGeometry();
    tickGeometry.setAttribute("position", new THREE.Float32BufferAttribute(tickPositions, 3));
    const ticks = new THREE.LineSegments(tickGeometry, paleGoldLines);
    ticks.renderOrder = 5;
    plate.add(ticks);

    const sectorPositions: number[] = [];
    for (let sector = 0; sector < 12; sector += 1) {
      const angle = (sector / 12) * TWO_PI - Math.PI / 2;
      sectorPositions.push(
        Math.cos(angle) * 1.08, Math.sin(angle) * 1.08, .07,
        Math.cos(angle) * 2.48, Math.sin(angle) * 2.48, .07,
      );
    }
    const sectorGeometry = new THREE.BufferGeometry();
    sectorGeometry.setAttribute("position", new THREE.Float32BufferAttribute(sectorPositions, 3));
    const sectorLines = new THREE.LineSegments(sectorGeometry, goldLines);
    sectorLines.renderOrder = 5;
    plate.add(sectorLines);

    const symbolTextures: THREE.Texture[] = [];
    signs.forEach((sign, index) => {
      const texture = createGlyphTexture(sign.symbol);
      if (!texture) return;
      symbolTextures.push(texture);
      const symbol = new THREE.Sprite(new THREE.SpriteMaterial({
        map: texture,
        transparent: true,
        depthWrite: false,
        depthTest: false,
      }));
      const angle = (index / 12) * TWO_PI - Math.PI / 2;
      symbol.position.set(Math.cos(angle) * 2.34, Math.sin(angle) * 2.34, .12);
      symbol.scale.set(.5, .5, 1);
      symbol.renderOrder = 6;
      plate.add(symbol);
    });

    const centerDisk = new THREE.Mesh(new THREE.CircleGeometry(1.04, 96), new THREE.MeshBasicMaterial({ color: 0x310713, depthTest: false }));
    centerDisk.position.z = .07;
    centerDisk.renderOrder = 7;
    plate.add(centerDisk);

    const sunTexture = createSunTexture();
    if (sunTexture) {
      const sun = new THREE.Mesh(
        new THREE.PlaneGeometry(1.84, 1.84),
        new THREE.MeshBasicMaterial({ map: sunTexture, transparent: true, depthWrite: false, depthTest: false }),
      );
      sun.position.z = .14;
      sun.renderOrder = 8;
      plate.add(sun);
    }

    const ambient = new THREE.AmbientLight(0xffe9c0, 2.2);
    scene.add(ambient);
    const keyLight = new THREE.DirectionalLight(0xffd783, 3.4);
    keyLight.position.set(-2.5, 3.8, 6);
    scene.add(keyLight);
    const rimLight = new THREE.PointLight(0xb34428, 18, 12);
    rimLight.position.set(3, -2, 3.5);
    scene.add(rimLight);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let visible = true;
    let dragging = false;
    let pointerX = 0;
    let frameId: number | null = null;
    let targetRotation = -Math.max(0, Math.min(11, selectedIndex)) * SECTOR;

    const renderFrame = () => {
      frameId = null;
      if (!visible) return;
      const delta = shortestAngle(plate.rotation.z, targetRotation);
      const settling = !reducedMotion && Math.abs(delta) > .001 && !dragging;
      if (reducedMotion || dragging || !settling) plate.rotation.z = reducedMotion ? targetRotation : plate.rotation.z;
      else plate.rotation.z += delta * .16;
      renderer.render(scene, camera);
      if (settling) frameId = requestAnimationFrame(renderFrame);
    };
    const requestRender = () => {
      if (frameId === null && visible) frameId = requestAnimationFrame(renderFrame);
    };

    const resize = () => {
      const width = Math.max(1, mount.clientWidth);
      const height = Math.max(1, mount.clientHeight);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      requestRender();
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(mount);
    resize();

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) requestRender();
      else if (frameId !== null) {
        cancelAnimationFrame(frameId);
        frameId = null;
      }
    }, { threshold: .05 });
    intersectionObserver.observe(mount);

    const handlePointerDown = (event: PointerEvent) => {
      dragging = true;
      pointerX = event.clientX;
      mount.setPointerCapture(event.pointerId);
    };
    const handlePointerMove = (event: PointerEvent) => {
      if (!dragging) return;
      const rect = mount.getBoundingClientRect();
      const deltaX = event.clientX - pointerX;
      pointerX = event.clientX;
      plate.rotation.z += (deltaX / Math.max(1, rect.width)) * TWO_PI;
      targetRotation = plate.rotation.z;
      requestRender();
    };
    const handlePointerUp = () => {
      if (!dragging) return;
      dragging = false;
      const selected = ((Math.round(-plate.rotation.z / SECTOR) % 12) + 12) % 12;
      targetRotation = -selected * SECTOR;
      selectRef.current(selected);
      requestRender();
    };
    const handleExternalSelect = (event: Event) => {
      const index = (event as CustomEvent<number>).detail;
      targetRotation = -Math.max(0, Math.min(11, index)) * SECTOR;
      requestRender();
    };

    mount.addEventListener("pointerdown", handlePointerDown);
    mount.addEventListener("pointermove", handlePointerMove);
    mount.addEventListener("pointerup", handlePointerUp);
    mount.addEventListener("pointercancel", handlePointerUp);
    mount.addEventListener("zodiac-select", handleExternalSelect);

    const disposeScene = () => {
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Points) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => material.dispose());
        } else if (object instanceof THREE.Sprite) {
          object.material.dispose();
        } else if (object instanceof THREE.Line) {
          object.geometry.dispose();
          object.material.dispose();
        }
      });
      symbolTextures.forEach((texture) => texture.dispose());
      sunTexture?.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    };

    return () => {
      if (frameId !== null) cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      mount.removeEventListener("pointerdown", handlePointerDown);
      mount.removeEventListener("pointermove", handlePointerMove);
      mount.removeEventListener("pointerup", handlePointerUp);
      mount.removeEventListener("pointercancel", handlePointerUp);
      mount.removeEventListener("zodiac-select", handleExternalSelect);
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
      disposeScene();
    };
  }, [signs]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const handleExternalSelect = () => {
      const selected = Math.max(0, Math.min(11, selectedIndex));
      mount.dispatchEvent(new CustomEvent("zodiac-select", { detail: selected }));
    };
    handleExternalSelect();
  }, [selectedIndex]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const nextIndex = (selectedIndex + direction + 12) % 12;
    selectRef.current(nextIndex);
  };

  const currentSign = signs[Math.max(0, Math.min(signs.length - 1, selectedIndex))];

  return (
    <div
      className="relative h-full w-full touch-pan-y cursor-grab active:cursor-grabbing"
      onKeyDown={handleKeyDown}
      role="group"
      aria-label="Interactive zodiac wheel. Drag the wheel or use the left and right arrow keys to select a zodiac sign."
      tabIndex={0}
    >
      <div ref={mountRef} className="absolute inset-0" />
      <div className="zodiac-fallback pointer-events-none absolute inset-0 hidden items-center justify-center rounded-full border-[3px] border-[#D99A32] bg-[radial-gradient(circle,#5c1020_0%,#310713_72%)] text-[#f5cd75]">
        <div className="absolute inset-[8%] rounded-full border border-[#f5cd75]/70" />
        <div className="absolute inset-[28%] rounded-full border border-[#f5cd75]/60" />
        <div className="relative flex h-[32%] w-[32%] items-center justify-center rounded-full border border-[#f5cd75] bg-[#a85b22] font-serif text-5xl text-[#ffe6a6]">☼</div>
        {signs.map((sign, index) => (
          <span key={sign.id} className="absolute font-serif text-2xl text-[#f5cd75]" style={{ transform: `rotate(${index * 30}deg) translateY(-112px)` }}>{sign.symbol}</span>
        ))}
      </div>
      {currentSign && (
        <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-[#D99A32]/70 bg-[#FFF5E6]/95 px-3 py-1 text-center shadow-lg backdrop-blur-sm">
          <span className="block text-[8px] font-bold uppercase tracking-[.14em] text-[#8b5b21]">12 Rasi Mandalam</span>
          <span className="block whitespace-nowrap font-heading text-[11px] font-bold text-[#4B101D]" aria-live="polite">
            {currentSign.nameEn} ({currentSign.sanskrit} / {currentSign.nameTa})
          </span>
        </div>
      )}
    </div>
  );
}
