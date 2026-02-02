/**
 * Text Stories
 * Test all Text component variations
 * 
 * TODO: Add API documentation for Text props
 * TODO: Add usage examples in docs tab
 * TODO: Add font family examples
 */

import type { Meta, StoryObj } from '@storybook/react';
import React, { useRef, useEffect } from 'react';
import { Text } from './Text';
import { ManimScene } from '../../components/Scene/ManimScene';
import { COLORS } from '../../core/constants';
import { write, fadeIn } from '../../animations';
import type { MobjectHandle, SceneHandle } from '../../core/types';
import {
  textControls,
  colorControls,
  positionControls,
} from '../../stories/utils/argTypes';

const meta: Meta<typeof Text> = {
  title: 'Mobjects/Text/Text',
  component: Text,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    ...textControls,
    ...colorControls,
    ...positionControls,
  },
};

export default meta;
type Story = StoryObj<typeof Text>;

/**
 * Basic text with default styling
 */
export const Basic: Story = {
  render: (args) => (
    <ManimScene width={800} height={450} showControls>
      <Text
        text={args.text || 'Hello, Manim!'}
        fontSize={args.fontSize || 32}
        style={{ fillColor: COLORS.WHITE }}
        fontWeight={args.fontWeight}
        position={args.position}
      />
    </ManimScene>
  ),
};

/**
 * Large title text
 */
export const LargeTitle: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <Text
        text="Mathematical Animations"
        fontSize={48}
        style={{ fillColor: COLORS.BLUE }}
        fontWeight="bold"
      />
    </ManimScene>
  ),
};

/**
 * Small text
 */
export const Small: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <Text
        text="This is small text for annotations"
        fontSize={16}
        style={{ fillColor: COLORS.GRAY_A }}
      />
    </ManimScene>
  ),
};

/**
 * Bold text
 */
export const Bold: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <Text
        text="Bold Text"
        fontSize={36}
        style={{ fillColor: COLORS.WHITE }}
        fontWeight="bold"
      />
    </ManimScene>
  ),
};

/**
 * Colored text variations
 */
export const ColoredText: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <Text text="Red Text" fontSize={24} style={{ fillColor: COLORS.RED }} position={[0, 1.5, 0]} />
      <Text text="Green Text" fontSize={24} style={{ fillColor: COLORS.GREEN }} position={[0, 0.5, 0]} />
      <Text text="Blue Text" fontSize={24} style={{ fillColor: COLORS.BLUE }} position={[0, -0.5, 0]} />
      <Text text="Yellow Text" fontSize={24} style={{ fillColor: COLORS.YELLOW }} position={[0, -1.5, 0]} />
    </ManimScene>
  ),
};

/**
 * Multi-line text
 */
export const MultiLine: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <Text
        text="Line 1"
        fontSize={24}
        style={{ fillColor: COLORS.WHITE }}
        position={[0, 1, 0]}
      />
      <Text
        text="Line 2"
        fontSize={24}
        style={{ fillColor: COLORS.WHITE }}
        position={[0, 0, 0]}
      />
      <Text
        text="Line 3"
        fontSize={24}
        style={{ fillColor: COLORS.WHITE }}
        position={[0, -1, 0]}
      />
    </ManimScene>
  ),
};

/**
 * Text with different weights
 */
export const DifferentWeights: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <Text text="Light (300)" fontSize={24} fontWeight="300" position={[0, 1.5, 0]} />
      <Text text="Normal (400)" fontSize={24} fontWeight="normal" position={[0, 0.5, 0]} />
      <Text text="Bold (700)" fontSize={24} fontWeight="bold" position={[0, -0.5, 0]} />
      <Text text="Extra Bold (800)" fontSize={24} fontWeight="800" position={[0, -1.5, 0]} />
    </ManimScene>
  ),
};

/**
 * Text with write animation
 */
export const WithWriteAnimation: Story = {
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
          text="Writing Animation"
          fontSize={36}
          style={{ fillColor: COLORS.BLUE }}
        />
      </ManimScene>
    );
  },
};

/**
 * Text with fade in animation
 */
export const WithFadeInAnimation: Story = {
  render: () => {
    const sceneRef = useRef<SceneHandle>(null);
    const textRef = useRef<MobjectHandle>(null);

    useEffect(() => {
      if (!textRef.current) return;
      fadeIn(textRef.current, { duration: 1.5 });
    }, []);

    return (
      <ManimScene ref={sceneRef} width={800} height={450} showControls>
        <Text
          ref={textRef}
          text="Fade In Animation"
          fontSize={36}
          style={{ fillColor: COLORS.PURPLE }}
          opacity={0}
        />
      </ManimScene>
    );
  },
};

/**
 * Long text paragraph
 */
export const LongText: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <Text
        text="This is a longer piece of text that demonstrates how the Text component handles more content"
        fontSize={20}
        style={{ fillColor: COLORS.WHITE }}
      />
    </ManimScene>
  ),
};
