import React from 'react';

export const COLORS = {
  skin: '#C98F62', skinShade: '#B67B50', hair: '#1D1A1A', tee: '#3B4147', teeShade: '#2E3338',
  jogger: '#262A2F', orange: '#FF6B1A', line: '#16191D', offwhite: '#F2EEE6', glasses: '#2A2D31',
};
const {skin, skinShade, hair, tee, teeShade, jogger, orange, line, offwhite, glasses} = COLORS;

export type RickkPose = {
  rShoulder: number; rElbow: number; lShoulder: number; lElbow: number;
  mouth: number; blink: number; bob: number; lookX: number;
};
export const IDLE: RickkPose = {rShoulder: -6, rElbow: -6, lShoulder: 6, lElbow: 6, mouth: 0, blink: 0, bob: 0, lookX: 0};

const Arm: React.FC<{px: number; py: number; shoulder: number; elbow: number; flip?: boolean}> = ({px, py, shoulder, elbow, flip}) => {
  const s = flip ? -1 : 1;
  return (
    <g transform={`translate(${px} ${py}) rotate(${shoulder})`}>
      {/* sleeve + upper arm */}
      <rect x={-30} y={-14} width={60} height={86} rx={28} fill={tee} stroke={line} strokeWidth={5} />
      <rect x={-22} y={50} width={44} height={70} rx={20} fill={skin} stroke={line} strokeWidth={5} />
      <g transform={`translate(0 112) rotate(${elbow})`}>
        <rect x={-21} y={-10} width={42} height={104} rx={20} fill={skin} stroke={line} strokeWidth={5} />
        <circle cx={0} cy={104} r={24} fill={skin} stroke={line} strokeWidth={5} />
        <path d={`M${-8 * s} 96 q${6 * s} 14 ${16 * s} 4`} stroke={skinShade} strokeWidth={4} fill="none" strokeLinecap="round" />
      </g>
    </g>
  );
};

export const Rickk: React.FC<{pose: RickkPose}> = ({pose}) => {
  const {rShoulder, rElbow, lShoulder, lElbow, mouth, blink, bob, lookX} = pose;
  const eyeH = 13 * (1 - blink) + 1.5;
  const mouthH = 4 + 22 * mouth;
  return (
    <g transform={`translate(0 ${bob})`}>
      {/* legs */}
      <g>
        <rect x={228} y={500} width={70} height={300} rx={30} fill={jogger} stroke={line} strokeWidth={5} />
        <rect x={302} y={500} width={70} height={300} rx={30} fill={jogger} stroke={line} strokeWidth={5} />
        <rect x={232} y={520} width={9} height={270} rx={4} fill={orange} />
        <rect x={359} y={520} width={9} height={270} rx={4} fill={orange} />
        <path d="M216 800 q-6 40 6 52 h82 q8 -30 -4 -52z" fill={offwhite} stroke={line} strokeWidth={5} />
        <path d="M384 800 q6 40 -6 52 h-82 q-8 -30 4 -52z" fill={offwhite} stroke={line} strokeWidth={5} />
        <rect x={222} y={836} width={88} height={14} rx={7} fill={orange} />
        <rect x={290} y={836} width={88} height={14} rx={7} fill={orange} />
      </g>
      {/* arms behind torso for left (screen left) */}
      <Arm px={196} py={318} shoulder={lShoulder} elbow={lElbow} />
      {/* torso */}
      <path d="M196 300 Q300 270 404 300 Q420 420 380 520 Q300 540 220 520 Q180 420 196 300Z" fill={tee} stroke={line} strokeWidth={5} />
      <path d="M232 330 Q300 350 368 330" stroke={teeShade} strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d="M256 280 Q300 310 344 280" fill={skin} stroke={line} strokeWidth={5} />
      {/* neck */}
      <rect x={268} y={236} width={64} height={54} rx={18} fill={skin} stroke={line} strokeWidth={5} />
      <Arm px={404} py={318} shoulder={rShoulder} elbow={rElbow} flip />
      {/* head */}
      <ellipse cx={222} cy={178} rx={13} ry={22} fill={skin} stroke={line} strokeWidth={5} />
      <ellipse cx={378} cy={178} rx={13} ry={22} fill={skin} stroke={line} strokeWidth={5} />
      <ellipse cx={300} cy={170} rx={80} ry={94} fill={skin} stroke={line} strokeWidth={5} />
      {/* hair, side-swept */}
      <path d="M216 150 Q212 70 292 62 Q380 58 386 150 Q372 106 330 100 Q282 98 250 118 Q226 130 216 150Z" fill={hair} stroke={line} strokeWidth={5} />
      <path d="M262 96 Q312 78 360 98" stroke="#3A3434" strokeWidth={5} fill="none" strokeLinecap="round" />
      {/* eyebrows */}
      <path d="M246 140 Q268 128 290 138" stroke={hair} strokeWidth={8} fill="none" strokeLinecap="round" />
      <path d="M310 138 Q332 128 354 140" stroke={hair} strokeWidth={8} fill="none" strokeLinecap="round" />
      {/* eyes */}
      <ellipse cx={268} cy={165} rx={15} ry={eyeH} fill="#fff" stroke={line} strokeWidth={3} />
      <ellipse cx={332} cy={165} rx={15} ry={eyeH} fill="#fff" stroke={line} strokeWidth={3} />
      <circle cx={268 + lookX} cy={165} r={Math.min(7, eyeH)} fill={line} />
      <circle cx={332 + lookX} cy={165} r={Math.min(7, eyeH)} fill={line} />
      {/* glasses: thin wire-rim hexagon-ish */}
      <path d="M236 150 L262 140 L290 148 L296 176 L276 196 L246 192 L234 172Z" fill="#9FE3EE" fillOpacity={0.12} stroke={glasses} strokeWidth={5} strokeLinejoin="round" />
      <path d="M364 150 L338 140 L310 148 L304 176 L324 196 L354 192 L366 172Z" fill="#9FE3EE" fillOpacity={0.12} stroke={glasses} strokeWidth={5} strokeLinejoin="round" />
      <path d="M296 160 Q300 154 304 160" stroke={glasses} strokeWidth={5} fill="none" />
      <path d="M234 160 L216 164 M366 160 L384 164" stroke={glasses} strokeWidth={5} strokeLinecap="round" />
      {/* nose */}
      <path d="M298 182 Q292 206 300 210 Q310 210 306 200" stroke={skinShade} strokeWidth={5} fill="none" strokeLinecap="round" />
      {/* mouth */}
      {mouth < 0.08 ? (
        <path d="M268 228 Q300 252 332 228" stroke={line} strokeWidth={6} fill="none" strokeLinecap="round" />
      ) : (
        <g>
          <path d={`M270 226 Q300 ${226 + mouthH + 14} 330 226 Q300 ${226 + 6} 270 226Z`} fill="#5A2427" stroke={line} strokeWidth={5} strokeLinejoin="round" />
          <path d="M280 228 Q300 234 320 228" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};
