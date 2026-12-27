import { useId, type ReactNode } from 'react';

/** Builds a repeatable jagged ridge, so no image files are needed. */
function ridge(seed: number, base: number, height: number, steps: number): string {
  let value = seed;
  const random = () => {
    value = (value * 16807) % 2147483647;
    return value / 2147483647;
  };
  const points = Array.from({ length: steps + 1 }, (_, i) => {
    const y = base - (i % 2 ? height * (0.55 + random() * 0.45) : height * random() * 0.35);
    return `${((i / steps) * 400).toFixed(0)} ${y.toFixed(0)}`;
  });
  return `M0 260 L${points.join(' L')} L400 260Z`;
}

function pines(seed: number, y: number, count: number, size: number, fill: string) {
  return Array.from({ length: count }, (_, i) => {
    const wobble = ((seed * (i + 3) * 7919) % 100) / 100;
    const x = (i + 0.2 + wobble * 0.6) * (400 / count);
    const h = size * (0.7 + wobble * 0.6);
    const top = y - h + wobble * 8;
    return <path key={i} fill={fill} d={`M${x} ${top}l${h * 0.2} ${h * 0.5}h${-h * 0.08}l${h * 0.14} ${h * 0.6}h${-h * 0.52}l${h * 0.14} ${-h * 0.6}h${-h * 0.08}z`} />;
  });
}

