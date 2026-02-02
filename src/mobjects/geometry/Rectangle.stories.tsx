/**
 * Rectangle Stories
 * Test all Rectangle component variations
 * 
 * TODO: Add API documentation for Rectangle props
 * TODO: Add usage examples in docs tab
 */

import type { Meta, StoryObj } from '@storybook/react';
import React, { useRef, useEffect } from 'react';
import { Rectangle } from './Rectangle';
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

const meta: Meta<typeof Rectangle> = {
  title: 'Mobjects/Geometry/Rectangle',
  component: Rectangle,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    width: {
      control: { type: 'range', min: 0.5, max: 6, step: 0.1 },
      description: 'Rectangle width',
    },
    height: {
      control: { type: 'range', min: 0.5, max: 4, step: 0.1 },
      description: 'Rectangle height',
    },
    cornerRadius: {
      control: { type: 'range', min: 0, max: 1, step: 0.05 },
      description: 'Corner radius for rounded rectangles',
    },
    ...colorControls,
    ...strokeControls,
    ...opacityControls,
    ...positionControls,
  },
};

export default meta;
type Story = StoryObj<typeof Rectangle>;

/**
 * Basic rectangle with default styling
 */
export const Basic: Story = {
  render: (args) => (
    <ManimScene width={800} height={450} showControls>
      <Rectangle
        width={args.width || 3}
        height={args.height || 2}
        style={{ fillColor: COLORS.BLUE, strokeColor: COLORS.WHITE, strokeWidth: 2 }}
        cornerRadius={args.cornerRadius}
        position={args.position}
      />
    </ManimScene>
  ),
};

/**
 * Filled rectangle without border
 */
export const Filled: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <Rectangle
        width={4}
        height={2.5}
        style={{ fillColor: COLORS.TEAL, strokeColor: 'none' }}
      />
    </ManimScene>
  ),
};

/**
 * Outlined rectangle (no fill)
 */
export const Outlined: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <Rectangle
        width={4}
        height={2.5}
        style={{ fillColor: 'none', strokeColor: COLORS.YELLOW, strokeWidth: 3 }}
      />
    </ManimScene>
  ),
};

/**
 * Rounded rectangle
 */
export const Rounded: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <Rectangle
        width={3.5}
        height={2}
        style={{ fillColor: COLORS.PURPLE, strokeColor: COLORS.WHITE, strokeWidth: 2 }}
        cornerRadius={0.3}
      />
    </ManimScene>
  ),
};

/**
 * Square (equal width and height)
 */
export const Square: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <Rectangle
        width={2.5}
        height={2.5}
        style={{ fillColor: COLORS.RED, strokeColor: COLORS.WHITE, strokeWidth: 2 }}
      />
    </ManimScene>
  ),
};

/**
 * Wide rectangle (landscape)
 */
export const Wide: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <Rectangle
        width={5}
        height={1.5}
        style={{ fillColor: COLORS.GREEN, strokeColor: COLORS.WHITE, strokeWidth: 2 }}
      />
    </ManimScene>
  ),
};

/**
 * Tall rectangle (portrait)
 */
export const Tall: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <Rectangle
        width={1.5}
        height={3}
        style={{ fillColor: COLORS.ORANGE, strokeColor: COLORS.WHITE, strokeWidth: 2 }}
      />
    </ManimScene>
  ),
};

/**
 * Rectangle with creation animation
 */
export const WithCreateAnimation: Story = {
  render: () => {
    const sceneRef = useRef<SceneHandle>(null);
    const rectRef = useRef<MobjectHandle>(null);

    useEffect(() => {
      if (!rectRef.current) return;
      create(rectRef.current, { duration: 2 });
    }, []);

    return (
      <ManimScene ref={sceneRef} width={800} height={450} showControls>
        <Rectangle
          ref={rectRef}
          width={4}
          height={2.5}
          style={{ fillColor: COLORS.BLUE, strokeColor: COLORS.WHITE, strokeWidth: 3 }}
        />
      </ManimScene>
    );
  },
};

/**
 * Rotating rectangle
 */
export const Rotating: Story = {
  render: () => {
    const sceneRef = useRef<SceneHandle>(null);
    const rectRef = useRef<MobjectHandle>(null);

    useEffect(() => {
      if (!rectRef.current) return;
      rotate(rectRef.current, Math.PI * 2, { 
        duration: 4,
        loop: true 
      });
    }, []);

    return (
      <ManimScene ref={sceneRef} width={800} height={450} showControls>
        <Rectangle
          ref={rectRef}
          width={3}
          height={2}
          style={{ fillColor: COLORS.GOLD, strokeColor: COLORS.WHITE, strokeWidth: 2 }}
          cornerRadius={0.2}
        />
      </ManimScene>
    );
  },
};
