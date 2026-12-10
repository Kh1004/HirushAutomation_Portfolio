'use client';

import React, { useEffect, useRef, useState } from 'react';

/*
 * Hero 3D scene (three.js, loaded on demand): a digital control room. A curved wall of floating SCADA screens
 * (trends, gauges, P&ID diagrams, tank levels, alarm matrix...) with a PLC on a console and a control panel in front,
 * while the camera drifts slowly. Falls back to the SVG illustration without WebGL.
 */

type Ctx = CanvasRenderingContext2D;
const W = 320;
const H = 200;
const RED = '#ff3a2a';
const DIM = 'rgba(255,255,255,0.14)';

const header = (c: Ctx, title: string) => {
  c.fillStyle = '#16181b';
  c.fillRect(0, 0, W, 24);
  c.fillStyle = RED;
  c.fillRect(8, 8, 8, 8);
  c.fillStyle = '#fff';
  c.font = '700 12px Arial, sans-serif';
  c.textBaseline = 'middle';
  c.fillText(title, 24, 13);
  c.fillStyle = 'rgba(255,255,255,0.5)';
  c.fillRect(W - 44, 11, 36, 3);
};

const clear = (c: Ctx) => {
  c.fillStyle = '#0b0c0e';
  c.fillRect(0, 0, W, H);
};

const gridLines = (c: Ctx, x0: number, y0: number, x1: number, y1: number, n = 5) => {
  c.strokeStyle = DIM;
  c.lineWidth = 1;
  for (let i = 0; i <= n; i++) {
    const y = y0 + ((y1 - y0) * i) / n;
    c.beginPath();
    c.moveTo(x0, y);
    c.lineTo(x1, y);
    c.stroke();
  }
};