const scenes: Record<string, { sky: [string, string]; art: ReactNode }> = {
  'hooker-valley': {
    sky: ['#8fc3dc', '#e9f4f3'],
    art: (
      <>
        <path fill="#a9c3cd" d={ridge(11, 160, 80, 10)} />
        <path fill="#6d8f9c" d="M70 190 160 92l26 20 30-62 22 34 18-12 92 118z" />
        <path fill="#fff" d="m216 50 22 34 18-12 38 49-22-10-14 20-20-26-16 30-20-28-22 22-14-18-24 14 18-41 26 20z" />
        <path fill="#527a5f" d={ridge(23, 200, 34, 7)} />
        <path fill="#c0a75e" d="M0 206c90-22 160 6 230-6s120-14 170-4v64H0z" />
        <path fill="#7db9c4" d="M236 200c-46 14 14 24-34 36-26 8-40 14-44 24h92c0-16 34-20 20-34-10-10-30-12-34-26z" />
        <path fill="none" stroke="#3d3a2c" strokeWidth="2.500" d="M120 214c50 22 120 22 178-2M120 206c50 12 120 12 178-2M120 196v24M298 192v26" />
      </>
    ),
  },
  toubkal: {
    sky: ['#f0a978', '#fbe6cc'],
    art: (
      <>
        <circle cx="312" cy="70" r="24" fill="#fff4dc" />
        <path fill="#cf9b7d" d={ridge(5, 170, 80, 9)} />
        <path fill="#8a5745" d="M20 220 120 118l28 18 54-94 40 52 22-14 116 140z" />
        <path fill="#fff" d="m202 42 40 52 22-14 26 32-24-6-14 16-22-24-18 26-20-22-26 22 6-28z" />
        <path fill="#69392f" d="m202 42-14 60 22 40-10 78H20l100-102 28 18z" opacity=".35" />
        <path fill="#5b3a2f" d={ridge(31, 226, 44, 7)} />
        <path fill="#2f5a41" d="M0 236c70-20 130 4 200-6s130-16 200 0v30H0z" />
        {pines(4, 250, 14, 20, '#1d4230')}
      </>
    ),
  },
  sorapis: {
    sky: ['#9fcbe0', '#f1f6ee'],
    art: (
      <>
        <path fill="#c5cac6" d={ridge(17, 170, 110, 12)} />
        <path fill="#9c9f98" d="M0 190 40 96l16 12 20-66 26 52 14-20 22 78 40 38zM400 190l-30-108-18 20-22-72-24 58-16-14-26 70-44 46z" />
        <path fill="#7e8179" d="m76 42 26 52-6 96H60zM330 30l22 72-10 88h-34z" opacity=".5" />
        <path fill="#2d5f45" d={ridge(41, 196, 26, 17)} />
        <path fill="#5cc4bd" d="M0 194c120-14 280-14 400 0v66H0z" />
        <path fill="#a5e4dc" d="M60 206h120v3H60zM210 220h130v3H210zM110 236h90v3h-90z" />
        {pines(9, 262, 7, 74, '#173f2e')}
      </>
    ),
  },
  'petra-monastery': {
    sky: ['#8dbad3', '#f6e3cd'],
    art: (
      <>
        <path fill="#d99a74" d="M0 70 60 34l70 20 50-28 90 8 60-14 70 40v200H0z" />
        <path fill="#c47d5a" d="M0 120 70 60l40 200H0zM400 96l-70-44-30 208h100z" />
        <path fill="#e8b48f" d="M116 78h168v150H116z" />
        <path fill="#c98462" d="m116 78 40-20 24 20zM284 78l-40-20-24 20z" />
        <path fill="#e8b48f" d="M180 78V52l20-16 20 16v26z" />
        <path fill="#b06a4a" d="M188 58h24v20h-24zM112 136h176v8H112zM112 76h176v6H112z" />
        {[122, 148, 174, 216, 242, 268].map((x) => <path key={x} fill="#cf8d69" d={`M${x} 84h10v52h-10zM${x} 144h10v84h-10z`} />)}
        <path fill="#5a2f22" d="M188 166h24v62h-24zM138 98h8v26h-8zM254 98h8v26h-8zM194 98h12v30h-12z" />
        <path fill="#e3b28c" d="M0 226h400v34H0z" />
        <path fill="#3f6b4a" d="M30 240c6-18 26-20 34-4 12-6 20 4 18 14H24zM344 244c4-12 20-14 26-2 10-2 14 6 12 12h-42z" />
      </>
    ),
  },
  'fuji-yoshida': {
    sky: ['#e8a7a0', '#fdf0e2'],
    art: (
      <>
        <circle cx="86" cy="72" r="26" fill="#d9564a" />
        <path fill="#5f7894" d="M0 230C90 204 140 120 176 58q24-8 48 0c36 62 86 146 176 172v30H0z" />
        <path fill="#fff" d="M176 58q24-8 48 0c12 21 25 43 40 65l-20-10-10 24-18-26-14 32-16-30-16 20-12-24-20 14c14-21 27-44 38-65z" />
        <path fill="#fff" opacity=".85" d="M-10 174c40-16 70 2 110-6s60 6 40 12-90 2-150 8zM420 150c-50-14-70 4-116 0s-60 8-34 13 90 0 150 7z" />
        <path fill="#2b5b44" d={ridge(29, 232, 20, 13)} />
        {pines(6, 258, 16, 34, '#17402e')}
      </>
    ),
  },
  'vernal-fall': {
    sky: ['#a8d1e2', '#eff5ea'],
    art: (
      <>
        <path fill="#c3cbc8" d="M230 120c10-60 50-84 84-80 30 4 50 40 86 48v100H230z" />
        <path fill="#8f9791" d="M0 60 90 74l70 14 14 142H0zM400 98l-120-14-46 8-6 138h172z" />
        <path fill="#737c76" d="m0 60 90 14-16 156H0zM400 98l-70-8 10 140h60z" opacity=".55" />
        <path fill="#e4f3f5" d="M160 88h74l6 142h-72z" />
        <path fill="#fff" d="M168 88h12l4 132h-10zM196 88h16l-2 134h-10zM222 88h8l4 130h-8z" />
        <path fill="#7fc0c8" d="M130 228c60-14 110-12 160 0l40 32H90z" />
        <ellipse cx="204" cy="228" rx="78" ry="14" fill="#fff" opacity=".85" />
        {pines(7, 262, 5, 90, '#1b4733').filter((_, i) => i !== 2)}
        {pines(3, 88, 6, 26, '#2f6147').filter((_, i) => i < 2 || i > 3)}
      </>
    ),
  },
};

/** Original illustration of the trail's landscape. Decorative unless `label` is set. */
export function TrailArt({ id, label }: { id: string; label?: string }) {
  const gradient = `sky-${useId()}`;
  const scene = scenes[id];
  if (!scene) return null;
  return (
    <svg className="trail-art" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <defs>
        <linearGradient id={gradient} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor={scene.sky[0]} />
          <stop offset="1" stopColor={scene.sky[1]} />
        </linearGradient>
      </defs>
      <path fill={`url(#${gradient})`} d="M0 0h400v260H0z" />
      {scene.art}
    </svg>
  );
}
