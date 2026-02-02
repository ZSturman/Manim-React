/**
 * FunctionGraph Stories
 * Test mathematical function plotting
 * 
 * TODO: Add API documentation for FunctionGraph props
 * TODO: Add usage examples in docs tab
 * TODO: Add interactive function input for custom formulas
 */

import type { Meta, StoryObj } from '@storybook/react';
import { FunctionGraph } from './FunctionGraph';
import { Axes } from './Axes';
import { ManimScene } from '../Scene/ManimScene';
import { COLORS } from '../../core/constants';
import { strokeControls } from '../../stories/utils/argTypes';

const meta: Meta<typeof FunctionGraph> = {
  title: 'Components/Graph/FunctionGraph',
  component: FunctionGraph,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    xRange: {
      control: 'object',
      description: 'X-axis range for plotting [min, max]',
    },
    color: {
      control: 'color',
      description: 'Color of the function curve',
    },
    ...strokeControls,
  },
};

export default meta;
type Story = StoryObj<typeof FunctionGraph>;

/**
 * Linear function: f(x) = x
 */
export const Linear: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <Axes
        xRange={[-5, 5, 1]}
        yRange={[-5, 5, 1]}
        includeNumbers={true}
        includeGrid={true}
        axisColor={COLORS.GRAY_C}
      />
      <FunctionGraph
        func={(x) => x}
        xRange={[-5, 5]}
        color={COLORS.BLUE}
        strokeWidth={3}
      />
    </ManimScene>
  ),
};

/**
 * Quadratic function: f(x) = x²
 */
export const Quadratic: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <Axes
        xRange={[-5, 5, 1]}
        yRange={[-1, 10, 1]}
        includeNumbers={true}
        includeGrid={true}
        axisColor={COLORS.GRAY_C}
      />
      <FunctionGraph
        func={(x) => x * x}
        xRange={[-3, 3]}
        color={COLORS.GREEN}
        strokeWidth={3}
      />
    </ManimScene>
  ),
};

/**
 * Cubic function: f(x) = x³
 */
export const Cubic: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <Axes
        xRange={[-3, 3, 1]}
        yRange={[-10, 10, 2]}
        includeNumbers={true}
        includeGrid={true}
        axisColor={COLORS.GRAY_C}
      />
      <FunctionGraph
        func={(x) => x * x * x}
        xRange={[-2.5, 2.5]}
        color={COLORS.PURPLE}
        strokeWidth={3}
      />
    </ManimScene>
  ),
};

/**
 * Sine function: f(x) = sin(x)
 */
export const Sine: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <Axes
        xRange={[-6, 6, 1]}
        yRange={[-2, 2, 1]}
        includeNumbers={true}
        includeGrid={true}
        axisColor={COLORS.GRAY_C}
      />
      <FunctionGraph
        func={(x) => Math.sin(x)}
        xRange={[-6, 6]}
        color={COLORS.YELLOW}
        strokeWidth={3}
      />
    </ManimScene>
  ),
};

/**
 * Cosine function: f(x) = cos(x)
 */
export const Cosine: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <Axes
        xRange={[-6, 6, 1]}
        yRange={[-2, 2, 1]}
        includeNumbers={true}
        includeGrid={true}
        axisColor={COLORS.GRAY_C}
      />
      <FunctionGraph
        func={(x) => Math.cos(x)}
        xRange={[-6, 6]}
        color={COLORS.TEAL}
        strokeWidth={3}
      />
    </ManimScene>
  ),
};

/**
 * Both sine and cosine
 */
export const SineAndCosine: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <Axes
        xRange={[-6, 6, 1]}
        yRange={[-2, 2, 1]}
        includeNumbers={true}
        includeGrid={true}
        axisColor={COLORS.GRAY_C}
      />
      <FunctionGraph
        func={(x) => Math.sin(x)}
        xRange={[-6, 6]}
        color={COLORS.YELLOW}
        strokeWidth={3}
      />
      <FunctionGraph
        func={(x) => Math.cos(x)}
        xRange={[-6, 6]}
        color={COLORS.TEAL}
        strokeWidth={3}
      />
    </ManimScene>
  ),
};

/**
 * Tangent function: f(x) = tan(x)
 */
