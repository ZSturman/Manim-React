/**
 * ManimScene Stories
 * Test ManimScene component with different configurations
 * 
 * TODO: Add API documentation for ManimScene props
 * TODO: Add usage examples in docs tab
 */

import type { Meta, StoryObj } from '@storybook/react';
import { useRef, useEffect } from 'react';
import { ManimScene } from './ManimScene';
import { Circle } from '../../mobjects/geometry/Circle';
import { Rectangle } from '../../mobjects/geometry/Rectangle';
import { Text } from '../../mobjects/text/Text';
import { COLORS } from '../../core/constants';
import { create, moveTo, rotate } from '../../animations';
import type { MobjectHandle, SceneHandle } from '../../core/types';

const meta: Meta<typeof ManimScene> = {
  title: 'Components/Scene/ManimScene',
  component: ManimScene,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    width: {
      control: { type: 'range', min: 400, max: 1200, step: 50 },
      description: 'Canvas width in pixels',
    },
    height: {
      control: { type: 'range', min: 300, max: 800, step: 50 },
      description: 'Canvas height in pixels',
    },
    showControls: {
      control: 'boolean',
      description: 'Show playback controls',
    },
    backgroundColor: {
      control: 'color',
      description: 'Background color',
    },
    fps: {
      control: { type: 'range', min: 30, max: 120, step: 10 },
      description: 'Frames per second',
    },
  },
};

export default meta;
type Story = StoryObj<typeof ManimScene>;

/**
 * Basic scene with a single circle
 */
export const BasicScene: Story = {
  render: (args) => (
    <ManimScene
      width={args.width || 800}
      height={args.height || 450}
      showControls={args.showControls !== false}
      backgroundColor={args.backgroundColor}
    >
      <Circle
        radius={2}
        style={{ fillColor: COLORS.BLUE, strokeColor: COLORS.WHITE, strokeWidth: 2 }}
      />
    </ManimScene>
  ),
};

/**
 * Scene with multiple objects
 */
export const MultipleObjects: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <Circle radius={1} style={{ fillColor: COLORS.RED }} position={[-3, 0, 0]} />
      <Rectangle width={2} height={2} style={{ fillColor: COLORS.GREEN }} position={[0, 0, 0]} />
      <Circle radius={1} style={{ fillColor: COLORS.BLUE }} position={[3, 0, 0]} />
    </ManimScene>
  ),
};

/**
 * Scene with custom dimensions (wide)
 */
export const WideScene: Story = {
  render: () => (
    <ManimScene width={1000} height={400} showControls>
      <Text text="Wide Scene" fontSize={36} style={{ fillColor: COLORS.WHITE }} />
    </ManimScene>
  ),
};

/**
 * Scene with custom dimensions (tall)
 */
export const TallScene: Story = {
  render: () => (
    <ManimScene width={600} height={600} showControls>
      <Text text="Tall Scene" fontSize={36} style={{ fillColor: COLORS.WHITE }} />
    </ManimScene>
  ),
};

/**
 * Scene with custom background color
 */
export const CustomBackground: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls backgroundColor="#1a1a2e">
      <Circle
        radius={2}
        style={{ fillColor: COLORS.YELLOW, strokeColor: COLORS.WHITE, strokeWidth: 2 }}
      />
    </ManimScene>
  ),
};

/**
 * Scene without controls
 */
export const NoControls: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls={false}>
      <Circle
        radius={2}
        style={{ fillColor: COLORS.PURPLE, strokeColor: COLORS.WHITE, strokeWidth: 2 }}
      />
    </ManimScene>
  ),
};

/**
 * Scene with auto-play animation
 */
export const AutoPlayAnimation: Story = {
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
          style={{ fillColor: COLORS.GREEN, strokeColor: COLORS.WHITE, strokeWidth: 3 }}
        />
      </ManimScene>
    );
  },
};

/**
 * Scene with looping animation
 */
export const LoopingAnimation: Story = {
  render: () => {
    const sceneRef = useRef<SceneHandle>(null);
    const rectRef = useRef<MobjectHandle>(null);

    useEffect(() => {
      if (!rectRef.current) return;
      rotate(rectRef.current, Math.PI * 2, { duration: 3 });
    }, []);

    return (
      <ManimScene ref={sceneRef} width={800} height={450} showControls>
        <Rectangle
          ref={rectRef}
          width={2}
          height={2}
          style={{ fillColor: COLORS.ORANGE, strokeColor: COLORS.WHITE, strokeWidth: 2 }}
        />
      </ManimScene>
    );
  },
};

/**
 * Scene with complex animation sequence
 */
export const ComplexAnimation: Story = {
  render: () => {
    const sceneRef = useRef<SceneHandle>(null);
    const circle1Ref = useRef<MobjectHandle>(null);
    const circle2Ref = useRef<MobjectHandle>(null);

    useEffect(() => {
      if (!circle1Ref.current || !circle2Ref.current) return;
      
      // Run animations
      moveTo(circle1Ref.current, [2, 0, 0], { duration: 2 });
      moveTo(circle2Ref.current, [-2, 0, 0], { duration: 2 });
    }, []);

    return (
      <ManimScene ref={sceneRef} width={800} height={450} showControls>
        <Circle
          ref={circle1Ref}
          radius={1}
          style={{ fillColor: COLORS.PINK }}
          position={[-2, 0, 0]}
        />
        <Circle
          ref={circle2Ref}
          radius={1}
          style={{ fillColor: COLORS.TEAL }}
          position={[2, 0, 0]}
        />
      </ManimScene>
    );
  },
};

/**
 * Small scene
 */
export const SmallScene: Story = {
  render: () => (
    <ManimScene width={400} height={300} showControls>
      <Circle
        radius={1}
        style={{ fillColor: COLORS.MAROON, strokeColor: COLORS.WHITE, strokeWidth: 2 }}
      />
    </ManimScene>
  ),
};

/**
 * Large scene
 */
export const LargeScene: Story = {
  render: () => (
    <ManimScene width={1200} height={675} showControls>
      <Text text="Large Scene" fontSize={48} style={{ fillColor: COLORS.WHITE }} />
    </ManimScene>
  ),
};
