import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {Rickk, IDLE, RickkPose} from './Rickk';

export const RickkTest: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  const wave = t < 3;
  const talking = t >= 3 && t < 6.5;
  const blink = (f % 90) > 84 ? 1 : 0;
  const bob = Math.sin(f / 15) * 4;
  const pose: RickkPose = {
    ...IDLE,
    rShoulder: wave ? -150 + Math.sin(f / 3) * 4 : interpolate(t, [3, 3.4], [-150, -6], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
    rElbow: wave ? Math.sin(f / 2.2) * 28 : -6,
    lShoulder: talking ? 6 + Math.sin(f / 10) * 3 : 6,
    mouth: talking ? Math.abs(Math.sin(f * 0.55)) : wave ? (t > 0.4 && t < 1.8 ? Math.abs(Math.sin(f * 0.55)) : 0) : 0,
    blink, bob, lookX: 0,
  };
  const label = wave ? '(wave pose)' : '(talk pose)';
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 40%, #0F3B4A 0%, #08202B 100%)'}}>
      <svg width={1920} height={1080} viewBox="-660 -20 1920 1080">
        <g transform="translate(0 40) scale(1.1)">
          <Rickk pose={pose} />
        </g>
      </svg>
      <div style={{position: 'absolute', left: 60, top: 50, fontFamily: 'Helvetica, Arial, sans-serif', fontSize: 34, color: '#9FE3EE'}}>
        Rickk rig test {label}
      </div>
    </AbsoluteFill>
  );
};
