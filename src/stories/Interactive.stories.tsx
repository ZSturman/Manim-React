/**
 * ManimReact - Interactive Stories
 * Fully configurable animation stories for Storybook
 */

import React, { useRef, useState, useEffect, useCallback } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { ManimScene } from '../components/Scene/ManimScene';
import { Circle } from '../mobjects/geometry/Circle';
import { Rectangle } from '../mobjects/geometry/Rectangle';
import { Line } from '../mobjects/geometry/Line';
import { Text } from '../mobjects/text/Text';
import { MathTex } from '../mobjects/text/MathTex';
import { Animated, AnimatedHandle, AnimationType, RateFuncName } from '../animations/Animated';
import { useAnimationEngine } from '../animations/hooks';
import * as animations from '../animations/animations';
import type { MobjectHandle, SceneHandle, Point3D } from '../core/types';
import { COLORS } from '../core/constants';

const meta: Meta = {
  title: 'Interactive/Animations',
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Interactive animation demos with full Storybook controls',
      },
    },
  },
  tags: ['autodocs'],
};

export default meta;

// ============================================
// INTERACTIVE CIRCLE
// ============================================

interface InteractiveCircleArgs {
  // Animation controls
  animation: AnimationType;
  triggerAnimation: boolean;
  duration: number;
  delay: number;
  rateFunc: RateFuncName;
  // Shape controls
  positionX: number;
  positionY: number;
  radius: number;
  fillColor: string;
  strokeColor: string;
  strokeWidth: number;
  fillOpacity: number;
  // Scene controls
  backgroundColor: string;
}

export const InteractiveCircle: StoryObj<InteractiveCircleArgs> = {
  argTypes: {
    animation: {
      control: 'select',
      options: ['create', 'fadeIn', 'growFromCenter', 'indicate'] as AnimationType[],
      description: 'Type of animation to apply',
    },
    triggerAnimation: {
      control: 'boolean',
      description: 'Toggle to trigger the animation',
    },
    duration: {
      control: { type: 'range', min: 0.1, max: 5, step: 0.1 },
      description: 'Animation duration in seconds',
    },
    delay: {
      control: { type: 'range', min: 0, max: 2, step: 0.1 },
      description: 'Delay before animation starts',
    },
    rateFunc: {
      control: 'select',
      options: ['linear', 'smooth', 'easeInOutCubic'] as RateFuncName[],
      description: 'Easing function',
    },
    positionX: {
      control: { type: 'range', min: -5, max: 5, step: 0.1 },
      description: 'X position in math units',
    },
    positionY: {
      control: { type: 'range', min: -3, max: 3, step: 0.1 },
      description: 'Y position in math units',
    },
    radius: {
      control: { type: 'range', min: 0.5, max: 3, step: 0.1 },
      description: 'Circle radius in math units',
    },
    fillColor: {
      control: 'color',
      description: 'Fill color',
    },
    strokeColor: {
      control: 'color',
      description: 'Stroke color',
    },
    strokeWidth: {
      control: { type: 'range', min: 1, max: 10, step: 1 },
      description: 'Stroke width in pixels',
    },
    fillOpacity: {
      control: { type: 'range', min: 0, max: 1, step: 0.1 },
      description: 'Fill opacity',
    },
    backgroundColor: {
      control: 'color',
      description: 'Scene background color',
    },
  },
  args: {
    animation: 'create',
    triggerAnimation: false,
    duration: 1,
    delay: 0,
    rateFunc: 'smooth',
    positionX: 0,
    positionY: 0,
    radius: 1.5,
    fillColor: COLORS.BLUE,
    strokeColor: COLORS.WHITE,
    strokeWidth: 4,
    fillOpacity: 0.5,
    backgroundColor: COLORS.BACKGROUND,
  },
  render: (args) => {
    const animatedRef = useRef<AnimatedHandle>(null);
    const sceneRef = useRef<SceneHandle>(null);
    const [key, setKey] = useState(0);

    // Reset handler
    const handleReset = useCallback(() => {
      animatedRef.current?.reset();
      setKey((k) => k + 1);
    }, []);

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <ManimScene
          ref={sceneRef}
          width={800}
          height={450}
          backgroundColor={args.backgroundColor}
          showControls
        >
          <Animated
            key={key}
            ref={animatedRef}
            animation={args.animation}
            trigger={args.triggerAnimation}
            duration={args.duration}
            delay={args.delay}
            rateFunc={args.rateFunc}
          >
            <Circle
              position={[args.positionX, args.positionY, 0]}
              radius={args.radius}
              style={{
                fillColor: args.fillColor,
                strokeColor: args.strokeColor,
                strokeWidth: args.strokeWidth,
                fillOpacity: args.fillOpacity,
              }}
            />
          </Animated>
        </ManimScene>
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
          <button
            onClick={handleReset}
            style={{
              padding: '8px 16px',
              fontSize: '14px',
              cursor: 'pointer',
              backgroundColor: '#333',
              color: '#fff',
              border: 'none',
              borderRadius: '4px',
            }}
          >
            Reset Animation
          </button>
          <span style={{ color: '#666', fontSize: '12px', alignSelf: 'center' }}>
            Toggle "triggerAnimation" to play
          </span>
        </div>
      </div>
    );
  },
};

