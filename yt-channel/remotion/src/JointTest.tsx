import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, Easing} from 'remotion';

const ORANGE = '#FF6B1A';
const BODY = '#F2EEE6';
const LINE = '#1B1F24';
const L_SHIN = 230, L_THIGH = 240, L_TORSO = 280;
const rad = (d: number) => (d * Math.PI) / 180;
const ease = Easing.inOut(Easing.cubic);

export const JointTest: React.FC = () => {
  const f = useCurrentFrame();
  // Phase 1 (0-100): upright squat. Phase 2 (100-200): same depth, torso leans forward. Phase 3 (200-300): back up, lean returns.
  const shin = interpolate(f, [0, 100, 200, 300], [4, 22, 22, 4], {easing: ease});
  const thigh = interpolate(f, [0, 100, 200, 300], [2, 78, 78, 2], {easing: ease}); // thigh angle behind vertical
  const lean = interpolate(f, [0, 100, 160, 220, 300], [4, 12, 42, 12, 4], {easing: ease});
  const ankle = {x: 760, y: 900};
  const knee = {x: ankle.x + L_SHIN * Math.sin(rad(shin)), y: ankle.y - L_SHIN * Math.cos(rad(shin))};
  const hip = {x: knee.x - L_THIGH * Math.sin(rad(thigh)), y: knee.y - L_THIGH * Math.cos(rad(thigh))};
  const sh = {x: hip.x + L_TORSO * Math.sin(rad(lean)), y: hip.y - L_TORSO * Math.cos(rad(lean))};
  const head = {x: sh.x + 50 * Math.sin(rad(lean)), y: sh.y - 50 * Math.cos(rad(lean))};
  const toe = {x: ankle.x + 110, y: ankle.y};
  // Glow strength: knee larger when upright, hip larger when leaning
  const kneeGlow = interpolate(lean, [4, 42], [1, 0.25]);
  const hipGlow = interpolate(lean, [4, 42], [0.25, 1]);
  const seg = (a: {x: number; y: number}, b: {x: number; y: number}, w = 34) => (
    <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={LINE} strokeWidth={w + 8} strokeLinecap="round" />
  );
  const segFill = (a: {x: number; y: number}, b: {x: number; y: number}, w = 34) => (
    <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={BODY} strokeWidth={w} strokeLinecap="round" />
  );
  const joint = (p: {x: number; y: number}, g: number) => (
    <g>
      <circle cx={p.x} cy={p.y} r={30 + 40 * g} fill={ORANGE} opacity={0.25 * g + 0.05} />
      <circle cx={p.x} cy={p.y} r={22} fill={ORANGE} stroke={LINE} strokeWidth={5} opacity={0.35 + 0.65 * g} />
    </g>
  );
  const label = f < 100 ? 'More upright: more knee work' : f < 200 ? 'More lean: more hip work' : 'Back to upright';
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 40%, #0F3B4A 0%, #08202B 100%)'}}>
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        {Array.from({length: 24}).map((_, i) => (
          <line key={'v' + i} x1={i * 80} y1={0} x2={i * 80} y2={1080} stroke="#5FD0E0" strokeOpacity={0.07} />
        ))}
        {Array.from({length: 14}).map((_, i) => (
          <line key={'h' + i} x1={0} y1={i * 80} x2={1920} y2={i * 80} stroke="#5FD0E0" strokeOpacity={0.07} />
        ))}
        <line x1={300} y1={ankle.y + 30} x2={1300} y2={ankle.y + 30} stroke="#5FD0E0" strokeOpacity={0.5} strokeWidth={4} />
        {seg(ankle, toe, 26)}{segFill(ankle, toe, 26)}
        {seg(ankle, knee)}{seg(knee, hip)}{seg(hip, sh)}
        {segFill(ankle, knee)}{segFill(knee, hip)}{segFill(hip, sh)}
        <circle cx={head.x} cy={head.y} r={52} fill={BODY} stroke={LINE} strokeWidth={8} />
        {joint(ankle, 0.3)}
        {joint(knee, kneeGlow)}
        {joint(hip, hipGlow)}
      </svg>
      <div style={{position: 'absolute', left: 1050, top: 420, width: 760, fontFamily: 'Helvetica, Arial, sans-serif', fontWeight: 800, fontSize: 84, lineHeight: 1.05, color: '#fff', WebkitTextStroke: '3px #111', textShadow: '0 4px 0 #111'}}>
        {label}
      </div>
      <div style={{position: 'absolute', left: 60, top: 50, fontFamily: 'Helvetica, Arial, sans-serif', fontSize: 34, color: '#9FE3EE'}}>
        Test clip: Joint rig (not final art)
      </div>
    </AbsoluteFill>
  );
};
