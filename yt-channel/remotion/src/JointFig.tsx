import React from 'react';
const ORANGE = '#FF6B1A', BODY = '#F2EEE6', LINE = '#1B1F24';
const rad = (d: number) => (d * Math.PI) / 180;
type P = {x: number; y: number};
export const JointFig: React.FC<{
  shin: number; thigh: number; lean: number; kneeGlow: number; hipGlow: number; ankleGlow: number;
  x: number; y: number; scale?: number; tuck?: number; wedge?: number;
}> = ({shin, thigh, lean, kneeGlow, hipGlow, ankleGlow, x, y, scale = 1, tuck = 0, wedge = 0}) => {
  const L_SHIN = 230, L_THIGH = 240, L_TORSO = 280;
  const ankle: P = {x: 0, y: 0};
  const knee: P = {x: L_SHIN * Math.sin(rad(shin)), y: -L_SHIN * Math.cos(rad(shin))};
  const hip: P = {x: knee.x - L_THIGH * Math.sin(rad(thigh)), y: knee.y - L_THIGH * Math.cos(rad(thigh))};
  const sh: P = {x: hip.x + L_TORSO * Math.sin(rad(lean)), y: hip.y - L_TORSO * Math.cos(rad(lean))};
  const head: P = {x: sh.x + 50 * Math.sin(rad(lean)), y: sh.y - 50 * Math.cos(rad(lean))};
  const toe: P = {x: 110, y: 0};
  const bone = (a: P, b: P, w = 34) => (
    <g>
      <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={LINE} strokeWidth={w + 8} strokeLinecap="round" />
      <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={BODY} strokeWidth={w} strokeLinecap="round" />
    </g>
  );
  const joint = (p: P, g: number) => (
    <g>
      <circle cx={p.x} cy={p.y} r={30 + 40 * g} fill={ORANGE} opacity={0.25 * g + 0.04} />
      <circle cx={p.x} cy={p.y} r={22} fill={ORANGE} stroke={LINE} strokeWidth={5} opacity={0.35 + 0.65 * g} />
    </g>
  );
  const mid: P = {x: (hip.x + sh.x) / 2, y: (hip.y + sh.y) / 2};
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <line x1={-400} y1={30} x2={700} y2={30} stroke="#5FD0E0" strokeOpacity={0.5} strokeWidth={4} />
      {wedge > 0 && (
        <polygon points={`${-60},30 ${-60 + 150 * wedge},30 ${-60},${30 - 34 * wedge}`} fill={ORANGE} stroke={LINE} strokeWidth={4} />
      )}
      {bone(ankle, toe, 26)}
      {bone(ankle, knee)}{bone(knee, hip)}{bone(hip, sh)}
      {tuck > 0 && (
        <path d={`M${hip.x - 40} ${hip.y + 20} Q${mid.x - 90 * tuck} ${mid.y + 30} ${sh.x - 40} ${sh.y + 30}`} stroke={ORANGE} strokeWidth={10} fill="none" strokeLinecap="round" opacity={tuck} />
      )}
      <circle cx={head.x} cy={head.y} r={52} fill={BODY} stroke={LINE} strokeWidth={8} />
      {joint(ankle, ankleGlow)}{joint(knee, kneeGlow)}{joint(hip, hipGlow)}
    </g>
  );
};