// ============================================
// INTERACTIVE RECTANGLE
// ============================================

interface InteractiveRectangleArgs {
  animation: AnimationType;
  triggerAnimation: boolean;
  duration: number;
  rateFunc: RateFuncName;
  positionX: number;
  positionY: number;
  width: number;
  height: number;
  cornerRadius: number;
  fillColor: string;
  strokeColor: string;
  backgroundColor: string;
}

export const InteractiveRectangle: StoryObj<InteractiveRectangleArgs> = {
  argTypes: {
    animation: {
      control: 'select',
      options: ['create', 'fadeIn', 'growFromCenter'] as AnimationType[],
    },
    triggerAnimation: { control: 'boolean' },
    duration: { control: { type: 'range', min: 0.1, max: 5, step: 0.1 } },
    rateFunc: {
      control: 'select',
      options: ['linear', 'smooth', 'easeInOutCubic'] as RateFuncName[],
    },
    positionX: { control: { type: 'range', min: -5, max: 5, step: 0.1 } },
    positionY: { control: { type: 'range', min: -3, max: 3, step: 0.1 } },
    width: { control: { type: 'range', min: 0.5, max: 6, step: 0.1 } },
    height: { control: { type: 'range', min: 0.5, max: 4, step: 0.1 } },
    cornerRadius: { control: { type: 'range', min: 0, max: 0.5, step: 0.05 } },
    fillColor: { control: 'color' },
    strokeColor: { control: 'color' },
    backgroundColor: { control: 'color' },
  },
  args: {
    animation: 'create',
    triggerAnimation: false,
    duration: 1,
    rateFunc: 'smooth',
    positionX: 0,
    positionY: 0,
    width: 3,
    height: 2,
    cornerRadius: 0.1,
    fillColor: COLORS.GREEN,
    strokeColor: COLORS.WHITE,
    backgroundColor: COLORS.BACKGROUND,
  },
  render: (args) => {
    const animatedRef = useRef<AnimatedHandle>(null);
    const [key, setKey] = useState(0);

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <ManimScene width={800} height={450} backgroundColor={args.backgroundColor} showControls>
          <Animated
            key={key}
            ref={animatedRef}
            animation={args.animation}
            trigger={args.triggerAnimation}
            duration={args.duration}
            rateFunc={args.rateFunc}
          >
            <Rectangle
              position={[args.positionX, args.positionY, 0]}
              width={args.width}
              height={args.height}
              cornerRadius={args.cornerRadius}
              style={{
                fillColor: args.fillColor,
                strokeColor: args.strokeColor,
                fillOpacity: 0.5,
              }}
            />
          </Animated>
        </ManimScene>
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
          <button
            onClick={() => {
              animatedRef.current?.reset();
              setKey((k) => k + 1);
            }}
            style={{
              padding: '8px 16px',
              backgroundColor: '#333',
              color: '#fff',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
            }}
          >
            Reset Animation
          </button>
        </div>
      </div>
    );
  },
};