const drawers: ((c: Ctx, t: number, s: number) => void)[] = [
  // 0: trend chart
  (c, t, s) => {
    clear(c);
    header(c, 'TREND 0' + ((s % 9) + 1));
    gridLines(c, 10, 36, W - 10, H - 14);
    for (const [col, amp, ph, w] of [[RED, 36, 0, 3.4], ['#ffffff', 22, 1.7, 2.4]] as [string, number, number, number][]) {
      c.strokeStyle = col;
      c.lineWidth = w;
      c.beginPath();
      for (let x = 10; x <= W - 10; x += 5) {
        const y = 118 + Math.sin((x + t * 70 + s * 40) * 0.035 + ph) * amp + Math.sin((x - t * 50) * 0.09) * 8;
        if (x === 10) c.moveTo(x, y);
        else c.lineTo(x, y);
      }
      c.stroke();
    }
  },
  // 1: gauges
  (c, t, s) => {
    clear(c);
    header(c, 'GAUGES');
    [80, 240].forEach((cx, k) => {
      const cy = 128;
      const r = 56;
      c.lineWidth = 9;
      c.strokeStyle = 'rgba(255,255,255,0.15)';
      c.beginPath();
      c.arc(cx, cy, r, Math.PI * 0.8, Math.PI * 2.2);
      c.stroke();
      const v = 0.5 + Math.sin(t * 0.9 + k * 2 + s) * 0.35;
      c.strokeStyle = k ? '#fff' : RED;
      c.beginPath();
      c.arc(cx, cy, r, Math.PI * 0.8, Math.PI * (0.8 + 1.4 * v));
      c.stroke();
      c.lineWidth = 3;
      c.strokeStyle = '#fff';
      const a = Math.PI * (0.8 + 1.4 * v);
      c.beginPath();
      c.moveTo(cx, cy);
      c.lineTo(cx + Math.cos(a) * (r - 14), cy + Math.sin(a) * (r - 14));
      c.stroke();
      c.fillStyle = '#fff';
      c.font = '700 20px Arial, sans-serif';
      c.textAlign = 'center';
      c.fillText(Math.round(v * 100) + '%', cx, cy + 36);
      c.textAlign = 'left';
    });
  },
  // 2: P&ID
  (c, t) => {
    clear(c);
    header(c, 'P&ID  UNIT 2');
    c.lineWidth = 3;
    c.strokeStyle = 'rgba(255,255,255,0.35)';
    const pipe = (pts: [number, number][]) => {
      c.beginPath();
      pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
      c.stroke();
    };
    const pipes: [number, number][][] = [
      [[56, 120], [56, 160], [150, 160]],
      [[150, 160], [260, 160], [260, 110]],
      [[96, 70], [150, 70], [150, 160]],
      [[200, 70], [260, 70]],
    ];
    pipes.forEach(pipe);
    c.strokeStyle = RED;
    c.setLineDash([8, 10]);
    c.lineDashOffset = -t * 30;
    pipes.forEach(pipe);
    c.setLineDash([]);
    [[30, 40, 52], [232, 40, 56]].forEach(([x, y, w], i) => {
      c.strokeStyle = '#fff';
      c.lineWidth = 2;
      c.strokeRect(x, y, w, 80);
      const lvl = 0.55 + Math.sin(t * 0.8 + i) * 0.3;
      c.fillStyle = i ? '#ffffff' : RED;
      c.globalAlpha = 0.85;
      c.fillRect(x + 2, y + 78 - lvl * 76, w - 4, lvl * 76);
      c.globalAlpha = 1;
    });
    // pump
    c.save();
    c.translate(150, 160);
    c.strokeStyle = '#fff';
    c.lineWidth = 2;
    c.fillStyle = '#0b0c0e';
    c.beginPath();
    c.arc(0, 0, 18, 0, Math.PI * 2);
    c.fill();
    c.stroke();
    c.rotate(t * 3);
    for (let i = 0; i < 3; i++) {
      c.rotate((Math.PI * 2) / 3);
      c.beginPath();
      c.moveTo(0, 0);
      c.lineTo(14, 0);
      c.stroke();
    }
    c.restore();
    // valves
    [[150, 110], [196, 70]].forEach(([x, y], i) => {
      c.fillStyle = i ? RED : '#fff';
      c.beginPath();
      c.moveTo(x - 9, y - 7);
      c.lineTo(x + 9, y + 7);
      c.lineTo(x + 9, y - 7);
      c.lineTo(x - 9, y + 7);
      c.closePath();
      c.fill();
    });
  },
  // 3: bar chart
  (c, t, s) => {
    clear(c);
    header(c, 'THROUGHPUT');
    gridLines(c, 10, 36, W - 10, H - 20, 4);
    for (let i = 0; i < 9; i++) {
      const h = 30 + (Math.sin(t * 1.1 + i * 0.8 + s) * 0.5 + 0.5) * 100;
      c.fillStyle = i % 3 === 0 ? RED : 'rgba(255,255,255,0.85)';
      c.fillRect(20 + i * 32, H - 20 - h, 20, h);
    }
  },
  // 4: KPI
  (c, t, s) => {
    clear(c);
    header(c, 'POWER  kW');
    c.fillStyle = '#fff';
    c.font = '700 54px Arial, sans-serif';
    c.textBaseline = 'alphabetic';
    c.fillText((420 + Math.sin(t * 0.7 + s) * 38).toFixed(1), 18, 96);
    c.fillStyle = RED;
    c.font = '700 16px Arial, sans-serif';
    c.fillText('▲ ' + (1.2 + Math.sin(t) * 0.4).toFixed(1) + '%', 20, 122);
    c.strokeStyle = RED;
    c.lineWidth = 2.5;
    c.beginPath();
    for (let x = 14; x <= W - 14; x += 4) {
      const y = 170 + Math.sin((x + t * 60) * 0.06) * 14 + Math.sin(x * 0.2) * 4;
      if (x === 14) c.moveTo(x, y);
      else c.lineTo(x, y);
    }
    c.stroke();
    c.textBaseline = 'middle';
  },
  // 5: tank levels
  (c, t, s) => {
    clear(c);
    header(c, 'TANK LEVELS');
    for (let i = 0; i < 4; i++) {
      const x = 22 + i * 74;
      c.strokeStyle = '#fff';
      c.lineWidth = 2;
      c.strokeRect(x, 40, 50, 120);
      const lvl = 0.5 + Math.sin(t * 0.6 + i * 1.3 + s) * 0.38;
      c.fillStyle = i % 2 ? '#ffffff' : RED;
      c.globalAlpha = 0.85;
      c.fillRect(x + 2, 158 - lvl * 116, 46, lvl * 116);
      c.globalAlpha = 1;
      c.fillStyle = '#fff';
      c.font = '700 12px Arial, sans-serif';
      c.textAlign = 'center';
      c.fillText(Math.round(lvl * 100) + '%', x + 25, 178);
      c.textAlign = 'left';
    }
  },
  // 6: donut
  (c, t, s) => {
    clear(c);
    header(c, 'EFFICIENCY');
    const cx = 110;
    const cy = 118;
    const parts = [0.45, 0.3, 0.25];
    let a = -Math.PI / 2 + t * 0.4;
    parts.forEach((p, i) => {
      c.strokeStyle = [RED, '#ffffff', 'rgba(255,255,255,0.35)'][i];
      c.lineWidth = 22;
      c.beginPath();
      c.arc(cx, cy, 52, a, a + Math.PI * 2 * p - 0.05);
      c.stroke();
      a += Math.PI * 2 * p;
    });
    c.fillStyle = '#fff';
    c.font = '700 26px Arial, sans-serif';
    c.textAlign = 'center';
    c.fillText(Math.round(92 + Math.sin(t + s) * 4) + '%', cx, cy + 8);
    c.textAlign = 'left';
    for (let i = 0; i < 4; i++) {
      c.fillStyle = i % 2 ? '#fff' : RED;
      c.fillRect(205, 56 + i * 30, 12 + ((Math.sin(t + i) + 1) * 40) | 0, 10);
      c.fillStyle = DIM;
      c.fillRect(205, 70 + i * 30, 90, 2);
    }
  },
  // 7: alarm matrix
  (c, t, s) => {
    clear(c);
    header(c, 'STATUS');
    for (let r = 0; r < 6; r++) {
      for (let i = 0; i < 10; i++) {
        const on = Math.sin(t * 1.2 + r * 2.1 + i * 1.7 + s) > 0.75;
        c.fillStyle = on ? RED : (r + i) % 7 === 0 ? '#fff' : 'rgba(255,255,255,0.14)';
        c.fillRect(14 + i * 30, 38 + r * 26, 22, 16);
      }
    }
  },
  // 8: oscilloscope
  (c, t, s) => {
    clear(c);
    header(c, 'SIGNAL');
    gridLines(c, 10, 34, W - 10, H - 12, 6);
    c.strokeStyle = 'rgba(255,255,255,0.14)';
    for (let i = 0; i <= 8; i++) {
      c.beginPath();
      c.moveTo(10 + i * 37.5, 34);
      c.lineTo(10 + i * 37.5, H - 12);
      c.stroke();
    }
    c.strokeStyle = '#fff';
    c.lineWidth = 2.4;
    c.beginPath();
    for (let x = 10; x <= W - 10; x += 3) {
      const ph = (x + t * 120 + s * 30) * 0.08;
      const y = 117 + (Math.sin(ph) > 0 ? -34 : 34) * 0.9 + Math.sin(ph * 3) * 3;
      if (x === 10) c.moveTo(x, y);
      else c.lineTo(x, y);
    }
    c.stroke();
    c.fillStyle = RED;
    c.fillRect(10 + ((t * 70) % (W - 20)), 34, 2, H - 46);
  },
];

