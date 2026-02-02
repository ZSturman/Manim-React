/**
 * Creation Animations Stories
 * Test create, uncreate, write, and drawing animations
 * 
 * TODO: Add API documentation for creation animation functions
 * TODO: Add usage examples in docs tab
 */

import type { Meta, StoryObj } from '@storybook/react';
import { useRef, useEffect } from 'react';
import { Circle } from '../mobjects/geometry/Circle';
import { Rectangle } from '../mobjects/geometry/Rectangle';
import { MathTex } from '../mobjects/text/MathTex';
import { Text } from '../mobjects/text/Text';
import { ManimScene } from '../components/Scene/ManimScene';
import { COLORS } from '../core/constants';
import { 
  create, 
  uncreate, 
  write,
  drawBorderThenFill,
} from '.';
import type { MobjectHandle, SceneHandle } from '../core/types';

const meta: Meta = {
  title: 'Animations/Creation',
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

/**
 * Create animation - draws a circle
 */
export const CreateCircle: Story = {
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
 * Create animation - draws a rectangle
 */
export const CreateRectangle: Story = {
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
          style={{ fillColor: COLORS.GREEN, strokeColor: COLORS.WHITE, strokeWidth: 3 }}
        />
      </ManimScene>
    );
  },
};

/**
 * Uncreate animation - reverse of create
 */
export const UncreateCircle: Story = {
  render: () => {
    const sceneRef = useRef<SceneHandle>(null);
    const circleRef = useRef<MobjectHandle>(null);

    useEffect(() => {
      if (!circleRef.current) return;
      uncreate(circleRef.current, { duration: 2 });
    }, []);

    return (
      <ManimScene ref={sceneRef} width={800} height={450} showControls>
        <Circle
          ref={circleRef}
          radius={2}
          style={{ fillColor: COLORS.RED, strokeColor: COLORS.WHITE, strokeWidth: 3 }}
        />
      </ManimScene>
    );
  },
};

/**
 * Write animation - for text
 */
export const WriteText: Story = {
  render: () => {
    const sceneRef = useRef<SceneHandle>(null);
    const textRef = useRef<MobjectHandle>(null);

    useEffect(() => {
      if (!textRef.current) return;
      write(textRef.current, { duration: 2 });
    }, []);

    return (
      <ManimScene ref={sceneRef} width={800} height={450} showControls>
        <Text
          ref={textRef}
          text="Hello, Manim!"
          fontSize={48}
          style={{ fillColor: COLORS.WHITE }}
        />
      </ManimScene>
    );
  },
};

/**
 * Write animation - for math equation
 */
export const WriteMath: Story = {
  render: () => {
    const sceneRef = useRef<SceneHandle>(null);
    const mathRef = useRef<MobjectHandle>(null);

    useEffect(() => {
      if (!mathRef.current) return;
      write(mathRef.current, { duration: 3 });
    }, []);

    return (
      <ManimScene ref={sceneRef} width={800} height={450} showControls>
        <MathTex
          ref={mathRef}
          formula="a^2 + b^2 = c^2"
          fontSize={48}
          color={COLORS.YELLOW}
        />
      </ManimScene>
    );
  },
};

/**
 * Draw border then fill
 */
export const DrawBorderThenFillCircle: Story = {
  render: () => {
    const sceneRef = useRef<SceneHandle>(null);
    const circleRef = useRef<MobjectHandle>(null);

    useEffect(() => {
      if (!circleRef.current) return;
      drawBorderThenFill(circleRef.current, { duration: 3 });
    }, []);

    return (
      <ManimScene ref={sceneRef} width={800} height={450} showControls>
        <Circle
          ref={circleRef}
          radius={2}
          style={{ fillColor: COLORS.PURPLE, strokeColor: COLORS.WHITE, strokeWidth: 3 }}
        />
      </ManimScene>
    );
  },
};

/**
 * Fast creation (0.5s)
 */
export const FastCreate: Story = {
  render: () => {
    const sceneRef = useRef<SceneHandle>(null);
    const circleRef = useRef<MobjectHandle>(null);

    useEffect(() => {
      if (!circleRef.current) return;
      create(circleRef.current, { duration: 0.5 });
    }, []);

    return (
      <ManimScene ref={sceneRef} width={800} height={450} showControls>
        <Circle
          ref={circleRef}
          radius={2}
          style={{ fillColor: COLORS.TEAL, strokeColor: COLORS.WHITE, strokeWidth: 3 }}
        />
      </ManimScene>
    );
  },
};

/**
 * Slow creation (4s)
 */
export const SlowCreate: Story = {
  render: () => {
    const sceneRef = useRef<SceneHandle>(null);
    const circleRef = useRef<MobjectHandle>(null);

    useEffect(() => {
      if (!circleRef.current) return;
      create(circleRef.current, { duration: 4 });
    }, []);

    return (
      <ManimScene ref={sceneRef} width={800} height={450} showControls>
        <Circle
          ref={circleRef}
          radius={2}
          style={{ fillColor: COLORS.ORANGE, strokeColor: COLORS.WHITE, strokeWidth: 3 }}
        />
      </ManimScene>
    );
  },
};

/**
 * Create with delay
 */
export const CreateWithDelay: Story = {
  render: () => {
    const sceneRef = useRef<SceneHandle>(null);
    const circleRef = useRef<MobjectHandle>(null);

    useEffect(() => {
      if (!circleRef.current) return;
      create(circleRef.current, { duration: 2, delay: 1 });
    }, []);

    return (
      <ManimScene ref={sceneRef} width={800} height={450} showControls>
        <Circle
          ref={circleRef}
          radius={2}
          style={{ fillColor: COLORS.GOLD, strokeColor: COLORS.WHITE, strokeWidth: 3 }}
        />
      </ManimScene>
    );
  },
};