// ============================================
// INTERACTIVE TEXT
// ============================================

interface InteractiveTextArgs {
  animation: AnimationType;
  triggerAnimation: boolean;
  duration: number;
  rateFunc: RateFuncName;
  text: string;
  positionX: number;
  positionY: number;
  fontSize: number;
  fillColor: string;
  backgroundColor: string;
}

export const InteractiveText: StoryObj<InteractiveTextArgs> = {
  argTypes: {
    animation: {
      control: 'select',
      options: ['write', 'fadeIn', 'growFromCenter'] as AnimationType[],
    },
    triggerAnimation: { control: 'boolean' },
    duration: { control: { type: 'range', min: 0.1, max: 5, step: 0.1 } },
    rateFunc: {
      control: 'select',
      options: ['linear', 'smooth', 'easeInOutCubic'] as RateFuncName[],
    },
    text: { control: 'text' },
    positionX: { control: { type: 'range', min: -5, max: 5, step: 0.1 } },
    positionY: { control: { type: 'range', min: -3, max: 3, step: 0.1 } },
    fontSize: { control: { type: 'range', min: 12, max: 72, step: 2 } },
    fillColor: { control: 'color' },
    backgroundColor: { control: 'color' },
  },
  args: {
    animation: 'write',
    triggerAnimation: false,
    duration: 1.5,
    rateFunc: 'linear',
    text: 'Hello, ManimReact!',
    positionX: 0,
    positionY: 0,
    fontSize: 48,
    fillColor: COLORS.WHITE,
    backgroundColor: COLORS.BACKGROUND,
  },
  render: (args) => {
    const animatedRef = useRef<AnimatedHandle>(null);
    const [key, setKey] = useState(0);

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <ManimScene width={800} height={450} backgroundColor={args.backgroundColor} showControls>
          <Animated
            key={key}
            ref={animatedRef}
            animation={args.animation}
            trigger={args.triggerAnimation}
            duration={args.duration}
            rateFunc={args.rateFunc}
          >
            <Text
              text={args.text}
              position={[args.positionX, args.positionY, 0]}
              fontSize={args.fontSize}
              style={{ fillColor: args.fillColor }}
            />
          </Animated>
        </ManimScene>
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
          <button
            onClick={() => {
              animatedRef.current?.reset();
              setKey((k) => k + 1);
            }}
            style={{
              padding: '8px 16px',
              backgroundColor: '#333',
              color: '#fff',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
            }}
          >
            Reset Animation
          </button>
        </div>
      </div>
    );
  },
};

// ============================================
// INTERACTIVE MATH
// ============================================

interface InteractiveMathArgs {
  animation: AnimationType;
  triggerAnimation: boolean;
  duration: number;
  latex: string;
  positionX: number;
  positionY: number;
  scale: number;
  color: string;
  backgroundColor: string;
}

