import * as THREE from 'three';

/**
 * Generates a crisp high-resolution VS Code IDE CanvasTexture for the 3D laptop Screen material.
 */
export function createVsCodeTexture(): THREE.CanvasTexture {
  const width = 1280;
  const height = 800;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;

  // Background base
  ctx.fillStyle = '#0D0E12';
  ctx.fillRect(0, 0, width, height);

  // Title bar
  ctx.fillStyle = '#14151B';
  ctx.fillRect(0, 0, width, 38);
  const dotColors = ['#FF5F56', '#FFBD2E', '#27C93F'];
  dotColors.forEach((c, i) => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(24 + i * 20, 19, 6, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.fillStyle = '#9CA3AF';
  ctx.font = '500 13px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('portfolio — Infinitraq.tsx — Visual Studio Code', width / 2, 24);
  ctx.textAlign = 'left';

  // Activity bar
  ctx.fillStyle = '#101116';
  ctx.fillRect(0, 38, 48, height - 66);
  ctx.fillStyle = '#3EE07A';
  ctx.fillRect(0, 54, 2, 34);
  for (let i = 0; i < 5; i++) {
    ctx.strokeStyle = i === 0 ? '#F2F2F2' : '#4B5563';
    ctx.lineWidth = 2;
    ctx.strokeRect(14, 62 + i * 52, 20, 18);
  }

  // Explorer sidebar
  const sidebarW = 240;
  ctx.fillStyle = '#111218';
  ctx.fillRect(48, 38, sidebarW, height - 66);
  ctx.fillStyle = '#262936';
  ctx.fillRect(48 + sidebarW, 38, 1, height - 66);

  ctx.fillStyle = '#6B7280';
  ctx.font = '600 11px "JetBrains Mono", monospace';
  ctx.fillText('EXPLORER', 66, 68);
  ctx.fillStyle = '#D1D5DB';
  ctx.font = '600 12px "JetBrains Mono", monospace';
  ctx.fillText('▾ PORTFOLIO', 64, 98);

  const files = [
    { name: '▾ src', color: '#9CA3AF', indent: 12 },
    { name: '▾ components', color: '#9CA3AF', indent: 24 },
    { name: '  Galaxy.tsx', color: '#60A5FA', indent: 32 },
    { name: '  ProjectsSection.tsx', color: '#60A5FA', indent: 32 },
    { name: '  ModelViewer.tsx', color: '#60A5FA', indent: 32 },
    { name: '  Infinitraq.tsx', color: '#3EE07A', indent: 24, active: true },
    { name: '  App.tsx', color: '#60A5FA', indent: 24 },
    { name: '  index.css', color: '#A78BFA', indent: 24 },
    { name: '▸ public', color: '#9CA3AF', indent: 12 },
    { name: '  package.json', color: '#FBBF24', indent: 12 },
    { name: '  vercel.json', color: '#FBBF24', indent: 12 },
    { name: '  tsconfig.json', color: '#60A5FA', indent: 12 },
  ];

  files.forEach((f, idx) => {
    const y = 128 + idx * 30;
    if (f.active) {
      ctx.fillStyle = 'rgba(62, 224, 122, 0.14)';
      ctx.fillRect(48, y - 19, sidebarW, 28);
      ctx.fillStyle = '#3EE07A';
      ctx.fillRect(48, y - 19, 2, 28);
    }
    ctx.fillStyle = f.color;
    ctx.font = '500 13px "JetBrains Mono", monospace';
    ctx.fillText(f.name, 62 + f.indent, y);
  });

  // Editor tabs
  const editorX = 48 + sidebarW + 1;
  const editorW = width - editorX;
  ctx.fillStyle = '#14151B';
  ctx.fillRect(editorX, 38, editorW, 38);
  ctx.fillStyle = '#0D0E12';
  ctx.fillRect(editorX, 38, 196, 38);
  ctx.fillStyle = '#3EE07A';
  ctx.fillRect(editorX, 38, 196, 2);

  ctx.fillStyle = '#F2F2F2';
  ctx.font = '500 13px "JetBrains Mono", monospace';
  ctx.fillText('Infinitraq.tsx', editorX + 26, 62);
  ctx.fillStyle = '#6B7280';
  ctx.fillText('App.tsx', editorX + 224, 62);
  ctx.fillText('ProjectsSection.tsx', editorX + 324, 62);

  // Code lines
  const lines: Array<Array<[string, string]>> = [
    [['import ', '#C084FC'], ['{ useEffect, useState } ', '#E5E7EB'], ['from ', '#C084FC'], ["'react';", '#3EE07A']],
    [['import ', '#C084FC'], ['{ httpsCallable } ', '#E5E7EB'], ['from ', '#C084FC'], ["'firebase/functions';", '#3EE07A']],
    [],
    [['export interface ', '#C084FC'], ['ExperienceEntry ', '#60A5FA'], ['{', '#E5E7EB']],
    [['  company: ', '#93C5FD'], ['string', '#3EE07A'], [';', '#E5E7EB']],
    [['  role: ', '#93C5FD'], ['string', '#3EE07A'], [';', '#E5E7EB']],
    [['  period: ', '#93C5FD'], ['string', '#3EE07A'], [';', '#E5E7EB']],
    [['  stack: ', '#93C5FD'], ['string[]', '#3EE07A'], [';', '#E5E7EB']],
    [['}', '#E5E7EB']],
    [],
    [['export const ', '#C084FC'], ['infinitraq', '#60A5FA'], [': ', '#E5E7EB'], ['ExperienceEntry ', '#FBBF24'], ['= {', '#E5E7EB']],
    [['  company: ', '#93C5FD'], ["'Infinitraq'", '#3EE07A'], [',', '#E5E7EB']],
    [['  role: ', '#93C5FD'], ["'Full Stack Development Intern'", '#3EE07A'], [',', '#E5E7EB']],
    [['  period: ', '#93C5FD'], ["'Dec 2025 – Jan 2026'", '#3EE07A'], [',', '#E5E7EB']],
    [['  stack: ', '#93C5FD'], ['[', '#E5E7EB'], ["'Next.js'", '#3EE07A'], [', ', '#E5E7EB'], ["'SSR'", '#3EE07A'], [', ', '#E5E7EB'], ["'Firebase'", '#3EE07A'], [', ', '#E5E7EB'], ["'Firestore'", '#3EE07A'], [']', '#E5E7EB']],
    [['};', '#E5E7EB']],
    [],
    [['// Deploy cloud functions & verify real-time sync', '#6B7280']],
    [['export async function ', '#C084FC'], ['syncState', '#60A5FA'], ['() {', '#E5E7EB']],
    [['  const ', '#C084FC'], ['res ', '#E5E7EB'], ['= await ', '#C084FC'], ['httpsCallable', '#60A5FA'], ['(fns, ', '#E5E7EB'], ["'sync'", '#3EE07A'], [')();', '#E5E7EB']],
    [['  return ', '#C084FC'], ['res.data;', '#E5E7EB']],
    [['}', '#E5E7EB']],
  ];

  const codeTop = 112;
  const lineH = 21;
  lines.forEach((tokens, i) => {
    const y = codeTop + i * lineH;
    // Highlight current line
    if (i === 11) {
      ctx.fillStyle = 'rgba(255,255,255,0.045)';
      ctx.fillRect(editorX, y - 16, editorW, lineH);
    }
    ctx.fillStyle = '#4B5563';
    ctx.font = '400 13px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.fillText(String(i + 1), editorX + 44, y);
    ctx.textAlign = 'left';

    let x = editorX + 66;
    ctx.font = '500 14px "JetBrains Mono", monospace';
    tokens.forEach(([text, color]) => {
      ctx.fillStyle = color;
      ctx.fillText(text, x, y);
      x += ctx.measureText(text).width;
    });
  });

  // Integrated terminal panel
  const termY = 588;
  ctx.fillStyle = '#111218';
  ctx.fillRect(editorX, termY, editorW, height - 28 - termY);
  ctx.fillStyle = '#262936';
  ctx.fillRect(editorX, termY, editorW, 1);

  ctx.fillStyle = '#3EE07A';
  ctx.font = '600 11px "JetBrains Mono", monospace';
  ctx.fillText('TERMINAL', editorX + 22, termY + 24);
  ctx.fillStyle = '#6B7280';
  ctx.fillText('PROBLEMS   OUTPUT   CONSOLE', editorX + 104, termY + 24);

  const termLines: Array<[string, string]> = [
    ['$ npm run build', '#E5E7EB'],
    ['vite v6.4.6 building for production...', '#9CA3AF'],
    ['✓ 2178 modules transformed.', '#3EE07A'],
    ['✓ dist/CNAME -> gurukrishnaak.is-a.dev (ready)', '#3EE07A'],
    ['$ firebase emulators:start --only functions,firestore', '#9CA3AF'],
  ];
  termLines.forEach(([text, color], i) => {
    ctx.fillStyle = color;
    ctx.font = '500 13px "JetBrains Mono", monospace';
    ctx.fillText(text, editorX + 22, termY + 56 + i * 24);
  });

  // Status bar
  ctx.fillStyle = '#14532D';
  ctx.fillRect(0, height - 28, width, 28);
  ctx.fillStyle = '#ECFDF5';
  ctx.font = '600 12px "JetBrains Mono", monospace';
  ctx.fillText('⎇ master*   ✓ 0 errors   TypeScript React', 18, height - 9);
  ctx.textAlign = 'right';
  ctx.fillText('Ln 12, Col 24   UTF-8   Spaces: 2', width - 18, height - 9);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.flipY = true;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}
