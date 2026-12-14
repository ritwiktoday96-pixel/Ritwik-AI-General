import React from 'react';
import {Composition} from 'remotion';
import {JointTest} from './JointTest';
import {RickkTest} from './RickkTest';
import {Animatic, TOTAL, FPS} from './Animatic';
export const Root: React.FC = () => (
  <>
    <Composition id="JointTest" component={JointTest} durationInFrames={300} fps={30} width={1920} height={1080} />
    <Composition id="RickkTest" component={RickkTest} durationInFrames={210} fps={30} width={1920} height={1080} />
    <Composition id="Animatic" component={Animatic} durationInFrames={TOTAL} fps={FPS} width={960} height={540} />
  </>
);