export const InteractiveMath: StoryObj<InteractiveMathArgs> = {
  argTypes: {
    animation: {
      control: 'select',
      options: ['write', 'fadeIn', 'growFromCenter'] as AnimationType[],
    },
    triggerAnimation: { control: 'boolean' },
    duration: { control: { type: 'range', min: 0.1, max: 5, step: 0.1 } },
    latex: { control: 'text' },
    positionX: { control: { type: 'range', min: -5, max: 5, step: 0.1 } },
    positionY: { control: { type: 'range', min: -3, max: 3, step: 0.1 } },
    scale: { control: { type: 'range', min: 0.5, max: 3, step: 0.1 } },
    color: { control: 'color' },
    backgroundColor: { control: 'color' },
  },
  args: {
    animation: 'write',
    triggerAnimation: false,
    duration: 2,
    latex: 'E = mc^2',
    positionX: 0,
    positionY: 0,
    scale: 1.5,
    color: COLORS.WHITE,
    backgroundColor: COLORS.BACKGROUND,
  },
  render: (args) => {
    const animatedRef = useRef<AnimatedHandle>(null);
    const [key, setKey] = useState(0);

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <ManimScene width={800} height={450} backgroundColor={args.backgroundColor} showControls>
          <Animated
            key={key}
            ref={animatedRef}
            animation={args.animation}
            trigger={args.triggerAnimation}
            duration={args.duration}
          >
            <MathTex
              latex={args.latex}
              position={[args.positionX, args.positionY, 0]}
              scale={[args.scale, args.scale, 1]}
              color={args.color}
            />
          </Animated>
        </ManimScene>
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
          <button
            onClick={() => {
              animatedRef.current?.reset();
              setKey((k) => k + 1);
            }}
            style={{
              padding: '8px 16px',
              backgroundColor: '#333',
              color: '#fff',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
            }}
          >
            Reset Animation
          </button>
        </div>
      </div>
    );
  },
};

// ============================================
// MOVEMENT ANIMATION
// ============================================

interface MovementArgs {
  triggerAnimation: boolean;
  duration: number;
  rateFunc: RateFuncName;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  radius: number;
  fillColor: string;
  backgroundColor: string;
}

export const MovementAnimation: StoryObj<MovementArgs> = {
  argTypes: {
    triggerAnimation: { control: 'boolean' },
    duration: { control: { type: 'range', min: 0.1, max: 5, step: 0.1 } },
    rateFunc: {
      control: 'select',
      options: ['linear', 'smooth', 'easeInOutCubic'] as RateFuncName[],
    },
    startX: { control: { type: 'range', min: -5, max: 5, step: 0.1 } },
    startY: { control: { type: 'range', min: -3, max: 3, step: 0.1 } },
    endX: { control: { type: 'range', min: -5, max: 5, step: 0.1 } },
    endY: { control: { type: 'range', min: -3, max: 3, step: 0.1 } },
    radius: { control: { type: 'range', min: 0.3, max: 2, step: 0.1 } },
    fillColor: { control: 'color' },
    backgroundColor: { control: 'color' },
  },
  args: {
    triggerAnimation: false,
    duration: 2,
    rateFunc: 'smooth',
    startX: -3,
    startY: 0,
    endX: 3,
    endY: 0,
    radius: 0.5,
    fillColor: COLORS.YELLOW,
    backgroundColor: COLORS.BACKGROUND,
  },
  render: (args) => {
    const animatedRef = useRef<AnimatedHandle>(null);
    const [key, setKey] = useState(0);

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <ManimScene width={800} height={450} backgroundColor={args.backgroundColor} showControls>
          <Animated
            key={key}
            ref={animatedRef}
            animation="moveTo"
            trigger={args.triggerAnimation}
            duration={args.duration}
            rateFunc={args.rateFunc}
            targetPosition={[args.endX, args.endY, 0]}
          >
            <Circle
              position={[args.startX, args.startY, 0]}
              radius={args.radius}
              style={{
                fillColor: args.fillColor,
                fillOpacity: 1,
                strokeColor: COLORS.WHITE,
              }}
            />
          </Animated>
          
          {/* Target indicator */}
          <Circle
            position={[args.endX, args.endY, 0]}
            radius={0.1}
            style={{
              fillColor: COLORS.RED,
              fillOpacity: 0.3,
              strokeColor: COLORS.RED,
              strokeOpacity: 0.5,
            }}
          />
        </ManimScene>
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
          <button
            onClick={() => {
              animatedRef.current?.reset();
              setKey((k) => k + 1);
            }}
            style={{
              padding: '8px 16px',
              backgroundColor: '#333',
              color: '#fff',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
            }}
          >
            Reset Animation
          </button>
          <span style={{ color: '#666', fontSize: '12px', alignSelf: 'center' }}>
            Red dot shows target position
          </span>
        </div>
      </div>
    );
  },
};

