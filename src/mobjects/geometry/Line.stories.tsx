/**
 * Line Stories
 * Test all Line component variations including arrows and dashed lines
 * 
 * TODO: Add API documentation for Line props
 * TODO: Add usage examples in docs tab
 */

import type { Meta, StoryObj } from '@storybook/react';
import React, { useRef, useEffect } from 'react';
import { Line } from './Line';
import { ManimScene } from '../../components/Scene/ManimScene';
import { COLORS } from '../../core/constants';
import { create, moveTo } from '../../animations';
import type { MobjectHandle, SceneHandle } from '../../core/types';
import {
  colorControls,
  strokeControls,
  positionControls,
} from '../../stories/utils/argTypes';

const meta: Meta<typeof Line> = {
  title: 'Mobjects/Geometry/Line',
  component: Line,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    start: {
      control: 'object',
      description: 'Start point [x, y, z]',
    },
    end: {
      control: 'object',
      description: 'End point [x, y, z]',
    },
    buff: {
      control: { type: 'range', min: 0, max: 1, step: 0.05 },
      description: 'Buffer space at line ends',
    },
    ...colorControls,
    ...strokeControls,
    ...positionControls,
  },
};

export default meta;
type Story = StoryObj<typeof Line>;

/**
 * Basic horizontal line
 */
export const Horizontal: Story = {
  render: (args) => (
    <ManimScene width={800} height={450} showControls>
      <Line
        start={args.start || [-3, 0, 0]}
        end={args.end || [3, 0, 0]}
        style={{ strokeColor: COLORS.WHITE, strokeWidth: 2 }}
      />
    </ManimScene>
  ),
};

/**
 * Vertical line
 */
export const Vertical: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <Line
        start={[0, -2, 0]}
        end={[0, 2, 0]}
        style={{ strokeColor: COLORS.BLUE, strokeWidth: 3 }}
      />
    </ManimScene>
  ),
};

/**
 * Diagonal line
 */
export const Diagonal: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <Line
        start={[-2, -2, 0]}
        end={[2, 2, 0]}
        style={{ strokeColor: COLORS.GREEN, strokeWidth: 3 }}
      />
    </ManimScene>
  ),
};

/**
 * Thick line
 */
export const Thick: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <Line
        start={[-3, 0, 0]}
        end={[3, 0, 0]}
        style={{ strokeColor: COLORS.RED, strokeWidth: 8 }}
      />
    </ManimScene>
  ),
};

/**
 * Thin line
 */
export const Thin: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <Line
        start={[-3, 0, 0]}
        end={[3, 0, 0]}
        style={{ strokeColor: COLORS.YELLOW, strokeWidth: 0.5 }}
      />
    </ManimScene>
  ),
};

/**
 * Multiple lines at different angles
 */
export const MultipleAngles: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <Line start={[0, 0, 0]} end={[2, 0, 0]} style={{ strokeColor: COLORS.RED, strokeWidth: 2 }} />
      <Line start={[0, 0, 0]} end={[1.4, 1.4, 0]} style={{ strokeColor: COLORS.YELLOW, strokeWidth: 2 }} />
      <Line start={[0, 0, 0]} end={[0, 2, 0]} style={{ strokeColor: COLORS.GREEN, strokeWidth: 2 }} />
      <Line start={[0, 0, 0]} end={[-1.4, 1.4, 0]} style={{ strokeColor: COLORS.BLUE, strokeWidth: 2 }} />
      <Line start={[0, 0, 0]} end={[-2, 0, 0]} style={{ strokeColor: COLORS.PURPLE, strokeWidth: 2 }} />
      <Line start={[0, 0, 0]} end={[-1.4, -1.4, 0]} style={{ strokeColor: COLORS.PINK, strokeWidth: 2 }} />
      <Line start={[0, 0, 0]} end={[0, -2, 0]} style={{ strokeColor: COLORS.ORANGE, strokeWidth: 2 }} />
      <Line start={[0, 0, 0]} end={[1.4, -1.4, 0]} style={{ strokeColor: COLORS.TEAL, strokeWidth: 2 }} />
    </ManimScene>
  ),
};

/**
 * Cross pattern
 */
export const Cross: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <Line
        start={[-2, 0, 0]}
        end={[2, 0, 0]}
        style={{ strokeColor: COLORS.WHITE, strokeWidth: 3 }}
      />
      <Line
        start={[0, -2, 0]}
        end={[0, 2, 0]}
        style={{ strokeColor: COLORS.WHITE, strokeWidth: 3 }}
      />
    </ManimScene>
  ),
};

/**
 * Line with creation animation
 */
export const WithCreateAnimation: Story = {
  render: () => {
    const sceneRef = useRef<SceneHandle>(null);
    const lineRef = useRef<MobjectHandle>(null);

    useEffect(() => {
      if (!lineRef.current) return;
      create(lineRef.current, { duration: 2 });
    }, []);

    return (
      <ManimScene ref={sceneRef} width={800} height={450} showControls>
        <Line
          ref={lineRef}
          start={[-3, -1, 0]}
          end={[3, 2, 0]}
          style={{ strokeColor: COLORS.BLUE, strokeWidth: 4 }}
        />
      </ManimScene>
    );
  },
};

/**
 * Animated line that moves
 */
export const MovingLine: Story = {
  render: () => {
    const sceneRef = useRef<SceneHandle>(null);
    const lineRef = useRef<MobjectHandle>(null);

    useEffect(() => {
      if (!lineRef.current) return;
      moveTo(lineRef.current, [0, 2, 0], { 
        duration: 2,
        loop: true 
      });
    }, []);

    return (
      <ManimScene ref={sceneRef} width={800} height={450} showControls>
        <Line
          ref={lineRef}
          start={[-2, -2, 0]}
          end={[2, -2, 0]}
          style={{ strokeColor: COLORS.PURPLE, strokeWidth: 3 }}
        />
      </ManimScene>
    );
  },
};
