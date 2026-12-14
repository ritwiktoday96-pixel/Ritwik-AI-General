import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, interpolate, useCurrentFrame, Easing} from 'remotion';
import {Rickk, IDLE, RickkPose} from './Rickk';
import {JointFig} from './JointFig';
import scenes from './scenes.json';
import voDur from './vo-durations.json';

export const FPS = 24;
const WPS = 2.5; // words per second, placeholder until real voice exists
const PAD = 0.8;
export const durations = scenes.map((s, i) => Math.round(((voDur as number[])[i] ?? s.words / WPS) * FPS + PAD * FPS));
export const TOTAL = durations.reduce((a, b) => a + b, 0);
const ease = Easing.inOut(Easing.cubic);
const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};

const CARDS: (string[] | null)[] = [
  ['It depends.'],
  ['Torso. Shins. Depth.'],
  ['More upright: more knee.', 'More lean: more hip.'],
  ['More shin tilt:', 'more knee work.'],
  ['Out of hip range:', 'hips tuck under.'],
  ['How upright?', 'How far forward are my shins?', 'Where do my hips tuck?'],
  ['One review.', 'Not the final word.'],
  ['Move well.', 'Hurt less.'],
];

const Bg: React.FC = () => (
  <>
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 40%, #0F3B4A 0%, #08202B 100%)'}} />
    <svg width="100%" height="100%" viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
      {Array.from({length: 24}).map((_, i) => <line key={'v' + i} x1={i * 80} y1={0} x2={i * 80} y2={1080} stroke="#5FD0E0" strokeOpacity={0.07} />)}
      {Array.from({length: 14}).map((_, i) => <line key={'h' + i} x1={0} y1={i * 80} x2={1920} y2={i * 80} stroke="#5FD0E0" strokeOpacity={0.07} />)}
    </svg>
  </>
);

const Caption: React.FC<{text: string; dur: number}> = ({text, dur}) => {
  const f = useCurrentFrame();
  const words = text.split(' ');
  const active = Math.min(words.length - 1, Math.floor(interpolate(f, [0.3 * FPS, dur - 0.5 * FPS], [0, words.length], clamp)));
  const lo = Math.max(0, active - 1), hi = Math.min(words.length, active + 2);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 60, textAlign: 'center', fontFamily: 'Helvetica, Arial, sans-serif', fontWeight: 800, fontSize: 40, color: '#fff', WebkitTextStroke: '1.5px #111', textShadow: '0 2px 0 #111', padding: '0 40px'}}>
      {words.slice(lo, hi).map((w, i) => (
        <span key={lo + i} style={{color: lo + i === active ? '#FFB27A' : '#fff', margin: '0 8px'}}>{w}</span>
      ))}
    </div>
  );
};

const Card: React.FC<{lines: string[]; x: number; y: number}> = ({lines, x, y}) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [6, 18], [0, 1], clamp);
  return (
    <div style={{position: 'absolute', left: x / 2, top: y / 2, width: 380, opacity: o, transform: `translateY(${(1 - o) * 10}px)`, fontFamily: 'Helvetica, Arial, sans-serif', fontWeight: 800, fontSize: 37, lineHeight: 1.08, color: '#fff', WebkitTextStroke: '1.5px #111', textShadow: '0 2px 0 #111'}}>
      {lines.map((l, i) => <div key={i}>{l}</div>)}
    </div>
  );
};

const RickkAt: React.FC<{pose: RickkPose; cx: number; top: number; s: number; phone?: boolean}> = ({pose, cx, top, s, phone}) => (
  <g transform={`translate(${cx - 300 * s} ${top}) scale(${s})`}>
    <Rickk pose={pose} />
    {phone && <g transform={`translate(360 ${300 + pose.bob}) rotate(-12)`}><rect x={-22} y={-40} width={44} height={80} rx={8} fill="#111" stroke="#9FE3EE" strokeWidth={4} /><rect x={-16} y={-32} width={32} height={60} rx={4} fill="#0F3B4A" /></g>}
  </g>
);

