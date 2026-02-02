/**
 * Quick Start Examples
 * Simple examples to get started with Manim+React
 * Based on BasicExample.tsx
 */

import type { Meta, StoryObj } from '@storybook/react';
import React, { useRef, useEffect } from 'react';
import { ManimScene } from '../components/Scene/ManimScene';
import { Circle } from '../mobjects/geometry/Circle';
import { Rectangle } from '../mobjects/geometry/Rectangle';
import { MathTex } from '../mobjects/text/MathTex';
import { Text } from '../mobjects/text/Text';
import { Axes } from '../components/Graph/Axes';
import { FunctionGraph } from '../components/Graph/FunctionGraph';
import { COLORS } from '../core/constants';
import { 
  create, 
  fadeIn, 
  moveTo, 
  succession,
} from '../animations';
import type { MobjectHandle, SceneHandle } from '../core/types';

const meta: Meta = {
  title: 'Showcase/QuickStart',
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

/**
 * Hello World - simplest example
 */
export const HelloWorld: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <Text
        text="Hello, Manim+React!"
        fontSize={42}
        color={COLORS.WHITE}
      />
    </ManimScene>
  ),
};

/**
 * Simple Circle
 */
export const SimpleCircle: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <Circle
        radius={2}
        fill={COLORS.BLUE}
        stroke={COLORS.WHITE}
        strokeWidth={2}
      />
    </ManimScene>
  ),
};

/**
 * Simple Math Equation
 */
export const SimpleMath: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <MathTex
        tex="E = mc^2"
        fontSize={48}
        color={COLORS.YELLOW}
      />
    </ManimScene>
  ),
};

/**
 * Simple Graph
 */
export const SimpleGraph: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <Axes
        xRange={[-5, 5, 1]}
        yRange={[-2, 2, 1]}
        showNumbers
        axisColor={COLORS.GRAY}
      />
      <FunctionGraph
        func={(x) => Math.sin(x)}
        xRange={[-5, 5]}
        color={COLORS.YELLOW}
        strokeWidth={3}
      />
    </ManimScene>
  ),
};

/**
 * Quick Animation - creating a circle
 */
export const QuickAnimation: Story = {
  render: () => {
    const sceneRef = useRef<SceneHandle>(null);
    const circleRef = useRef<MobjectHandle>(null);

    useEffect(() => {
      const scene = sceneRef.current;
      if (!scene || !circleRef.current) return;

      const animation = create(circleRef.current, { duration: 2 });
      scene.play([animation]);
    }, []);

    return (
      <ManimScene ref={sceneRef} width={800} height={450} showControls>
        <Circle
          ref={circleRef}
          radius={2}
          fill={COLORS.PURPLE}
          stroke={COLORS.WHITE}
          strokeWidth={3}
        />
      </ManimScene>
    );
  },
};

/**
 * Multiple Objects
 */
export const MultipleObjects: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <Circle radius={1} fill={COLORS.RED} position={[-3, 1, 0]} />
      <Circle radius={1} fill={COLORS.GREEN} position={[0, 1, 0]} />
      <Circle radius={1} fill={COLORS.BLUE} position={[3, 1, 0]} />
      
      <Rectangle width={2} height={1.5} fill={COLORS.YELLOW} position={[-3, -1.2, 0]} />
      <Rectangle width={2} height={1.5} fill={COLORS.ORANGE} position={[0, -1.2, 0]} />
      <Rectangle width={2} height={1.5} fill={COLORS.PURPLE} position={[3, -1.2, 0]} />
    </ManimScene>
  ),
};

/**
 * Text and Math Together
 */
export const TextAndMath: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <Text
        text="The Pythagorean Theorem"
        fontSize={28}
        color={COLORS.WHITE}
        position={[0, 2, 0]}
      />
      <MathTex
        tex="a^2 + b^2 = c^2"
        fontSize={42}
        color={COLORS.BLUE}
        position={[0, 0, 0]}
      />
    </ManimScene>
  ),
};

/**
 * Animation Sequence
 */
export const AnimationSequence: Story = {
  render: () => {
    const sceneRef = useRef<SceneHandle>(null);
    const circle1Ref = useRef<MobjectHandle>(null);
    const circle2Ref = useRef<MobjectHandle>(null);
    const textRef = useRef<MobjectHandle>(null);

    useEffect(() => {
      const scene = sceneRef.current;
      if (!scene || !circle1Ref.current || !circle2Ref.current || !textRef.current) return;

      const sequence = succession([
        fadeIn(circle1Ref.current, { duration: 1 }),
        fadeIn(circle2Ref.current, { duration: 1 }),
        moveTo(circle1Ref.current, [-2, 0, 0], { duration: 1 }),
        moveTo(circle2Ref.current, [2, 0, 0], { duration: 1 }),
        fadeIn(textRef.current, { duration: 1 }),
      ]);

      scene.play([sequence]);
    }, []);

    return (
      <ManimScene ref={sceneRef} width={800} height={450} showControls>
        <Circle
          ref={circle1Ref}
          radius={1}
          fill={COLORS.RED}
          position={[0, 0, 0]}
          opacity={0}
        />
        <Circle
          ref={circle2Ref}
          radius={1}
          fill={COLORS.BLUE}
          position={[0, 0, 0]}
          opacity={0}
        />
        <Text
          ref={textRef}
          text="Animation Complete!"
          fontSize={32}
          color={COLORS.WHITE}
          position={[0, -2.5, 0]}
          opacity={0}
        />
      </ManimScene>
    );
  },
};

/**
 * Complete Mini Example - inspired by BasicExample.tsx
 */
export const CompleteMiniExample: Story = {
  render: () => {
    const sceneRef = useRef<SceneHandle>(null);
    const titleRef = useRef<MobjectHandle>(null);
    const circleRef = useRef<MobjectHandle>(null);
    const mathRef = useRef<MobjectHandle>(null);

    useEffect(() => {
      const scene = sceneRef.current;
      if (!scene || !titleRef.current || !circleRef.current || !mathRef.current) return;

      const sequence = succession([
        fadeIn(titleRef.current, { duration: 1 }),
        create(circleRef.current, { duration: 1.5 }),
        create(mathRef.current, { duration: 2 }),
      ]);

      scene.play([sequence]);
    }, []);

    return (
      <ManimScene ref={sceneRef} width={800} height={450} showControls>
        <Text
          ref={titleRef}
          text="Manim + React"
          fontSize={32}
          fontWeight="bold"
          color={COLORS.BLUE}
          position={[0, 2.8, 0]}
          opacity={0}
        />
        <Circle
          ref={circleRef}
          radius={1.5}
          fill={COLORS.PURPLE}
          stroke={COLORS.WHITE}
          strokeWidth={2}
          position={[0, 0.5, 0]}
        />
        <MathTex
          ref={mathRef}
          tex="\int_{0}^{\infty} e^{-x^2} dx = \frac{\sqrt{\pi}}{2}"
          fontSize={28}
          color={COLORS.YELLOW}
          position={[0, -2, 0]}
        />
      </ManimScene>
    );
  },
};
