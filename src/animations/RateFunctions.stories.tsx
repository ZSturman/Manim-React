/**
 * Rate Functions Comparison Stories
 * Side-by-side comparison of different easing functions
 * 
 * TODO: Add API documentation for rate functions
 * TODO: Add interactive rate function selector
 */

import type { Meta, StoryObj } from '@storybook/react';
import { useRef, useEffect } from 'react';
import { Circle } from '../mobjects/geometry/Circle';
import { Text } from '../mobjects/text/Text';
import { ManimScene } from '../components/Scene/ManimScene';
import { COLORS } from '../core/constants';
import { moveTo } from '.';
import {
  linear,
  smooth,
  easeInQuad,
  easeOutQuad,
  easeInSine,
  easeOutSine,
  easeInOutCubic,
} from '../core/rateFunctions';
import type { MobjectHandle, SceneHandle } from '../core/types';

const meta: Meta = {
  title: 'Animations/RateFunctions',
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

/**
 * Linear rate function - constant speed
 */
export const Linear: Story = {
  render: () => {
    const sceneRef = useRef<SceneHandle>(null);
    const circleRef = useRef<MobjectHandle>(null);

    useEffect(() => {
      if (!circleRef.current) return;
      moveTo(circleRef.current, [3, 0, 0], { 
        duration: 3,
        rateFunc: linear
      });
    }, []);

    return (
      <ManimScene ref={sceneRef} width={800} height={450} showControls>
        <Text text="Linear" fontSize={20} position={[0, 2.5, 0]} style={{ fillColor: COLORS.GRAY_A }} />
        <Circle
          ref={circleRef}
          radius={0.5}
          style={{ fillColor: COLORS.BLUE, strokeColor: COLORS.WHITE, strokeWidth: 2 }}
          position={[-3, 0, 0]}
        />
      </ManimScene>
    );
  },
};

/**
 * Smooth rate function (default) - Hermite interpolation
 */
export const Smooth: Story = {
  render: () => {
    const sceneRef = useRef<SceneHandle>(null);
    const circleRef = useRef<MobjectHandle>(null);

    useEffect(() => {
      if (!circleRef.current) return;
      moveTo(circleRef.current, [3, 0, 0], { 
        duration: 3,
        rateFunc: smooth
      });
    }, []);

    return (
      <ManimScene ref={sceneRef} width={800} height={450} showControls>
        <Text text="Smooth (Default)" fontSize={20} position={[0, 2.5, 0]} style={{ fillColor: COLORS.GRAY_A }} />
        <Circle
          ref={circleRef}
          radius={0.5}
          style={{ fillColor: COLORS.GREEN, strokeColor: COLORS.WHITE, strokeWidth: 2 }}
          position={[-3, 0, 0]}
        />
      </ManimScene>
    );
  },
};

/**
 * EaseInOut - symmetric ease
 */
export const EaseInOut: Story = {
  render: () => {
    const sceneRef = useRef<SceneHandle>(null);
    const circleRef = useRef<MobjectHandle>(null);

    useEffect(() => {
      if (!circleRef.current) return;
      moveTo(circleRef.current, [3, 0, 0], { 
        duration: 3,
        rateFunc: smooth
      });
    }, []);

    return (
      <ManimScene ref={sceneRef} width={800} height={450} showControls>
        <Text text="Ease In Out" fontSize={20} position={[0, 2.5, 0]} style={{ fillColor: COLORS.GRAY_A }} />
        <Circle
          ref={circleRef}
          radius={0.5}
          style={{ fillColor: COLORS.PURPLE, strokeColor: COLORS.WHITE, strokeWidth: 2 }}
          position={[-3, 0, 0]}
        />
      </ManimScene>
    );
  },
};

/**
 * EaseIn - slow start
 */
export const EaseIn: Story = {
  render: () => {
    const sceneRef = useRef<SceneHandle>(null);
    const circleRef = useRef<MobjectHandle>(null);

    useEffect(() => {
      if (!circleRef.current) return;
      moveTo(circleRef.current, [3, 0, 0], { 
        duration: 3,
        rateFunc: easeInQuad
      });
    }, []);

    return (
      <ManimScene ref={sceneRef} width={800} height={450} showControls>
        <Text text="Ease In" fontSize={20} position={[0, 2.5, 0]} style={{ fillColor: COLORS.GRAY_A }} />
        <Circle
          ref={circleRef}
          radius={0.5}
          style={{ fillColor: COLORS.YELLOW, strokeColor: COLORS.WHITE, strokeWidth: 2 }}
          position={[-3, 0, 0]}
        />
      </ManimScene>
    );
  },
};

/**
 * EaseOut - slow end
 */
export const EaseOut: Story = {
  render: () => {
    const sceneRef = useRef<SceneHandle>(null);
    const circleRef = useRef<MobjectHandle>(null);

    useEffect(() => {
      if (!circleRef.current) return;
      moveTo(circleRef.current, [3, 0, 0], { 
        duration: 3,
        rateFunc: easeOutQuad
      });
    }, []);

    return (
      <ManimScene ref={sceneRef} width={800} height={450} showControls>
        <Text text="Ease Out" fontSize={20} position={[0, 2.5, 0]} style={{ fillColor: COLORS.GRAY_A }} />
        <Circle
          ref={circleRef}
          radius={0.5}
          style={{ fillColor: COLORS.RED, strokeColor: COLORS.WHITE, strokeWidth: 2 }}
          position={[-3, 0, 0]}
        />
      </ManimScene>
    );
  },
};

/**
 * EaseInSine
 */
export const EaseInSine: Story = {
  render: () => {
    const sceneRef = useRef<SceneHandle>(null);
    const circleRef = useRef<MobjectHandle>(null);

    useEffect(() => {
      if (!circleRef.current) return;
      moveTo(circleRef.current, [3, 0, 0], { 
        duration: 3,
        rateFunc: easeInSine
      });
    }, []);

    return (
      <ManimScene ref={sceneRef} width={800} height={450} showControls>
        <Text text="Ease In Sine" fontSize={20} position={[0, 2.5, 0]} style={{ fillColor: COLORS.GRAY_A }} />
        <Circle
          ref={circleRef}
          radius={0.5}
          style={{ fillColor: COLORS.TEAL, strokeColor: COLORS.WHITE, strokeWidth: 2 }}
          position={[-3, 0, 0]}
        />
      </ManimScene>
    );
  },
};

/**
 * EaseOutSine
 */
export const EaseOutSine: Story = {
  render: () => {
    const sceneRef = useRef<SceneHandle>(null);
    const circleRef = useRef<MobjectHandle>(null);

    useEffect(() => {
      if (!circleRef.current) return;
      moveTo(circleRef.current, [3, 0, 0], { 
        duration: 3,
        rateFunc: easeOutSine
      });
    }, []);

    return (
      <ManimScene ref={sceneRef} width={800} height={450} showControls>
        <Text text="Ease Out Sine" fontSize={20} position={[0, 2.5, 0]} style={{ fillColor: COLORS.GRAY_A }} />
        <Circle
          ref={circleRef}
          radius={0.5}
          style={{ fillColor: COLORS.ORANGE, strokeColor: COLORS.WHITE, strokeWidth: 2 }}
          position={[-3, 0, 0]}
        />
      </ManimScene>
    );
  },
};

/**
 * EaseInOutCubic
 */
export const EaseInOutCubic: Story = {
  render: () => {
    const sceneRef = useRef<SceneHandle>(null);
    const circleRef = useRef<MobjectHandle>(null);

    useEffect(() => {
      if (!circleRef.current) return;
      moveTo(circleRef.current, [3, 0, 0], { 
        duration: 3,
        rateFunc: easeInOutCubic
      });
    }, []);

    return (
      <ManimScene ref={sceneRef} width={800} height={450} showControls>
        <Text text="Ease In Out Cubic" fontSize={20} position={[0, 2.5, 0]} style={{ fillColor: COLORS.GRAY_A }} />
        <Circle
          ref={circleRef}
          radius={0.5}
          style={{ fillColor: COLORS.PINK, strokeColor: COLORS.WHITE, strokeWidth: 2 }}
          position={[-3, 0, 0]}
        />
      </ManimScene>
    );
  },
};

/**
 * Side-by-side comparison of multiple rate functions
 */
export const ComparisonGrid: Story = {
  render: () => {
    const sceneRef = useRef<SceneHandle>(null);
    
    const circle1Ref = useRef<MobjectHandle>(null);
    const circle2Ref = useRef<MobjectHandle>(null);
    const circle3Ref = useRef<MobjectHandle>(null);
    const circle4Ref = useRef<MobjectHandle>(null);

    useEffect(() => {
      if (!circle1Ref.current || !circle2Ref.current || 
          !circle3Ref.current || !circle4Ref.current) return;

      const duration = 3;
      const endX = 3;

      moveTo(circle1Ref.current, [endX, 1.5, 0], { duration, rateFunc: linear });
      moveTo(circle2Ref.current, [endX, 0.5, 0], { duration, rateFunc: smooth });
      moveTo(circle3Ref.current, [endX, -0.5, 0], { duration, rateFunc: easeInQuad });
      moveTo(circle4Ref.current, [endX, -1.5, 0], { duration, rateFunc: easeOutQuad });
    }, []);

    return (
      <ManimScene ref={sceneRef} width={800} height={450} showControls>
        <Text text="Linear" fontSize={16} position={[-5, 1.5, 0]} style={{ fillColor: COLORS.GRAY_A }} />
        <Circle ref={circle1Ref} radius={0.4} style={{ fillColor: COLORS.RED }} position={[-3, 1.5, 0]} />
        
        <Text text="Smooth" fontSize={16} position={[-5, 0.5, 0]} style={{ fillColor: COLORS.GRAY_A }} />
        <Circle ref={circle2Ref} radius={0.4} style={{ fillColor: COLORS.GREEN }} position={[-3, 0.5, 0]} />
        
        <Text text="EaseIn" fontSize={16} position={[-5, -0.5, 0]} style={{ fillColor: COLORS.GRAY_A }} />
        <Circle ref={circle3Ref} radius={0.4} style={{ fillColor: COLORS.BLUE }} position={[-3, -0.5, 0]} />
        
        <Text text="EaseOut" fontSize={16} position={[-5, -1.5, 0]} style={{ fillColor: COLORS.GRAY_A }} />
        <Circle ref={circle4Ref} radius={0.4} style={{ fillColor: COLORS.YELLOW }} position={[-3, -1.5, 0]} />
      </ManimScene>
    );
  },
};
