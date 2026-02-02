/**
 * MathTex Stories
 * Test LaTeX mathematical expression rendering
 * 
 * TODO: Add API documentation for MathTex props
 * TODO: Add LaTeX syntax guide in docs
 * TODO: Add interactive LaTeX editor
 */

import type { Meta, StoryObj } from '@storybook/react';
import React, { useRef, useEffect } from 'react';
import { MathTex } from './MathTex';
import { ManimScene } from '../../components/Scene/ManimScene';
import { COLORS } from '../../core/constants';
import { write, fadeIn, create } from '../../animations';
import type { MobjectHandle, SceneHandle } from '../../core/types';
import {
  mathControls,
  positionControls,
} from '../../stories/utils/argTypes';

const meta: Meta<typeof MathTex> = {
  title: 'Mobjects/Text/MathTex',
  component: MathTex,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    ...mathControls,
    ...positionControls,
  },
};

export default meta;
type Story = StoryObj<typeof MathTex>;

/**
 * Simple equation
 */
export const SimpleEquation: Story = {
  render: (args) => (
    <ManimScene width={800} height={450} showControls>
      <MathTex
        formula={args.formula || 'x = y + z'}
        fontSize={args.fontSize || 36}
        color={args.color || COLORS.WHITE}
        position={args.position}
      />
    </ManimScene>
  ),
};

/**
 * Pythagorean Theorem
 */
export const PythagoreanTheorem: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <MathTex
        formula="a^2 + b^2 = c^2"
        fontSize={48}
        color={COLORS.BLUE}
      />
    </ManimScene>
  ),
};

/**
 * Euler's Identity
 */
export const EulersIdentity: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <MathTex
        formula="e^{i\pi} + 1 = 0"
        fontSize={48}
        color={COLORS.YELLOW}
      />
    </ManimScene>
  ),
};

/**
 * Quadratic Formula
 */
export const QuadraticFormula: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <MathTex
        formula="x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}"
        fontSize={42}
        color={COLORS.GREEN}
      />
    </ManimScene>
  ),
};

/**
 * Derivative
 */
export const Derivative: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <MathTex
        formula="\frac{d}{dx}f(x) = \lim_{h \to 0} \frac{f(x+h) - f(x)}{h}"
        fontSize={36}
        color={COLORS.PURPLE}
      />
    </ManimScene>
  ),
};

/**
 * Integral
 */
export const Integral: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <MathTex
        formula="\int_{a}^{b} f(x) \, dx"
        fontSize={48}
        color={COLORS.TEAL}
      />
    </ManimScene>
  ),
};

/**
 * Summation
 */
export const Summation: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <MathTex
        formula="\sum_{n=1}^{\infty} \frac{1}{n^2} = \frac{\pi^2}{6}"
        fontSize={42}
        color={COLORS.ORANGE}
      />
    </ManimScene>
  ),
};

/**
 * Greek Letters
 */
export const GreekLetters: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <MathTex
        formula="\alpha, \beta, \gamma, \delta, \epsilon, \theta, \lambda, \mu, \pi, \sigma, \phi, \omega"
        fontSize={32}
        color={COLORS.WHITE}
      />
    </ManimScene>
  ),
};

/**
 * Matrix
 */
export const Matrix: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <MathTex
        formula="\begin{bmatrix} a & b \\ c & d \end{bmatrix}"
        fontSize={48}
        color={COLORS.RED}
      />
    </ManimScene>
  ),
};

/**
 * Larger matrix
 */
export const LargerMatrix: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <MathTex
        formula="\begin{bmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 7 & 8 & 9 \end{bmatrix}"
        fontSize={42}
        color={COLORS.BLUE}
      />
    </ManimScene>
  ),
};

/**
 * System of equations
 */
export const SystemOfEquations: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <MathTex
        formula="\begin{cases} x + y = 5 \\ 2x - y = 1 \end{cases}"
        fontSize={40}
        color={COLORS.PURPLE}
      />
    </ManimScene>
  ),
};

/**
 * Fraction
 */
export const Fraction: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <MathTex
        formula="\frac{a + b}{c + d}"
        fontSize={48}
        color={COLORS.YELLOW}
      />
    </ManimScene>
  ),
};

/**
 * Multiple equations
 */
export const MultipleEquations: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <MathTex formula="E = mc^2" fontSize={32} color={COLORS.RED} position={[0, 1.5, 0]} />
      <MathTex formula="F = ma" fontSize={32} color={COLORS.GREEN} position={[0, 0.5, 0]} />
      <MathTex formula="PV = nRT" fontSize={32} color={COLORS.BLUE} position={[0, -0.5, 0]} />
      <MathTex formula="V = IR" fontSize={32} color={COLORS.YELLOW} position={[0, -1.5, 0]} />
    </ManimScene>
  ),
};

/**
 * With create animation
 */
export const WithCreateAnimation: Story = {
  render: () => {
    const sceneRef = useRef<SceneHandle>(null);
    const mathRef = useRef<MobjectHandle>(null);

    useEffect(() => {
      if (!mathRef.current) return;
      create(mathRef.current, { duration: 2 });
    }, []);

    return (
      <ManimScene ref={sceneRef} width={800} height={450} showControls>
        <MathTex
          ref={mathRef}
          formula="a^2 + b^2 = c^2"
          fontSize={48}
          color={COLORS.BLUE}
        />
      </ManimScene>
    );
  },
};

/**
 * With write animation
 */
export const WithWriteAnimation: Story = {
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
          formula="\int_{0}^{\infty} e^{-x^2} dx = \frac{\sqrt{\pi}}{2}"
          fontSize={36}
          color={COLORS.GREEN}
        />
      </ManimScene>
    );
  },
};

/**
 * Complex formula
 */
export const ComplexFormula: Story = {
  render: () => (
    <ManimScene width={800} height={450} showControls>
      <MathTex
        formula="\oint_{\partial \Omega} \mathbf{F} \cdot d\mathbf{r} = \iint_{\Omega} (\nabla \times \mathbf{F}) \cdot d\mathbf{S}"
        fontSize={28}
        color={COLORS.TEAL}
      />
    </ManimScene>
  ),
};