export const Tangent: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <Axes
        xRange={[-5, 5, 1]}
        yRange={[-5, 5, 1]}
        includeNumbers={true}
        includeGrid={true}
        axisColor={COLORS.GRAY_C}
      />
      <FunctionGraph
        func={(x) => Math.tan(x)}
        xRange={[-1.4, 1.4]}
        color={COLORS.RED}
        strokeWidth={3}
      />
    </ManimScene>
  ),
};

/**
 * Exponential function: f(x) = e^x
 */
export const Exponential: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <Axes
        xRange={[-3, 3, 1]}
        yRange={[-1, 8, 1]}
        includeNumbers={true}
        includeGrid={true}
        axisColor={COLORS.GRAY_C}
      />
      <FunctionGraph
        func={(x) => Math.exp(x)}
        xRange={[-2, 2]}
        color={COLORS.ORANGE}
        strokeWidth={3}
      />
    </ManimScene>
  ),
};

/**
 * Logarithm function: f(x) = ln(x)
 */
export const Logarithm: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <Axes
        xRange={[0, 10, 1]}
        yRange={[-3, 3, 1]}
        includeNumbers={true}
        includeGrid={true}
        axisColor={COLORS.GRAY_C}
      />
      <FunctionGraph
        func={(x) => Math.log(x)}
        xRange={[0.1, 10]}
        color={COLORS.PINK}
        strokeWidth={3}
      />
    </ManimScene>
  ),
};

/**
 * Absolute value: f(x) = |x|
 */
export const AbsoluteValue: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <Axes
        xRange={[-5, 5, 1]}
        yRange={[-1, 5, 1]}
        includeNumbers={true}
        includeGrid={true}
        axisColor={COLORS.GRAY_C}
      />
      <FunctionGraph
        func={(x) => Math.abs(x)}
        xRange={[-5, 5]}
        color={COLORS.MAROON}
        strokeWidth={3}
      />
    </ManimScene>
  ),
};

/**
 * Square root: f(x) = √x
 */
export const SquareRoot: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <Axes
        xRange={[0, 10, 1]}
        yRange={[0, 4, 1]}
        includeNumbers={true}
        includeGrid={true}
        axisColor={COLORS.GRAY_C}
      />
      <FunctionGraph
        func={(x) => Math.sqrt(x)}
        xRange={[0, 10]}
        color={COLORS.BLUE}
        strokeWidth={3}
      />
    </ManimScene>
  ),
};

/**
 * Reciprocal: f(x) = 1/x
 */
export const Reciprocal: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <Axes
        xRange={[-5, 5, 1]}
        yRange={[-5, 5, 1]}
        includeNumbers={true}
        includeGrid={true}
        axisColor={COLORS.GRAY_C}
      />
      <FunctionGraph
        func={(x) => 1 / x}
        xRange={[-5, -0.2]}
        color={COLORS.GREEN}
        strokeWidth={3}
      />
      <FunctionGraph
        func={(x) => 1 / x}
        xRange={[0.2, 5]}
        color={COLORS.GREEN}
        strokeWidth={3}
      />
    </ManimScene>
  ),
};

/**
 * Custom polynomial: f(x) = x³ - 3x
 */
export const CustomPolynomial: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <Axes
        xRange={[-3, 3, 1]}
        yRange={[-5, 5, 1]}
        includeNumbers={true}
        includeGrid={true}
        axisColor={COLORS.GRAY_C}
      />
      <FunctionGraph
        func={(x) => x * x * x - 3 * x}
        xRange={[-2.5, 2.5]}
        color={COLORS.PURPLE}
        strokeWidth={3}
      />
    </ManimScene>
  ),
};

/**
 * Parabola with vertex: f(x) = (x-1)² - 2
 */
export const ParabolaWithVertex: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <Axes
        xRange={[-3, 5, 1]}
        yRange={[-3, 5, 1]}
        includeNumbers={true}
        includeGrid={true}
        axisColor={COLORS.GRAY_C}
      />
      <FunctionGraph
        func={(x) => (x - 1) * (x - 1) - 2}
        xRange={[-2, 4]}
        color={COLORS.RED}
        strokeWidth={3}
      />
    </ManimScene>
  ),
};
