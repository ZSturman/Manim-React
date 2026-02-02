/**
 * Color Palette Showcase
 * Display all available colors in the COLORS constant
 * 
 * TODO: Make colors interactive with click-to-copy hex codes
 * TODO: Add color search/filter functionality
 */

import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { ManimScene } from '../components/Scene/ManimScene';
import { Circle } from '../mobjects/geometry/Circle';
import { Text } from '../mobjects/text/Text';
import { COLORS } from '../core/constants';

const meta: Meta = {
  title: 'Showcase/ColorPalette',
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

/**
 * All primary colors
 */
export const PrimaryColors: Story = {
  render: () => (
    <ManimScene width={1000} height={600} showControls={false}>
      <Text text="Primary Colors" fontSize={32} color={COLORS.WHITE} position={[0, 3.5, 0]} />
      
      <Circle radius={0.5} fill={COLORS.BLUE} position={[-4, 2, 0]} />
      <Text text="BLUE" fontSize={14} color={COLORS.GRAY_A} position={[-4, 1.2, 0]} />
      
      <Circle radius={0.5} fill={COLORS.TEAL} position={[-2, 2, 0]} />
      <Text text="TEAL" fontSize={14} color={COLORS.GRAY_A} position={[-2, 1.2, 0]} />
      
      <Circle radius={0.5} fill={COLORS.GREEN} position={[0, 2, 0]} />
      <Text text="GREEN" fontSize={14} color={COLORS.GRAY_A} position={[0, 1.2, 0]} />
      
      <Circle radius={0.5} fill={COLORS.YELLOW} position={[2, 2, 0]} />
      <Text text="YELLOW" fontSize={14} color={COLORS.GRAY_A} position={[2, 1.2, 0]} />
      
      <Circle radius={0.5} fill={COLORS.GOLD} position={[4, 2, 0]} />
      <Text text="GOLD" fontSize={14} color={COLORS.GRAY_A} position={[4, 1.2, 0]} />
      
      <Circle radius={0.5} fill={COLORS.RED} position={[-4, 0, 0]} />
      <Text text="RED" fontSize={14} color={COLORS.GRAY_A} position={[-4, -0.8, 0]} />
      
      <Circle radius={0.5} fill={COLORS.MAROON} position={[-2, 0, 0]} />
      <Text text="MAROON" fontSize={14} color={COLORS.GRAY_A} position={[-2, -0.8, 0]} />
      
      <Circle radius={0.5} fill={COLORS.PURPLE} position={[0, 0, 0]} />
      <Text text="PURPLE" fontSize={14} color={COLORS.GRAY_A} position={[0, -0.8, 0]} />
      
      <Circle radius={0.5} fill={COLORS.PINK} position={[2, 0, 0]} />
      <Text text="PINK" fontSize={14} color={COLORS.GRAY_A} position={[2, -0.8, 0]} />
      
      <Circle radius={0.5} fill={COLORS.ORANGE} position={[4, 0, 0]} />
      <Text text="ORANGE" fontSize={14} color={COLORS.GRAY_A} position={[4, -0.8, 0]} />
    </ManimScene>
  ),
};

/**
 * Grayscale palette
 */
export const GrayscalePalette: Story = {
  render: () => (
    <ManimScene width={900} height={400} showControls={false}>
      <Text text="Grayscale" fontSize={32} color={COLORS.WHITE} position={[0, 2.5, 0]} />
      
      <Circle radius={0.5} fill={COLORS.WHITE} stroke={COLORS.GRAY_D} strokeWidth={2} position={[-4, 1, 0]} />
      <Text text="WHITE" fontSize={14} color={COLORS.GRAY_A} position={[-4, 0.2, 0]} />
      
      <Circle radius={0.5} fill={COLORS.GRAY_A} position={[-2, 1, 0]} />
      <Text text="GRAY_A" fontSize={14} color={COLORS.GRAY_A} position={[-2, 0.2, 0]} />
      
      <Circle radius={0.5} fill={COLORS.GRAY_B} position={[0, 1, 0]} />
      <Text text="GRAY_B" fontSize={14} color={COLORS.GRAY_A} position={[0, 0.2, 0]} />
      
      <Circle radius={0.5} fill={COLORS.GRAY_C} position={[2, 1, 0]} />
      <Text text="GRAY_C" fontSize={14} color={COLORS.GRAY_A} position={[2, 0.2, 0]} />
      
      <Circle radius={0.5} fill={COLORS.GRAY_D} position={[4, 1, 0]} />
      <Text text="GRAY_D" fontSize={14} color={COLORS.GRAY_A} position={[4, 0.2, 0]} />
      
      <Circle radius={0.5} fill={COLORS.GRAY_E} stroke={COLORS.GRAY_C} strokeWidth={2} position={[-2, -1, 0]} />
      <Text text="GRAY_E" fontSize={14} color={COLORS.GRAY_A} position={[-2, -1.8, 0]} />
      
      <Circle radius={0.5} fill={COLORS.BLACK} stroke={COLORS.GRAY_C} strokeWidth={2} position={[2, -1, 0]} />
      <Text text="BLACK" fontSize={14} color={COLORS.GRAY_A} position={[2, -1.8, 0]} />
    </ManimScene>
  ),
};

/**
 * Blue shades
 */
export const BlueShades: Story = {
  render: () => (
    <ManimScene width={800} height={400} showControls={false}>
      <Text text="Blue Shades" fontSize={32} color={COLORS.WHITE} position={[0, 2.5, 0]} />
      
      <Circle radius={0.5} fill={COLORS.BLUE_A} position={[-4, 1, 0]} />
      <Text text="BLUE_A" fontSize={14} color={COLORS.GRAY_A} position={[-4, 0.2, 0]} />
      
      <Circle radius={0.5} fill={COLORS.BLUE_B} position={[-2, 1, 0]} />
      <Text text="BLUE_B" fontSize={14} color={COLORS.GRAY_A} position={[-2, 0.2, 0]} />
      
      <Circle radius={0.5} fill={COLORS.BLUE_C} position={[0, 1, 0]} />
      <Text text="BLUE_C" fontSize={14} color={COLORS.GRAY_A} position={[0, 0.2, 0]} />
      
      <Circle radius={0.5} fill={COLORS.BLUE_D} position={[2, 1, 0]} />
      <Text text="BLUE_D" fontSize={14} color={COLORS.GRAY_A} position={[2, 0.2, 0]} />
      
      <Circle radius={0.5} fill={COLORS.BLUE_E} position={[4, 1, 0]} />
      <Text text="BLUE_E" fontSize={14} color={COLORS.GRAY_A} position={[4, 0.2, 0]} />
    </ManimScene>
  ),
};

/**
 * Full color grid
 */
export const FullColorGrid: Story = {
  render: () => {
    const colorGroups = [
      { name: 'Blue', colors: [COLORS.BLUE_A, COLORS.BLUE_B, COLORS.BLUE_C, COLORS.BLUE_D, COLORS.BLUE_E] },
      { name: 'Teal', colors: [COLORS.TEAL_A, COLORS.TEAL_B, COLORS.TEAL_C, COLORS.TEAL_D, COLORS.TEAL_E] },
      { name: 'Green', colors: [COLORS.GREEN_A, COLORS.GREEN_B, COLORS.GREEN_C, COLORS.GREEN_D, COLORS.GREEN_E] },
      { name: 'Yellow', colors: [COLORS.YELLOW_A, COLORS.YELLOW_B, COLORS.YELLOW_C, COLORS.YELLOW_D, COLORS.YELLOW_E] },
      { name: 'Gold', colors: [COLORS.GOLD_A, COLORS.GOLD_B, COLORS.GOLD_C, COLORS.GOLD_D, COLORS.GOLD_E] },
      { name: 'Red', colors: [COLORS.RED_A, COLORS.RED_B, COLORS.RED_C, COLORS.RED_D, COLORS.RED_E] },
    ];

    return (
      <ManimScene width={1200} height={700} showControls={false}>
        <Text text="Color Shades Grid" fontSize={36} color={COLORS.WHITE} position={[0, 3.8, 0]} />
        
        {colorGroups.map((group, groupIndex) => {
          const y = 2.5 - groupIndex * 1.2;
          return (
            <React.Fragment key={group.name}>
              <Text text={group.name} fontSize={16} color={COLORS.GRAY_A} position={[-5, y, 0]} />
              {group.colors.map((color, colorIndex) => {
                const x = -3 + colorIndex * 1.5;
                return (
                  <Circle
                    key={`${group.name}-${colorIndex}`}
                    radius={0.4}
                    fill={color}
                    stroke={groupIndex > 3 ? COLORS.WHITE : 'none'}
                    strokeWidth={1}
                    position={[x, y, 0]}
                  />
                );
              })}
            </React.Fragment>
          );
        })}
      </ManimScene>
    );
  },
};

/**
 * Rainbow spectrum
 */
export const RainbowSpectrum: Story = {
  render: () => (
    <ManimScene width={900} height={400} showControls={false}>
      <Text text="Rainbow Spectrum" fontSize={32} color={COLORS.WHITE} position={[0, 2.5, 0]} />
      
      <Circle radius={0.6} fill={COLORS.RED} position={[-4.5, 0.5, 0]} />
      <Circle radius={0.6} fill={COLORS.ORANGE} position={[-3, 0.5, 0]} />
      <Circle radius={0.6} fill={COLORS.YELLOW} position={[-1.5, 0.5, 0]} />
      <Circle radius={0.6} fill={COLORS.GREEN} position={[0, 0.5, 0]} />
      <Circle radius={0.6} fill={COLORS.TEAL} position={[1.5, 0.5, 0]} />
      <Circle radius={0.6} fill={COLORS.BLUE} position={[3, 0.5, 0]} />
      <Circle radius={0.6} fill={COLORS.PURPLE} position={[4.5, 0.5, 0]} />
    </ManimScene>
  ),
};
