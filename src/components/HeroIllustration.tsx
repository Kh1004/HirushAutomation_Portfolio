import React from 'react';
import Link from 'next/link';
import { hero } from '@/data/site';

/* Isometric 3D scene (SVG + CSS animation): a controller hub on a platform, linked to the four core services. */

const K = 0.866;
const OX = 330;
const OY = 130;
const ZB = 14; // platform thickness
const RED = '#E8281A';

type V3 = [number, number, number];
const P = (x: number, y: number, z: number): [number, number] => [(x - y) * K + OX, (x + y) * 0.5 - z + OY];
const fmt = (p: [number, number]) => p.map((n) => n.toFixed(1)).join(',');
const pts = (arr: V3[]) => arr.map((p) => fmt(P(...p))).join(' ');
const pt = (x: number, y: number, z: number) => fmt(P(x, y, z));

interface Box {
  x: number;
  y: number;
  z: number;
  w: number;
  d: number;
  h: number;
}
interface Tone {
  top: string;
  left: string;
  right: string;
}
const CHAR: Tone = { top: '#4a4d53', left: '#2d3035', right: '#1c1e22' };
const CRIMSON: Tone = { top: '#E8281A', left: '#B81005', right: '#7d0a03' };
const PALE: Tone = { top: '#ffffff', left: '#e4e4e1', right: '#c6c6c2' };

function Cube({ b, c, stroke = 'rgba(255,255,255,0.18)' }: { b: Box; c: Tone; stroke?: string }) {
  const { x, y, z, w, d, h } = b;
  return (
    <g strokeWidth="1" stroke={stroke} strokeLinejoin="round">
      <polygon fill={c.right} points={pts([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]])} />
      <polygon fill={c.left} points={pts([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]])} />
      <polygon fill={c.top} points={pts([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]])} />
    </g>
  );
}

/* point on the front-left face of a box (u across x, v up) */
const fl = (b: Box, u: number, v: number) => P(b.x + u, b.y + b.d, b.z + v);
const flPts = (b: Box, list: [number, number][]) => list.map(([u, v]) => fmt(fl(b, u, v))).join(' ');

function Tag({ at, text }: { at: [number, number]; text: string }) {
  const [x, y] = at;
  const w = text.length * 7.4 + 26;
  return (
    <g>
      <rect x={x - w / 2} y={y - 14} width={w} height="28" fill="#fff" />
      <rect x={x - w / 2} y={y - 14} width="4" height="28" fill={RED} />
      <text x={x + 2} y={y + 4.5} textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#16181B">
        {text}
      </text>
    </g>
  );
}

const label = (id: string) => hero.slides.find((s) => s.id === id)?.label ?? '';
const fade = (n: number) => ({ animationDelay: `${n}s` });
const link = (id: string) => `/services#${id}`;

const flows: [number, number][] = [
  [70, 70],
  [70, 290],
  [290, 70],
  [290, 290],
];