const Scene: React.FC<{i: number}> = ({i}) => {
  const f = useCurrentFrame();
  const dur = durations[i];
  const p = interpolate(f, [0, dur], [0, 1], clamp);
  const talk = (f > 0.3 * FPS && f < dur - 0.5 * FPS) ? Math.abs(Math.sin(f * 0.6)) : 0;
  const blink = f % 72 > 67 ? 1 : 0;
  const bob = Math.sin(f / 12) * 4;
  const base: RickkPose = {...IDLE, mouth: talk, blink, bob};
  const card = CARDS[i];
  const small: RickkPose = {...base, lShoulder: 6 + Math.sin(f / 9) * 3};
  let body: React.ReactNode = null;
  if (i === 0) {
    const wave = f < 2.5 * FPS;
    body = <>
      <svg width="100%" height="100%" viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
        <RickkAt pose={{...base, rShoulder: wave ? -150 + Math.sin(f / 3) * 4 : -6, rElbow: wave ? Math.sin(f / 2.2) * 28 : -6}} cx={620} top={70} s={0.85} />
        <JointFig shin={22} thigh={78} lean={interpolate(p, [0, 0.5, 1], [6, 6, 40])} kneeGlow={0.6} hipGlow={0.6} ankleGlow={0.2} x={1250} y={760} scale={0.8} />
        <JointFig shin={22} thigh={78} lean={6} kneeGlow={0.6} hipGlow={0.2} ankleGlow={0.2} x={1550} y={760} scale={0.0} />
      </svg>
      {card && <Card lines={card} x={1180} y={140} />}
    </>;
  } else if (i >= 1 && i <= 4) {
    let shin = 22, thigh = 78, lean = 10, kg = 0.5, hg = 0.5, ag = 0.2, tuck = 0, wedge = 0;
    if (i === 1) {
      thigh = interpolate(p, [0, 0.5, 1], [10, 78, 78], {easing: ease, ...clamp});
      ag = interpolate(p, [0.1, 0.3, 0.45], [0, 1, 0.2], clamp); kg = interpolate(p, [0.35, 0.55, 0.7], [0.2, 1, 0.2], clamp); hg = interpolate(p, [0.65, 0.85], [0.2, 1], clamp);
    } else if (i === 2) {
      lean = interpolate(p, [0, 0.3, 0.6, 1], [6, 6, 44, 44], {easing: ease, ...clamp});
      kg = interpolate(lean, [6, 44], [1, 0.25]); hg = interpolate(lean, [6, 44], [0.25, 1]);
    } else if (i === 3) {
      shin = interpolate(p, [0, 0.7], [4, 34], {easing: ease, ...clamp}); lean = 14;
      kg = interpolate(shin, [4, 34], [0.25, 1]); hg = 0.3; wedge = interpolate(p, [0.6, 0.8], [0, 1], clamp);
      if (wedge > 0) shin = shin + 4 * wedge;
    } else {
      thigh = interpolate(p, [0, 0.55, 1], [60, 92, 105], {easing: ease, ...clamp});
      tuck = interpolate(p, [0.55, 0.8], [0, 1], clamp); hg = 1; kg = 0.3; lean = 18 + 10 * tuck;
    }
    body = <>
      <svg width="100%" height="100%" viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
        <JointFig shin={shin} thigh={thigh} lean={lean} kneeGlow={kg} hipGlow={hg} ankleGlow={ag} tuck={tuck} wedge={wedge} x={640} y={900} />
        <RickkAt pose={small} cx={1620} top={560} s={0.5} />
      </svg>
      {card && <Card lines={card} x={1020} y={190} />}
    </>;
  } else if (i === 5) {
    body = <>
      <svg width="100%" height="100%" viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
        <RickkAt pose={{...base, rShoulder: -20, rElbow: 160, lShoulder: 6}} cx={560} top={70} s={0.85} phone />
      </svg>
      {card && <Card lines={card.slice(0, Math.max(1, Math.min(3, 1 + Math.floor(p * 3.2))))} x={1020} y={260} />}
    </>;
  } else if (i === 6) {
    body = <>
      <svg width="100%" height="100%" viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
        <RickkAt pose={base} cx={620} top={70} s={0.85} />
      </svg>
      {card && <Card lines={card} x={1120} y={300} />}
      <div style={{position: 'absolute', left: 0, right: 0, top: 24, textAlign: 'center', fontFamily: 'Helvetica, Arial, sans-serif', fontSize: 26, color: '#9FE3EE'}}>Education only. Not medical advice.</div>
    </>;
  } else {
    const wave = f > 3.5 * FPS;
    body = <>
      <svg width="100%" height="100%" viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
        <RickkAt pose={{...base, rShoulder: wave ? -150 + Math.sin(f / 3) * 4 : -6, rElbow: wave ? Math.sin(f / 2.2) * 28 : -6}} cx={620} top={70} s={0.85} />
        <JointFig shin={4} thigh={4} lean={4} kneeGlow={0.3} hipGlow={0.3} ankleGlow={0.3} x={1500} y={880} scale={0.75} />
      </svg>
      {card && <div style={{opacity: interpolate(f, [2 * FPS, 2.6 * FPS], [0, 1], clamp)}}><Card lines={card} x={1050} y={160} /></div>}
    </>;
  }
  return (
    <AbsoluteFill>
      <Bg />
      {body}
      <Caption text={scenes[i].text} dur={dur} />
    </AbsoluteFill>
  );
};

export const Animatic: React.FC = () => {
  let start = 0;
  return (
    <AbsoluteFill>
      {durations.map((d, i) => {
        const s = start; start += d;
        return <Sequence key={i} from={s} durationInFrames={d}><Scene i={i} /><Audio src={staticFile(`vo/s${i}.wav`)} startFrom={0} /></Sequence>;
      })}
    </AbsoluteFill>
  );
};
