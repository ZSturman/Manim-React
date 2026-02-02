/**
 * Circle Stories
 * Test all Circle component variations
 * 
 * TODO: Add API documentation for Circle props
 * TODO: Add usage examples in docs tab
 */

import type { Meta, StoryObj } from '@storybook/react';
import React, { useRef, useEffect } from 'react';
import { Circle } from './Circle';
import { ManimScene } from '../../components/Scene/ManimScene';
import { COLORS } from '../../core/constants';
import { create, fadeIn, rotate } from '../../animations';
import type { MobjectHandle, SceneHandle } from '../../core/types';
import {
  colorControls,
  strokeControls,
  opacityControls,
  positionControls,
} from '../../stories/utils/argTypes';

const meta: Meta<typeof Circle> = {
  title: 'Mobjects/Geometry/Circle',
  component: Circle,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    radius: {
      control: { type: 'range', min: 0.5, max: 3, step: 0.1 },
      description: 'Circle radius',
    },
    ...colorControls,
    ...strokeControls,
    ...opacityControls,
    ...positionControls,
  },
};

export default meta;
type Story = StoryObj<typeof Circle>;

/**
 * Basic circle with default styling
 */
export const Basic: Story = {
  render: (args) => (
    <ManimScene width={800} height={450} showControls>
      <Circle
        radius={args.radius || 1}
        style={{ 
          fillColor: COLORS.BLUE, 
          strokeColor: COLORS.WHITE, 
          strokeWidth: 2 
        }}
        position={args.position}
      />
    </ManimScene>
  ),
};

/**
 * Filled circle without border
 */
export const Filled: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <Circle
        radius={1.5}
        style={{ fillColor: COLORS.PURPLE, strokeColor: 'none' }}
      />
    </ManimScene>
  ),
};

/**
 * Outlined circle (no fill)
 */
export const Outlined: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <Circle
        radius={1.5}
        style={{ fillColor: 'none', strokeColor: COLORS.YELLOW, strokeWidth: 3 }}
      />
    </ManimScene>
  ),
};

/**
 * Arc - partial circle
 */
export const Arc: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <Circle
        radius={2}
        startAngle={0}
        endAngle={Math.PI}
        style={{ fillColor: 'none', strokeColor: COLORS.GREEN, strokeWidth: 4 }}
      />
    </ManimScene>
  ),
};

/**
 * Multiple circles with different colors
 */
export const MultipleCircles: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <Circle radius={1} style={{ fillColor: COLORS.RED }} position={[-3, 0, 0]} />
      <Circle radius={1} style={{ fillColor: COLORS.GREEN }} position={[0, 0, 0]} />
      <Circle radius={1} style={{ fillColor: COLORS.BLUE }} position={[3, 0, 0]} />
    </ManimScene>
  ),
};

/**
 * Circle with creation animation
 */
export const WithCreateAnimation: Story = {
  render: () => {
    const sceneRef = useRef<SceneHandle>(null);
    const circleRef = useRef<MobjectHandle>(null);

    useEffect(() => {
      if (!circleRef.current) return;
      create(circleRef.current, { duration: 2 });
    }, []);

    return (
      <ManimScene ref={sceneRef} width={800} height={450} showControls>
        <Circle
          ref={circleRef}
          radius={2}
          style={{ fillColor: COLORS.BLUE, strokeColor: COLORS.WHITE, strokeWidth: 3 }}
        />
      </ManimScene>
    );
  },
};

/**
 * Circle with fade in animation
 */
export const WithFadeInAnimation: Story = {
  render: () => {
    const sceneRef = useRef<SceneHandle>(null);
    const circleRef = useRef<MobjectHandle>(null);

    useEffect(() => {
      if (!circleRef.current) return;
      fadeIn(circleRef.current, { duration: 1.5 });
    }, []);

    return (
      <ManimScene ref={sceneRef} width={800} height={450} showControls>
        <Circle
          ref={circleRef}
          radius={1.5}
          style={{ fillColor: COLORS.PURPLE }}
          opacity={0}
        />
      </ManimScene>
    );
  },
};

/**
 * Rotating circle
 */
export const Rotating: Story = {
  render: () => {
    const sceneRef = useRef<SceneHandle>(null);
    const circleRef = useRef<MobjectHandle>(null);

    useEffect(() => {
      if (!circleRef.current) return;
      rotate(circleRef.current, Math.PI * 2, { 
        duration: 3,
        loop: true 
      });
    }, []);

    return (
      <ManimScene ref={sceneRef} width={800} height={450} showControls>
        <Circle
          ref={circleRef}
          radius={1.5}
          style={{ fillColor: COLORS.GOLD, strokeColor: COLORS.WHITE, strokeWidth: 2 }}
          startAngle={0}
          endAngle={Math.PI * 1.5}
        />
      </ManimScene>
    );
  },
};
