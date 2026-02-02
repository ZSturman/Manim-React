/**
 * Axes Stories
 * Test coordinate system variations
 * 
 * TODO: Add API documentation for Axes props
 * TODO: Add usage examples in docs tab
 * TODO: Add interactive range controls
 */

import type { Meta, StoryObj } from '@storybook/react';
import { Axes } from './Axes';
import { ManimScene } from '../Scene/ManimScene';
import { COLORS } from '../../core/constants';
import { colorControls } from '../../stories/utils/argTypes';

const meta: Meta<typeof Axes> = {
  title: 'Components/Graph/Axes',
  component: Axes,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    xRange: {
      control: 'object',
      description: 'X-axis range [min, max, step]',
    },
    yRange: {
      control: 'object',
      description: 'Y-axis range [min, max, step]',
    },
    includeNumbers: {
      control: 'boolean',
      description: 'Show axis numbers',
    },
    includeGrid: {
      control: 'boolean',
      description: 'Show grid lines',
    },
    axisColor: {
      control: 'color',
      description: 'Color of axes',
    },
    ...colorControls,
  },
};

export default meta;
type Story = StoryObj<typeof Axes>;

/**
 * Basic axes with default range
 */
export const Basic: Story = {
  render: (args) => (
    <ManimScene width={800} height={450} showControls>
      <Axes
        xRange={args.xRange || [-5, 5, 1]}
        yRange={args.yRange || [-3, 3, 1]}
        includeNumbers={args.includeNumbers}
        includeGrid={args.includeGrid}
        axisColor={args.axisColor || COLORS.WHITE}
      />
    </ManimScene>
  ),
};

/**
 * Axes with numbers
 */
export const WithNumbers: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <Axes
        xRange={[-5, 5, 1]}
        yRange={[-3, 3, 1]}
        includeNumbers={true}
        axisColor={COLORS.BLUE}
      />
    </ManimScene>
  ),
};

/**
 * Axes with grid
 */
export const WithGrid: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <Axes
        xRange={[-5, 5, 1]}
        yRange={[-3, 3, 1]}
        includeGrid={true}
        axisColor={COLORS.WHITE}
      />
    </ManimScene>
  ),
};

/**
 * Axes with numbers and grid
 */
export const WithNumbersAndGrid: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <Axes
        xRange={[-5, 5, 1]}
        yRange={[-3, 3, 1]}
        includeNumbers={true}
        includeGrid={true}
        axisColor={COLORS.BLUE}
      />
    </ManimScene>
  ),
};

/**
 * Custom range - larger scale
 */
export const LargeScale: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <Axes
        xRange={[-10, 10, 2]}
        yRange={[-6, 6, 2]}
        includeNumbers={true}
        axisColor={COLORS.GREEN}
      />
    </ManimScene>
  ),
};

/**
 * Custom range - smaller scale
 */
export const SmallScale: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <Axes
        xRange={[-2, 2, 0.5]}
        yRange={[-1, 1, 0.5]}
        includeNumbers={true}
        includeGrid={true}
        axisColor={COLORS.YELLOW}
      />
    </ManimScene>
  ),
};

/**
 * Asymmetric range
 */
export const AsymmetricRange: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <Axes
        xRange={[-3, 7, 1]}
        yRange={[-2, 4, 1]}
        includeNumbers={true}
        axisColor={COLORS.PURPLE}
      />
    </ManimScene>
  ),
};

/**
 * First quadrant only (positive values)
 */
export const FirstQuadrant: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <Axes
        xRange={[0, 5, 1]}
        yRange={[0, 3, 1]}
        includeNumbers={true}
        includeGrid={true}
        axisColor={COLORS.TEAL}
      />
    </ManimScene>
  ),
};

/**
 * Colored axes
 */
export const ColoredAxes: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <Axes
        xRange={[-5, 5, 1]}
        yRange={[-3, 3, 1]}
        includeNumbers={true}
        axisColor={COLORS.RED}
      />
    </ManimScene>
  ),
};

/**
 * Fine grid
 */
export const FineGrid: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <Axes
        xRange={[-5, 5, 0.5]}
        yRange={[-3, 3, 0.5]}
        includeGrid={true}
        axisColor={COLORS.WHITE}
      />
    </ManimScene>
  ),
};
