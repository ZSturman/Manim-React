import React, { useEffect, useRef } from 'react';
import type { Meta, StoryObj } from '@storybook/react';

import {
  ManimScene,
  Circle,
  MathTex,
  create,
  fadeIn,
  COLORS,
  type SceneHandle,
  type MobjectHandle,
} from '../index';

const meta: Meta = {
  title: 'Smoke/ManimScene',
};
export default meta;

export const Basic: StoryObj = {
  render: () => <Smoke />,
};

function Smoke() {
  const sceneRef = useRef<SceneHandle>(null);
  const circleRef = useRef<MobjectHandle>(null);
  const eqRef = useRef<MobjectHandle>(null);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene || !circleRef.current || !eqRef.current) return;

    scene.play([
      create(circleRef.current, { duration: 1 }),
      fadeIn(eqRef.current, { duration: 1 }),
    ]);
  }, []);

  return (
    <div style={{ padding: 24 }}>
      <ManimScene ref={sceneRef} showControls width={800} height={450}>
        <Circle
          ref={circleRef}
          radius={1}
          fill={COLORS.BLUE}
          stroke={COLORS.WHITE}
          position={[-2, 0, 0]}
        />
        <MathTex
          ref={eqRef}
          tex="e^{i\\pi} + 1 = 0"
          color={COLORS.WHITE}
          position={[2, 0, 0]}
        />
      </ManimScene>
    </div>
  );
}