export default function HeroIllustration() {
  const hub: Box = { x: 145, y: 145, z: ZB, w: 70, d: 70, h: 44 };
  const plc: Box = { x: 30, y: 30, z: ZB, w: 80, d: 80, h: 50 };
  const panel: Box = { x: 30, y: 260, z: ZB, w: 80, d: 60, h: 84 };
  const mon: Box = { x: 250, y: 64, z: ZB + 8, w: 80, d: 10, h: 56 };
  const chip: Box = { x: 250, y: 250, z: ZB, w: 80, d: 80, h: 12 };

  return (
    <svg
      viewBox="0 0 660 560"
      role="img"
      aria-label={hero.slides.map((s) => s.label).join(', ')}
      className="w-full h-auto max-h-[70vh] mx-auto"
    >
      <defs>
        <linearGradient id="hero-slab" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2a2326" />
          <stop offset="1" stopColor="#4a1612" />
        </linearGradient>
        <filter id="hero-blur" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
        <filter id="hero-glow3" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* ground shadow */}
      <polygon points={pts([[0, 0, -26], [360, 0, -26], [360, 360, -26], [0, 360, -26]])} fill="rgba(0,0,0,0.45)" filter="url(#hero-blur)" />

      {/* platform */}
      <polygon fill="#1a0e0e" points={pts([[360, 0, 0], [360, 360, 0], [360, 360, ZB], [360, 0, ZB]])} stroke="rgba(255,255,255,0.15)" />
      <polygon fill="#2b1412" points={pts([[0, 360, 0], [360, 360, 0], [360, 360, ZB], [0, 360, ZB]])} stroke="rgba(255,255,255,0.15)" />
      <g transform={`matrix(${K} 0.5 ${-K} 0.5 ${OX} ${OY - ZB})`}>
        <rect width="360" height="360" fill="url(#hero-slab)" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" />
        {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <g key={i} stroke="rgba(255,255,255,0.08)" strokeWidth="1">
            <line x1={i * 40} y1="0" x2={i * 40} y2="360" />
            <line x1="0" y1={i * 40} x2="360" y2={i * 40} />
          </g>
        ))}
        {flows.map(([x, y]) => (
          <g key={`${x}-${y}`}>
            <line x1="180" y1="180" x2={x} y2={y} stroke="rgba(255,255,255,0.22)" strokeWidth="6" />
            <line x1="180" y1="180" x2={x} y2={y} stroke={RED} strokeWidth="4" className="hero-flow" />
          </g>
        ))}
        {[0, 1.2].map((d) => (
          <circle key={d} cx="180" cy="180" r="50" fill="none" stroke={RED} strokeWidth="3" className="hero-ring" style={fade(d)} />
        ))}
      </g>

      {/* data packets */}
      {flows.map(([x, y]) => {
        const d = `M${pt(180, 180, ZB + 1)} L${pt(x, y, ZB + 1)}`;
        return (
          <g key={`p-${x}-${y}`}>
            <circle r="5" fill="#fff" filter="url(#hero-glow3)">
              <animateMotion dur="2.6s" repeatCount="indefinite" path={d} />
            </circle>
            <circle r="4" fill={RED} filter="url(#hero-glow3)">
              <animateMotion dur="2.6s" begin="-1.3s" repeatCount="indefinite" path={d} keyPoints="1;0" keyTimes="0;1" calcMode="linear" />
            </circle>
          </g>
        );
      })}

      {/* PLC rack */}
      <Link href={link('plc-programming')} aria-label={label('plc')}>
        <g className="hero-card hero-bob" style={fade(0.1)}>
          <Cube b={plc} c={CHAR} />
          {[0, 1, 2, 3].map((i) => {
            const u = 7 + i * 18;
            const led = fl(plc, u + 7, 38);
            return (
              <g key={i}>
                <polygon points={flPts(plc, [[u, 6], [u + 14, 6], [u + 14, 44], [u, 44]])} fill="#0e0f11" stroke="rgba(255,255,255,0.45)" />
                <polygon points={flPts(plc, [[u + 3, 16], [u + 11, 16], [u + 11, 19], [u + 3, 19]])} fill="rgba(255,255,255,0.55)" />
                <polygon points={flPts(plc, [[u + 3, 24], [u + 11, 24], [u + 11, 27], [u + 3, 27]])} fill="rgba(255,255,255,0.55)" />
                <circle cx={led[0]} cy={led[1]} r="2.6" fill={RED} className="hero-blink" style={fade(i * 0.4)} />
              </g>
            );
          })}
          <Tag at={P(70, 70, ZB + 80)} text={label('plc')} />
        </g>
      </Link>

      {/* HMI / SCADA monitor */}
      <Link href={link('hmi-scada-design')} aria-label={label('hmi')}>
        <g className="hero-card hero-bob" style={fade(0.3)}>
          <Cube b={{ x: 265, y: 62, z: ZB, w: 50, d: 26, h: 8 }} c={CHAR} />
          <Cube b={mon} c={CHAR} />
          <polygon points={flPts(mon, [[6, 6], [74, 6], [74, 50], [6, 50]])} fill="#0b0c0e" stroke="rgba(255,255,255,0.4)" />
          {[18, 30, 42].map((v) => (
            <polyline key={v} points={flPts(mon, [[6, v], [74, v]])} fill="none" stroke="rgba(255,255,255,0.12)" />
          ))}
          <polyline
            points={flPts(mon, [[10, 14], [24, 28], [36, 20], [50, 40], [62, 32], [72, 44]])}
            fill="none"
            stroke={RED}
            strokeWidth="2.5"
            strokeLinejoin="round"
            pathLength="200"
            strokeDasharray="200"
            className="hero-draw"
          />
          <polygon points={flPts(mon, [[10, 44], [30, 44], [30, 47], [10, 47]])} fill="#fff" opacity="0.8" />
          <Tag at={P(290, 70, ZB + 8 + 56 + 26)} text={label('hmi')} />
        </g>
      </Link>

      {/* Electrical & control panel */}
      <Link href={link('electrical-control-panel')} aria-label={label('panel')}>
        <g className="hero-card hero-bob" style={fade(0.5)}>
          <Cube b={panel} c={CHAR} />
          <polygon points={flPts(panel, [[6, 6], [74, 6], [74, 78], [6, 78]])} fill="none" stroke="rgba(255,255,255,0.4)" />
          {[0, 1, 2].map((i) => {
            const led = fl(panel, 16 + i * 12, 68);
            return <circle key={i} cx={led[0]} cy={led[1]} r="2.6" fill={i === 1 ? '#fff' : RED} className="hero-blink" style={fade(i * 0.5)} />;
          })}
          {[0, 1, 2, 3, 4].map((i) => {
            const u = 12 + i * 12;
            return (
              <g key={i}>
                <polygon points={flPts(panel, [[u, 34], [u + 8, 34], [u + 8, 56], [u, 56]])} fill="rgba(255,255,255,0.16)" stroke="rgba(255,255,255,0.45)" />
                <polygon
                  points={flPts(panel, [[u + 1.5, 46], [u + 6.5, 46], [u + 6.5, 54], [u + 1.5, 54]])}
                  fill={i % 2 ? '#fff' : RED}
                  className="hero-toggle"
                  style={fade(i * 0.6)}
                />
              </g>
            );
          })}
          {[22, 16].map((v) => (
            <polyline key={v} points={flPts(panel, [[12, v], [68, v]])} fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeDasharray="4 4" />
          ))}
          <Tag at={P(70, 290, ZB + 84 + 26)} text={label('panel')} />
        </g>
      </Link>

      {/* central controller */}
      <g className="hero-bob" style={fade(0.2)}>
        <Cube b={hub} c={CRIMSON} stroke="rgba(255,255,255,0.3)" />
        <polygon points={flPts(hub, [[7, 12], [63, 12], [63, 38], [7, 38]])} fill="#0b0c0e" stroke="rgba(255,255,255,0.55)" />
        <polyline
          points={flPts(hub, [[10, 26], [20, 26], [25, 18], [32, 32], [38, 20], [45, 28], [60, 28]])}
          fill="none"
          stroke="#fff"
          strokeWidth="2"
          pathLength="200"
          strokeDasharray="200"
          className="hero-draw"
        />
        {[0, 1, 2].map((i) => {
          const led = fl(hub, 14 + i * 10, 6);
          return <circle key={i} cx={led[0]} cy={led[1]} r="2.2" fill="#fff" className="hero-blink" style={fade(i * 0.35)} />;
        })}
        <Cube b={{ x: 172, y: 172, z: ZB + 44, w: 16, d: 16, h: 12 }} c={PALE} stroke="rgba(0,0,0,0.15)" />
      </g>

      {/* embedded controller chip */}
      <Link href={link('embedded-controller-design')} aria-label={label('embedded')}>
        <g className="hero-card hero-bob" style={fade(0.7)}>
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const a = P(262 + i * 12, 330, ZB + 6);
            const b = P(262 + i * 12, 342, ZB + 6);
            const c = P(330, 262 + i * 12, ZB + 6);
            const d = P(342, 262 + i * 12, ZB + 6);
            return (
              <g key={i} stroke="rgba(255,255,255,0.75)" strokeWidth="2.5" strokeLinecap="round">
                <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} />
                <line x1={c[0]} y1={c[1]} x2={d[0]} y2={d[1]} />
              </g>
            );
          })}
          <Cube b={chip} c={CHAR} stroke="rgba(255,255,255,0.3)" />
          <g className="hero-pulse">
            <Cube b={{ x: 272, y: 272, z: ZB + 12, w: 36, d: 36, h: 8 }} c={CRIMSON} stroke="rgba(255,255,255,0.5)" />
          </g>
          <Tag at={[OX, OY + 410]} text={label('embedded')} />
        </g>
      </Link>
    </svg>
  );
}