// ============================================
// COMBINED SCENE
// ============================================

interface CombinedSceneArgs {
  triggerAll: boolean;
  shapeDuration: number;
  textDuration: number;
  mathDuration: number;
  circleColor: string;
  rectangleColor: string;
  textColor: string;
  backgroundColor: string;
}

export const CombinedScene: StoryObj<CombinedSceneArgs> = {
  argTypes: {
    triggerAll: { control: 'boolean', description: 'Trigger all animations' },
    shapeDuration: { control: { type: 'range', min: 0.5, max: 3, step: 0.1 } },
    textDuration: { control: { type: 'range', min: 0.5, max: 3, step: 0.1 } },
    mathDuration: { control: { type: 'range', min: 0.5, max: 3, step: 0.1 } },
    circleColor: { control: 'color' },
    rectangleColor: { control: 'color' },
    textColor: { control: 'color' },
    backgroundColor: { control: 'color' },
  },
  args: {
    triggerAll: false,
    shapeDuration: 1,
    textDuration: 1.5,
    mathDuration: 2,
    circleColor: COLORS.BLUE,
    rectangleColor: COLORS.GREEN,
    textColor: COLORS.WHITE,
    backgroundColor: COLORS.BACKGROUND,
  },
  render: (args) => {
    const [key, setKey] = useState(0);

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <ManimScene
          key={key}
          width={800}
          height={450}
          backgroundColor={args.backgroundColor}
          showControls
        >
          {/* Left: Circle */}
          <Animated
            animation="growFromCenter"
            trigger={args.triggerAll}
            duration={args.shapeDuration}
          >
            <Circle
              position={[-3, 0, 0]}
              radius={1}
              style={{
                fillColor: args.circleColor,
                fillOpacity: 0.5,
                strokeColor: COLORS.WHITE,
              }}
            />
          </Animated>

          {/* Center: Text */}
          <Animated
            animation="write"
            trigger={args.triggerAll}
            duration={args.textDuration}
            delay={args.shapeDuration * 0.5}
          >
            <Text
              text="Shapes & Math"
              position={[0, 2, 0]}
              fontSize={36}
              style={{ fillColor: args.textColor }}
            />
          </Animated>

          {/* Right: Rectangle */}
          <Animated
            animation="create"
            trigger={args.triggerAll}
            duration={args.shapeDuration}
          >
            <Rectangle
              position={[3, 0, 0]}
              width={2}
              height={1.5}
              style={{
                fillColor: args.rectangleColor,
                fillOpacity: 0.5,
                strokeColor: COLORS.WHITE,
              }}
            />
          </Animated>

          {/* Bottom: Math equation */}
          <Animated
            animation="fadeIn"
            trigger={args.triggerAll}
            duration={args.mathDuration}
            delay={args.shapeDuration}
          >
            <MathTex
              latex="A = \pi r^2"
              position={[0, -2, 0]}
              scale={[1.2, 1.2, 1]}
              color={COLORS.YELLOW}
            />
          </Animated>
        </ManimScene>
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
          <button
            onClick={() => setKey((k) => k + 1)}
            style={{
              padding: '8px 16px',
              backgroundColor: '#333',
              color: '#fff',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
            }}
          >
            Reset Scene
          </button>
          <span style={{ color: '#666', fontSize: '12px', alignSelf: 'center' }}>
            Toggle "triggerAll" to play all animations
          </span>
        </div>
      </div>
    );
  },
};