export default function Hero3D() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasHost = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const THREE = await import('three');
      const { RoomEnvironment } = await import('three/examples/jsm/environments/RoomEnvironment.js');
      const host = canvasHost.current;
      const wrap = wrapRef.current;
      if (disposed || !host || !wrap) return;

      let renderer: import('three').WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
      } catch {
        return; // WebGL unavailable: leave the area empty
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.1;
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      host.appendChild(renderer.domElement);
      Object.assign(renderer.domElement.style, { display: 'block', width: '100%', height: '100%' });

      const scene = new THREE.Scene();
      const pmrem = new THREE.PMREMGenerator(renderer);
      const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environment = envTex;
      scene.environmentIntensity = 0.55;

      const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
      const LOOK = new THREE.Vector3(0, 2.8, -4.5);

      /* ---------- lights ---------- */
      scene.add(new THREE.HemisphereLight(0xffffff, 0x3a0c08, 0.45));
      const key = new THREE.DirectionalLight(0xffffff, 2.2);
      key.position.set(4, 9, 6);
      key.castShadow = true;
      key.shadow.mapSize.set(2048, 2048);
      Object.assign(key.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, far: 28 });
      key.shadow.bias = -0.0004;
      key.shadow.radius = 5;
      scene.add(key);
      const rim = new THREE.DirectionalLight(0xff4a3a, 1.8);
      rim.position.set(-7, 4, -4);
      scene.add(rim);
      const wallLight = new THREE.PointLight(0xff2a1a, 40, 14);
      wallLight.position.set(0, 3, -3);
      scene.add(wallLight);

      /* ---------- helpers ---------- */
      const glowCanvas = document.createElement('canvas');
      glowCanvas.width = glowCanvas.height = 128;
      {
        const g = glowCanvas.getContext('2d')!;
        const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
        grd.addColorStop(0, 'rgba(255,255,255,1)');
        grd.addColorStop(0.3, 'rgba(255,255,255,0.45)');
        grd.addColorStop(1, 'rgba(255,255,255,0)');
        g.fillStyle = grd;
        g.fillRect(0, 0, 128, 128);
      }
      const glow = new THREE.CanvasTexture(glowCanvas);
      glow.colorSpace = THREE.SRGBColorSpace;

      const darkMetal = new THREE.MeshPhysicalMaterial({ color: 0x1d2024, metalness: 0.85, roughness: 0.35, clearcoat: 0.6 });
      const bodyMat = new THREE.MeshPhysicalMaterial({ color: 0x24272c, metalness: 0.7, roughness: 0.35, clearcoat: 0.8 });
      const redPaint = new THREE.MeshPhysicalMaterial({ color: 0xc41407, metalness: 0.35, roughness: 0.3, clearcoat: 1 });
      const chrome = new THREE.MeshPhysicalMaterial({ color: 0xdfe1e4, metalness: 1, roughness: 0.2 });
      const floorMat = new THREE.MeshStandardMaterial({ color: 0x15161a, metalness: 0.6, roughness: 0.4 });
      const glowRed = new THREE.MeshStandardMaterial({ color: 0xff3a2a, emissive: 0xff2a1a, emissiveIntensity: 2.4 });
      const glowWhite = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 1.6 });

      const shadowed = <T extends import('three').Object3D>(o: T): T => {
        o.traverse((c) => {
          if ((c as import('three').Mesh).isMesh) {
            c.castShadow = true;
            c.receiveShadow = true;
          }
        });
        return o;
      };
      const box = (w: number, h: number, d: number, m: import('three').Material) =>
        shadowed(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m));

      const world = new THREE.Group();
      scene.add(world);

      /* ---------- floor ---------- */
      const FLOOR_Z = -3;
      const floor = new THREE.Mesh(new THREE.CircleGeometry(6.6, 96), floorMat);
      floor.rotation.x = -Math.PI / 2;
      floor.position.z = FLOOR_Z;
      floor.receiveShadow = true;
      world.add(floor);
      const rimLight = new THREE.Mesh(new THREE.RingGeometry(6.48, 6.6, 128), glowRed);
      rimLight.rotation.x = -Math.PI / 2;
      rimLight.position.set(0, 0.01, FLOOR_Z);
      world.add(rimLight);
      const grid = new THREE.GridHelper(9.2, 20, 0xff4a3a, 0x7a1812);
      grid.position.set(0, 0.012, FLOOR_Z);
      const gm = grid.material as import('three').LineBasicMaterial;
      gm.transparent = true;
      gm.opacity = 0.2;
      world.add(grid);

      /* ---------- curved wall of floating screens ---------- */
      const R = 8;
      const rows: { y: number; cols: number[] }[] = [
        { y: 1.55, cols: [-40, -20, 0, 20, 40] },
        { y: 3.3, cols: [-30, -10, 10, 30] },
        { y: 5.05, cols: [-40, -20, 0, 20, 40] },
      ];
      const screens: {
        group: import('three').Group;
        ctx: CanvasRenderingContext2D;
        tex: import('three').CanvasTexture;
        draw: (typeof drawers)[number];
        seed: number;
        y: number;
        phase: number;
      }[] = [];
      const frameGeo = new THREE.BoxGeometry(2.7, 1.68, 0.1);
      const faceGeo = new THREE.PlaneGeometry(2.56, 1.6);
      const edgeGeo = new THREE.EdgesGeometry(frameGeo);
      const edgeMat = new THREE.LineBasicMaterial({ color: 0xff5a48, transparent: true, opacity: 0.9 });
      let n = 0;
      rows.forEach((row, ri) => {
        row.cols.forEach((deg) => {
          const th = (deg * Math.PI) / 180;
          const g = new THREE.Group();
          g.position.set(Math.sin(th) * R, row.y, -Math.cos(th) * R + 1.2);
          g.rotation.y = -th;
          const frame = new THREE.Mesh(frameGeo, darkMetal);
          frame.castShadow = true;
          g.add(frame);
          g.add(new THREE.LineSegments(edgeGeo, edgeMat));
          const cv = document.createElement('canvas');
          cv.width = W;
          cv.height = H;
          const ctx = cv.getContext('2d')!;
          const tex = new THREE.CanvasTexture(cv);
          tex.colorSpace = THREE.SRGBColorSpace;
          tex.anisotropy = 4;
          const face = new THREE.Mesh(faceGeo, new THREE.MeshBasicMaterial({ map: tex }));
          face.position.z = 0.056;
          g.add(face);
          const hl = new THREE.Sprite(
            new THREE.SpriteMaterial({ map: glow, color: 0xff2a1a, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0.22 }),
          );
          hl.scale.set(5.2, 3.6, 1);
          hl.position.z = -0.25;
          g.add(hl);
          world.add(g);
          screens.push({ group: g, ctx, tex, draw: drawers[(n * 5 + ri) % drawers.length], seed: n, y: row.y, phase: n * 0.9 });
          n++;
        });
      });

      /* ---------- console with PLC (front) ---------- */
      const desk = new THREE.Group();
      const top = box(4.2, 0.14, 1.5, bodyMat);
      top.position.y = 0.95;
      desk.add(top);
      for (const x of [-1.9, 1.9]) {
        const leg = box(0.14, 0.9, 1.3, darkMetal);
        leg.position.set(x, 0.45, 0);
        desk.add(leg);
      }
      const deskEdge = box(4.2, 0.03, 0.04, glowRed);
      deskEdge.position.set(0, 1.0, 0.76);
      deskEdge.castShadow = false;
      desk.add(deskEdge);

      const plc = new THREE.Group();
      plc.add(box(2.0, 0.9, 0.9, bodyMat));
      const ledMeshes: import('three').Mesh[] = [];
      for (let i = 0; i < 5; i++) {
        const mod = box(0.3, 0.7, 0.05, darkMetal);
        mod.position.set(-0.78 + i * 0.39, -0.02, 0.47);
        plc.add(mod);
        const led = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.04), i % 2 ? glowWhite : glowRed);
        led.position.set(-0.78 + i * 0.39, 0.26, 0.5);
        ledMeshes.push(led);
        plc.add(led);
        for (let j = 0; j < 3; j++) {
          const slot = box(0.17, 0.035, 0.03, chrome);
          slot.position.set(-0.78 + i * 0.39, 0.06 - j * 0.14, 0.5);
          plc.add(slot);
        }
      }
      plc.position.set(-0.3, 1.02 + 0.45, 0);
      desk.add(plc);
      const kb = box(1.0, 0.04, 0.4, darkMetal);
      kb.position.set(1.4, 1.04, 0.3);
      desk.add(kb);
      desk.position.set(-0.2, 0, 0.4);
      world.add(desk);

      /* ---------- control panel cabinet (front right) ---------- */
      const cab = new THREE.Group();
      cab.add(box(1.6, 2.7, 0.9, darkMetal));
      const door = box(1.4, 2.5, 0.05, new THREE.MeshPhysicalMaterial({ color: 0x14161a, metalness: 0.6, roughness: 0.4, clearcoat: 1 }));
      door.position.z = 0.47;
      cab.add(door);
      const toggles: import('three').Mesh[] = [];
      for (let r = 0; r < 4; r++) {
        for (let i = 0; i < 5; i++) {
          const slot = box(0.17, 0.34, 0.06, chrome);
          slot.position.set(-0.52 + i * 0.26, 0.55 - r * 0.5, 0.52);
          cab.add(slot);
          const tg = box(0.1, 0.15, 0.08, (i + r) % 2 ? glowWhite : glowRed);
          tg.position.set(-0.52 + i * 0.26, 0.55 - r * 0.5, 0.57);
          (tg.userData as Record<string, number>).base = tg.position.y;
          (tg.userData as Record<string, number>).phase = i + r * 5;
          tg.castShadow = false;
          toggles.push(tg);
          cab.add(tg);
        }
      }
      for (let i = 0; i < 4; i++) {
        const led = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 0.05), i % 2 ? glowWhite : glowRed);
        led.position.set(-0.45 + i * 0.3, 1.1, 0.52);
        ledMeshes.push(led);
        cab.add(led);
      }
      cab.position.set(3.5, 1.35, 0.1);
      cab.rotation.y = -0.28;
      world.add(cab);

      /* ---------- data particles ---------- */
      const N = 240;
      const pos = new Float32Array(N * 3);
      const seeds = Array.from({ length: N }, () => ({
        x: (Math.random() - 0.5) * 16,
        y: Math.random() * 7,
        z: -Math.random() * 9 + 1,
        s: 0.1 + Math.random() * 0.25,
      }));
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      const dust = new THREE.Points(
        pGeo,
        new THREE.PointsMaterial({ size: 0.1, map: glow, color: 0xff6a5a, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0.75 }),
      );
      world.add(dust);

      /* ---------- sizing / pointer / visibility ---------- */
      let camDist = 1;
      const resize = () => {
        const w = wrap.clientWidth;
        const h = wrap.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camDist = camera.aspect < 1.1 ? 1.3 : 1;
        camera.updateProjectionMatrix();
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(wrap);

      const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
      const onMove = (e: PointerEvent) => {
        if (e.pointerType !== 'mouse') return;
        const r = wrap.getBoundingClientRect();
        pointer.tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
        pointer.ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
      };
      const onLeave = () => {
        pointer.tx = 0;
        pointer.ty = 0;
      };
      wrap.addEventListener('pointermove', onMove);
      wrap.addEventListener('pointerleave', onLeave);

      let visible = true;
      const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
      io.observe(wrap);
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const clock = new THREE.Clock();
      let raf = 0;
      let frameNo = 0;
      const frame = () => {
        raf = requestAnimationFrame(frame);
        if (!visible) return;
        frameNo++;
        const t = reduced ? 2 : clock.getElapsedTime() + 1;

        pointer.x += (pointer.tx - pointer.x) * 0.05;
        pointer.y += (pointer.ty - pointer.y) * 0.05;
        /* slow camera drift along an arc in front of the wall */
        const ang = Math.sin(t * 0.16) * 0.34 + pointer.x * 0.2;
        const dist = 14.6 * camDist;
        camera.position.set(Math.sin(ang) * dist, 3.0 + Math.sin(t * 0.21) * 0.5 - pointer.y * 0.9, 4 + Math.cos(ang) * dist * 0.82);
        camera.lookAt(LOOK);

        screens.forEach((s, i) => {
          s.group.position.y = s.y + Math.sin(t * 0.8 + s.phase) * 0.07;
          if ((frameNo + i) % 3 === 0) {
            s.draw(s.ctx, t, s.seed);
            s.tex.needsUpdate = true;
          }
        });
        ledMeshes.forEach((l, i) => (l.visible = Math.sin(t * 3 + i * 1.3) > -0.3));
        toggles.forEach((m) => {
          m.position.y = (m.userData.base as number) + Math.sin(t * 1.8 + (m.userData.phase as number)) * 0.05;
        });
        wallLight.intensity = 36 + Math.sin(t * 1.6) * 8;

        for (let i = 0; i < N; i++) {
          const s = seeds[i];
          pos[i * 3] = s.x + Math.sin(t * s.s + i) * 0.3;
          pos[i * 3 + 1] = (s.y + t * s.s) % 7;
          pos[i * 3 + 2] = s.z + Math.cos(t * s.s + i) * 0.3;
        }
        pGeo.attributes.position.needsUpdate = true;

        renderer.render(scene, camera);
      };
      screens.forEach((s) => {
        s.draw(s.ctx, 1, s.seed);
        s.tex.needsUpdate = true;
      });
      frame();
      setReady(true);

      cleanup = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        wrap.removeEventListener('pointermove', onMove);
        wrap.removeEventListener('pointerleave', onLeave);
        scene.traverse((o) => {
          const m = o as import('three').Mesh;
          m.geometry?.dispose();
          const mat = m.material as import('three').Material | import('three').Material[] | undefined;
          (Array.isArray(mat) ? mat : mat ? [mat] : []).forEach((x) => {
            (x as import('three').MeshBasicMaterial).map?.dispose();
            x.dispose();
          });
        });
        [glow, envTex].forEach((t) => t.dispose());
        pmrem.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return (
    <div ref={wrapRef} className="relative mx-auto w-full lg:w-full max-h-[80vh] aspect-[4/3] select-none">
      <div
        ref={canvasHost}
        className={`absolute inset-0 transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"} [mask-image:radial-gradient(ellipse_72%_68%_at_50%_52%,#000_70%,transparent_100%)] [-webkit-mask-image:radial-gradient(ellipse_72%_68%_at_50%_52%,#000_70%,transparent_100%)]`}
        aria-hidden="true"
      />
    </div>
  );
}
