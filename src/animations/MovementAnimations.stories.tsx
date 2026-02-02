/**
 * Movement Animations Stories
 * Test moveTo, shift, and path animations
 * 
 * TODO: Add API documentation for movement animation functions
 * TODO: Add usage examples in docs tab
 */

import type { Meta, StoryObj } from '@storybook/react';
import { useRef, useEffect } from 'react';
import { Circle } from '../mobjects/geometry/Circle';
import { Rectangle } from '../mobjects/geometry/Rectangle';
import { ManimScene } from '../components/Scene/ManimScene';
import { COLORS, UP, DOWN, LEFT, RIGHT } from '../core/constants';
import { 
  moveTo, 
  shift,
} from '.';
import type { MobjectHandle, SceneHandle } from '../core/types';

const meta: Meta = {
  title: 'Animations/Movement',
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

/**
 * Move to absolute position
 */
export const MoveToPosition: Story = {
  render: () => {
    const sceneRef = useRef<SceneHandle>(null);
    const circleRef = useRef<MobjectHandle>(null);

    useEffect(() => {
      if (!circleRef.current) return;
      moveTo(circleRef.current, [3, 2, 0], { duration: 2 });
    }, []);

    return (
      <ManimScene ref={sceneRef} width={800} height={450} showControls>
        <Circle
          ref={circleRef}
          radius={1}
          style={{ fillColor: COLORS.BLUE, strokeColor: COLORS.WHITE, strokeWidth: 2 }}
          position={[-3, -2, 0]}
        />
      </ManimScene>
    );
  },
};

/**
 * Move to center
 */
export const MoveToCenter: Story = {
  render: () => {
    const sceneRef = useRef<SceneHandle>(null);
    const circleRef = useRef<MobjectHandle>(null);

    useEffect(() => {
      if (!circleRef.current) return;
      moveTo(circleRef.current, [0, 0, 0], { duration: 2 });
    }, []);

    return (
      <ManimScene ref={sceneRef} width={800} height={450} showControls>
        <Circle
          ref={circleRef}
          radius={1}
          style={{ fillColor: COLORS.GREEN, strokeColor: COLORS.WHITE, strokeWidth: 2 }}
          position={[-4, 2, 0]}
        />
      </ManimScene>
    );
  },
};

/**
 * Shift up
 */
export const ShiftUp: Story = {
  render: () => {
    const sceneRef = useRef<SceneHandle>(null);
    const rectRef = useRef<MobjectHandle>(null);

    useEffect(() => {
      if (!rectRef.current) return;
      shift(rectRef.current, [...UP] as [number, number, number], { duration: 2 });
    }, []);

    return (
      <ManimScene ref={sceneRef} width={800} height={450} showControls>
        <Rectangle
          ref={rectRef}
          width={2}
          height={1.5}
          style={{ fillColor: COLORS.PURPLE, strokeColor: COLORS.WHITE, strokeWidth: 2 }}
          position={[0, -2, 0]}
        />
      </ManimScene>
    );
  },
};

/**
 * Shift down
 */
export const ShiftDown: Story = {
  render: () => {
    const sceneRef = useRef<SceneHandle>(null);
    const rectRef = useRef<MobjectHandle>(null);

    useEffect(() => {
      if (!rectRef.current) return;
      shift(rectRef.current, [...DOWN] as [number, number, number], { duration: 2 });
    }, []);

    return (
      <ManimScene ref={sceneRef} width={800} height={450} showControls>
        <Rectangle
          ref={rectRef}
          width={2}
          height={1.5}
          style={{ fillColor: COLORS.YELLOW, strokeColor: COLORS.WHITE, strokeWidth: 2 }}
          position={[0, 2, 0]}
        />
      </ManimScene>
    );
  },
};

/**
 * Shift left
 */
export const ShiftLeft: Story = {
  render: () => {
    const sceneRef = useRef<SceneHandle>(null);
    const rectRef = useRef<MobjectHandle>(null);

    useEffect(() => {
      if (!rectRef.current) return;
      shift(rectRef.current, [...LEFT] as [number, number, number], { duration: 2 });
    }, []);

    return (
      <ManimScene ref={sceneRef} width={800} height={450} showControls>
        <Rectangle
          ref={rectRef}
          width={2}
          height={1.5}
          style={{ fillColor: COLORS.RED, strokeColor: COLORS.WHITE, strokeWidth: 2 }}
          position={[3, 0, 0]}
        />
      </ManimScene>
    );
  },
};

/**
 * Shift right
 */
export const ShiftRight: Story = {
  render: () => {
    const sceneRef = useRef<SceneHandle>(null);
    const rectRef = useRef<MobjectHandle>(null);

    useEffect(() => {
      if (!rectRef.current) return;
      shift(rectRef.current, [...RIGHT] as [number, number, number], { duration: 2 });
    }, []);

    return (
      <ManimScene ref={sceneRef} width={800} height={450} showControls>
        <Rectangle
          ref={rectRef}
          width={2}
          height={1.5}
          style={{ fillColor: COLORS.TEAL, strokeColor: COLORS.WHITE, strokeWidth: 2 }}
          position={[-3, 0, 0]}
        />
      </ManimScene>
    );
  },
};

/**
 * Fast movement (0.5s)
 */
export const FastMove: Story = {
  render: () => {
    const sceneRef = useRef<SceneHandle>(null);
    const circleRef = useRef<MobjectHandle>(null);

    useEffect(() => {
      if (!circleRef.current) return;
      moveTo(circleRef.current, [3, 0, 0], { duration: 0.5 });
    }, []);

    return (
      <ManimScene ref={sceneRef} width={800} height={450} showControls>
        <Circle
          ref={circleRef}
          radius={1}
          style={{ fillColor: COLORS.ORANGE, strokeColor: COLORS.WHITE, strokeWidth: 2 }}
          position={[-3, 0, 0]}
        />
      </ManimScene>
    );
  },
};

/**
 * Slow movement (4s)
 */
export const SlowMove: Story = {
  render: () => {
    const sceneRef = useRef<SceneHandle>(null);
    const circleRef = useRef<MobjectHandle>(null);

    useEffect(() => {
      if (!circleRef.current) return;
      moveTo(circleRef.current, [3, 0, 0], { duration: 4 });
    }, []);

    return (
      <ManimScene ref={sceneRef} width={800} height={450} showControls>
        <Circle
          ref={circleRef}
          radius={1}
          style={{ fillColor: COLORS.PINK, strokeColor: COLORS.WHITE, strokeWidth: 2 }}
          position={[-3, 0, 0]}
        />
      </ManimScene>
    );
  },
};

/**
 * Diagonal movement
 */
export const DiagonalMove: Story = {
  render: () => {
    const sceneRef = useRef<SceneHandle>(null);
    const circleRef = useRef<MobjectHandle>(null);

    useEffect(() => {
      if (!circleRef.current) return;
      moveTo(circleRef.current, [3, 2, 0], { duration: 2 });
    }, []);

    return (
      <ManimScene ref={sceneRef} width={800} height={450} showControls>
        <Circle
          ref={circleRef}
          radius={1}
          style={{ fillColor: COLORS.GOLD, strokeColor: COLORS.WHITE, strokeWidth: 2 }}
          position={[-3, -2, 0]}
        />
      </ManimScene>
    );
  },
};

/**
 * Circular path (multiple movements)
 */
export const CircularPath: Story = {
  render: () => {
    const sceneRef = useRef<SceneHandle>(null);
    const circleRef = useRef<MobjectHandle>(null);

    useEffect(() => {
      if (!circleRef.current) return;

      const radius = 2;
      const ref = circleRef.current;
      
      // Chain movements with delays
      moveTo(ref, [radius, 0, 0], { duration: 0.5 });
      setTimeout(() => moveTo(ref, [0, radius, 0], { duration: 0.5 }), 500);
      setTimeout(() => moveTo(ref, [-radius, 0, 0], { duration: 0.5 }), 1000);
      setTimeout(() => moveTo(ref, [0, -radius, 0], { duration: 0.5 }), 1500);
      setTimeout(() => moveTo(ref, [radius, 0, 0], { duration: 0.5 }), 2000);
    }, []);

    return (
      <ManimScene ref={sceneRef} width={800} height={450} showControls>
        <Circle
          ref={circleRef}
          radius={0.5}
          style={{ fillColor: COLORS.MAROON, strokeColor: COLORS.WHITE, strokeWidth: 2 }}
          position={[2, 0, 0]}
        />
      </ManimScene>
    );
  },
};
