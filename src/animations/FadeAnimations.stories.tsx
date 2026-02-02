/**
 * Fade Animations Stories
 * Test fadeIn, fadeOut, and related animations
 * 
 * TODO: Add API documentation for fade animation functions
 * TODO: Add usage examples in docs tab
 */

import type { Meta, StoryObj } from '@storybook/react';
import { useRef, useEffect } from 'react';
import { Circle } from '../mobjects/geometry/Circle';
import { Rectangle } from '../mobjects/geometry/Rectangle';
import { Text } from '../mobjects/text/Text';
import { ManimScene } from '../components/Scene/ManimScene';
import { COLORS, UP, DOWN, LEFT, RIGHT } from '../core/constants';
import { 
  fadeIn, 
  fadeOut,
} from '.';
import type { MobjectHandle, SceneHandle } from '../core/types';

const meta: Meta = {
  title: 'Animations/Fade',
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

/**
 * Basic fade in
 */
export const FadeInCircle: Story = {
  render: () => {
    const sceneRef = useRef<SceneHandle>(null);
    const circleRef = useRef<MobjectHandle>(null);

    useEffect(() => {
      if (!circleRef.current) return;
      fadeIn(circleRef.current, { duration: 2 });
    }, []);

    return (
      <ManimScene ref={sceneRef} width={800} height={450} showControls>
        <Circle
          ref={circleRef}
          radius={2}
          style={{ fillColor: COLORS.BLUE, strokeColor: COLORS.WHITE, strokeWidth: 3 }}
          opacity={0}
        />
      </ManimScene>
    );
  },
};

/**
 * Basic fade out
 */
export const FadeOutCircle: Story = {
  render: () => {
    const sceneRef = useRef<SceneHandle>(null);
    const circleRef = useRef<MobjectHandle>(null);

    useEffect(() => {
      if (!circleRef.current) return;
      fadeOut(circleRef.current, { duration: 2 });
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
 * Fade in from top
 */
export const FadeInFromTop: Story = {
  render: () => {
    const sceneRef = useRef<SceneHandle>(null);
    const rectRef = useRef<MobjectHandle>(null);

    useEffect(() => {
      if (!rectRef.current) return;
      fadeIn(rectRef.current, { duration: 2, direction: [...UP] as [number, number, number] });
    }, []);

    return (
      <ManimScene ref={sceneRef} width={800} height={450} showControls>
        <Rectangle
          ref={rectRef}
          width={3}
          height={2}
          style={{ fillColor: COLORS.GREEN, strokeColor: COLORS.WHITE, strokeWidth: 3 }}
          opacity={0}
        />
      </ManimScene>
    );
  },
};

/**
 * Fade in from bottom
 */
export const FadeInFromBottom: Story = {
  render: () => {
    const sceneRef = useRef<SceneHandle>(null);
    const rectRef = useRef<MobjectHandle>(null);

    useEffect(() => {
      if (!rectRef.current) return;
      fadeIn(rectRef.current, { duration: 2, direction: [...DOWN] as [number, number, number] });
    }, []);

    return (
      <ManimScene ref={sceneRef} width={800} height={450} showControls>
        <Rectangle
          ref={rectRef}
          width={3}
          height={2}
          style={{ fillColor: COLORS.PURPLE, strokeColor: COLORS.WHITE, strokeWidth: 3 }}
          opacity={0}
        />
      </ManimScene>
    );
  },
};

/**
 * Fade in from left
 */
export const FadeInFromLeft: Story = {
  render: () => {
    const sceneRef = useRef<SceneHandle>(null);
    const rectRef = useRef<MobjectHandle>(null);

    useEffect(() => {
      if (!rectRef.current) return;
      fadeIn(rectRef.current, { duration: 2, direction: [...LEFT] as [number, number, number] });
    }, []);

    return (
      <ManimScene ref={sceneRef} width={800} height={450} showControls>
        <Rectangle
          ref={rectRef}
          width={3}
          height={2}
          style={{ fillColor: COLORS.YELLOW, strokeColor: COLORS.WHITE, strokeWidth: 3 }}
          opacity={0}
        />
      </ManimScene>
    );
  },
};

/**
 * Fade in from right
 */
export const FadeInFromRight: Story = {
  render: () => {
    const sceneRef = useRef<SceneHandle>(null);
    const rectRef = useRef<MobjectHandle>(null);

    useEffect(() => {
      if (!rectRef.current) return;
      fadeIn(rectRef.current, { duration: 2, direction: [...RIGHT] as [number, number, number] });
    }, []);

    return (
      <ManimScene ref={sceneRef} width={800} height={450} showControls>
        <Rectangle
          ref={rectRef}
          width={3}
          height={2}
          style={{ fillColor: COLORS.TEAL, strokeColor: COLORS.WHITE, strokeWidth: 3 }}
          opacity={0}
        />
      </ManimScene>
    );
  },
};

/**
 * Fade out to top
 */
export const FadeOutToTop: Story = {
  render: () => {
    const sceneRef = useRef<SceneHandle>(null);
    const rectRef = useRef<MobjectHandle>(null);

    useEffect(() => {
      if (!rectRef.current) return;
      fadeOut(rectRef.current, { duration: 2, direction: [...UP] as [number, number, number] });
    }, []);

    return (
      <ManimScene ref={sceneRef} width={800} height={450} showControls>
        <Rectangle
          ref={rectRef}
          width={3}
          height={2}
          style={{ fillColor: COLORS.ORANGE, strokeColor: COLORS.WHITE, strokeWidth: 3 }}
        />
      </ManimScene>
    );
  },
};

/**
 * Fast fade in (0.5s)
 */
export const FastFadeIn: Story = {
  render: () => {
    const sceneRef = useRef<SceneHandle>(null);
    const circleRef = useRef<MobjectHandle>(null);

    useEffect(() => {
      if (!circleRef.current) return;
      fadeIn(circleRef.current, { duration: 0.5 });
    }, []);

    return (
      <ManimScene ref={sceneRef} width={800} height={450} showControls>
        <Circle
          ref={circleRef}
          radius={2}
          style={{ fillColor: COLORS.PINK, strokeColor: COLORS.WHITE, strokeWidth: 3 }}
          opacity={0}
        />
      </ManimScene>
    );
  },
};

/**
 * Slow fade in (4s)
 */
export const SlowFadeIn: Story = {
  render: () => {
    const sceneRef = useRef<SceneHandle>(null);
    const circleRef = useRef<MobjectHandle>(null);

    useEffect(() => {
      if (!circleRef.current) return;
      fadeIn(circleRef.current, { duration: 4 });
    }, []);

    return (
      <ManimScene ref={sceneRef} width={800} height={450} showControls>
        <Circle
          ref={circleRef}
          radius={2}
          style={{ fillColor: COLORS.MAROON, strokeColor: COLORS.WHITE, strokeWidth: 3 }}
          opacity={0}
        />
      </ManimScene>
    );
  },
};

/**
 * Fade in text
 */
export const FadeInText: Story = {
  render: () => {
    const sceneRef = useRef<SceneHandle>(null);
    const textRef = useRef<MobjectHandle>(null);

    useEffect(() => {
      if (!textRef.current) return;
      fadeIn(textRef.current, { duration: 2 });
    }, []);

    return (
      <ManimScene ref={sceneRef} width={800} height={450} showControls>
        <Text
          ref={textRef}
          text="Fading In"
          fontSize={48}
          style={{ fillColor: COLORS.WHITE }}
          opacity={0}
        />
      </ManimScene>
    );
  },
};
