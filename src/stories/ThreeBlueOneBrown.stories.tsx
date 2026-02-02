/**
 * ManimReact - 3Blue1Brown Style Stories
 * Full animated mathematical proofs and demonstrations
 */

import React, { useRef, useState, useEffect, useCallback, useMemo } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { ManimScene } from '../components/Scene/ManimScene';
import { Circle } from '../mobjects/geometry/Circle';
import { Rectangle } from '../mobjects/geometry/Rectangle';
import { Line } from '../mobjects/geometry/Line';
import { Polygon } from '../mobjects/geometry/Polygon';
import { Text } from '../mobjects/text/Text';
import { MathTex } from '../mobjects/text/MathTex';
import { AnimationSequence, AnimationSequenceHandle, AnimationDef } from '../animations/AnimationSequence';
import { Animated } from '../animations/Animated';
import type { MobjectHandle, SceneHandle, Point3D } from '../core/types';
import { COLORS } from '../core/constants';

const meta: Meta = {
  title: '3Blue1Brown/Mathematical Proofs',
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Full 3Blue1Brown-style mathematical animations with configurable properties',
      },
    },
  },
  tags: ['autodocs'],
};

export default meta;

// ============================================
// PYTHAGOREAN THEOREM PROOF
// ============================================

interface PythagoreanArgs {
  // Play controls
  autoPlay: boolean;
  
  // Triangle dimensions (a, b, c relationship)
  sideA: number;
  sideB: number;
  
  // Colors
  triangleColor: string;
  squareAColor: string;
  squareBColor: string;
  squareCColor: string;
  labelColor: string;
  equationColor: string;
  
  // Timing
  introDelay: number;
  triangleDuration: number;
  labelsDuration: number;
  squaresDuration: number;
  equationDuration: number;
  
  // Scene
  backgroundColor: string;
}

export const PythagoreanTheorem: StoryObj<PythagoreanArgs> = {
  argTypes: {
    autoPlay: {
      control: 'boolean',
      description: 'Auto-play on load',
    },
    sideA: {
      control: { type: 'range', min: 1, max: 3, step: 0.1 },
      description: 'Length of side a',
    },
    sideB: {
      control: { type: 'range', min: 1, max: 3, step: 0.1 },
      description: 'Length of side b',
    },
    triangleColor: { control: 'color' },
    squareAColor: { control: 'color' },
    squareBColor: { control: 'color' },
    squareCColor: { control: 'color' },
    labelColor: { control: 'color' },
    equationColor: { control: 'color' },
    introDelay: { control: { type: 'range', min: 0, max: 2, step: 0.1 } },
    triangleDuration: { control: { type: 'range', min: 0.5, max: 3, step: 0.1 } },
    labelsDuration: { control: { type: 'range', min: 0.3, max: 2, step: 0.1 } },
    squaresDuration: { control: { type: 'range', min: 0.5, max: 3, step: 0.1 } },
    equationDuration: { control: { type: 'range', min: 0.5, max: 3, step: 0.1 } },
    backgroundColor: { control: 'color' },
  },
  args: {
    autoPlay: false,
    sideA: 1.5,
    sideB: 2,
    triangleColor: COLORS.BLUE,
    squareAColor: COLORS.RED,
    squareBColor: COLORS.GREEN,
    squareCColor: COLORS.YELLOW,
    labelColor: COLORS.WHITE,
    equationColor: COLORS.WHITE,
    introDelay: 0.5,
    triangleDuration: 1.5,
    labelsDuration: 0.8,
    squaresDuration: 1.2,
    equationDuration: 2,
    backgroundColor: COLORS.BACKGROUND,
  },
  render: (args) => {
    const sceneRef = useRef<SceneHandle>(null);
    const sequenceRef = useRef<AnimationSequenceHandle>(null);
    const [isPlaying, setIsPlaying] = useState(args.autoPlay);
    const [key, setKey] = useState(0);
    
    // Refs for all mobjects
    const triangleRef = useRef<MobjectHandle>(null);
    const squareARef = useRef<MobjectHandle>(null);
    const squareBRef = useRef<MobjectHandle>(null);
    const squareCRef = useRef<MobjectHandle>(null);
    const labelARef = useRef<MobjectHandle>(null);
    const labelBRef = useRef<MobjectHandle>(null);
    const labelCRef = useRef<MobjectHandle>(null);
    const equationRef = useRef<MobjectHandle>(null);
    const titleRef = useRef<MobjectHandle>(null);

    // Calculate triangle points
    const a = args.sideA;
    const b = args.sideB;
    const c = Math.sqrt(a * a + b * b);
    
    // Right angle at origin, legs along positive x and y
    const A: Point3D = [-2, -1, 0]; // Origin of right angle
    const B: Point3D = [-2 + b, -1, 0]; // End of horizontal leg
    const C: Point3D = [-2, -1 + a, 0]; // End of vertical leg
    
    // Calculate square positions (Point2D for Polygon)
    // Square on side a (vertical) - to the left of A-C
    const squareAPoints: [number, number][] = [
      [-2 - a, -1],
      [-2, -1],
      [-2, -1 + a],
      [-2 - a, -1 + a],
    ];
    
    // Square on side b (horizontal) - below A-B
    const squareBPoints: [number, number][] = [
      [-2, -1 - b],
      [-2 + b, -1 - b],
      [-2 + b, -1],
      [-2, -1],
    ];
    
    // Square on hypotenuse c - need to calculate rotation
    const hypAngle = Math.atan2(a, b);
    const squareCCenter: Point3D = [
      (-2 + b / 2 - 2 + a / 2) / 2 + c * Math.cos(hypAngle + Math.PI / 2) / 2,
      (-1 + (-1 + a) / 2) / 2 + c * Math.sin(hypAngle + Math.PI / 2) / 2,
      0
    ];
    
    // Labels positions
    const labelAPos: Point3D = [-2 - 0.3, -1 + a / 2, 0];
    const labelBPos: Point3D = [-2 + b / 2, -1 - 0.3, 0];
    const labelCPos: Point3D = [
      (-2 + B[0]) / 2 + 0.3,
      (C[1] + -1) / 2 + 0.3,
      0
    ];
    
    // Build animation sequence when mobjects are ready
    const animationDefs = useMemo((): AnimationDef[] => {
      const defs: AnimationDef[] = [];
      
      // Wait for refs
      if (!triangleRef.current) return defs;
      
      // Title
      if (titleRef.current) {
        defs.push({
          type: 'label',
          labelName: 'intro',
        });
        defs.push({
          type: 'write',
          targetId: titleRef.current.id,
          duration: args.triangleDuration,
        });
      }
      
      // Triangle
      if (triangleRef.current) {
        defs.push({
          type: 'label',
          labelName: 'triangle',
          position: '+=0.5',
        });
        defs.push({
          type: 'create',
          targetId: triangleRef.current.id,
          duration: args.triangleDuration,
        });
      }
      
      // Labels
      if (labelARef.current) {
        defs.push({
          type: 'label',
          labelName: 'labels',
          position: '+=0.3',
        });
        defs.push({
          type: 'fadeIn',
          targetId: labelARef.current.id,
          duration: args.labelsDuration,
        });
      }
      if (labelBRef.current) {
        defs.push({
          type: 'fadeIn',
          targetId: labelBRef.current.id,
          duration: args.labelsDuration,
          position: '-=0.5',
        });
      }
      if (labelCRef.current) {
        defs.push({
          type: 'fadeIn',
          targetId: labelCRef.current.id,
          duration: args.labelsDuration,
          position: '-=0.5',
        });
      }
      
      // Squares
      if (squareARef.current) {
        defs.push({
          type: 'label',
          labelName: 'squares',
          position: '+=0.5',
        });
        defs.push({
          type: 'growFromCenter',
          targetId: squareARef.current.id,
          duration: args.squaresDuration,
        });
      }
      if (squareBRef.current) {
        defs.push({
          type: 'growFromCenter',
          targetId: squareBRef.current.id,
          duration: args.squaresDuration,
          position: '-=0.8',
        });
      }
      if (squareCRef.current) {
        defs.push({
          type: 'growFromCenter',
          targetId: squareCRef.current.id,
          duration: args.squaresDuration,
          position: '-=0.8',
        });
      }
      
      // Equation
      if (equationRef.current) {
        defs.push({
          type: 'label',
          labelName: 'equation',
          position: '+=0.5',
        });
        defs.push({
          type: 'write',
          targetId: equationRef.current.id,
          duration: args.equationDuration,
        });
      }
      
      return defs;
    }, [
      args.triangleDuration,
      args.labelsDuration,
      args.squaresDuration,
      args.equationDuration,
      key,
    ]);

    // Handle play/pause
    const handlePlay = useCallback(() => {
      setIsPlaying(true);
    }, []);

    const handleReset = useCallback(() => {
      setIsPlaying(false);
      setKey((k) => k + 1);
    }, []);

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <ManimScene
          ref={sceneRef}
          key={key}
          width={900}
          height={500}
          backgroundColor={args.backgroundColor}
          showControls
          autoPlay={args.autoPlay}
        >
          <AnimationSequence
            ref={sequenceRef}
            id={`pythagorean-${key}`}
            animations={animationDefs}
            trigger={isPlaying}
            autoPlay={true}
          >
            {/* Title */}
            <Text
              ref={titleRef}
              text="Pythagorean Theorem"
              position={[0, 3, 0]}
              fontSize={42}
              style={{ fillColor: args.labelColor }}
            />
            
            {/* Right Triangle */}
            <Polygon
              ref={triangleRef}
              points={[A, B, C]}
              style={{
                fillColor: args.triangleColor,
                fillOpacity: 0.3,
                strokeColor: args.triangleColor,
                strokeWidth: 3,
              }}
            />
            
            {/* Side Labels */}
            <MathTex
              ref={labelARef}
              formula="a"
              position={labelAPos}
              scale={[0.8, 0.8, 1]}
              color={args.labelColor}
            />
            <MathTex
              ref={labelBRef}
              formula="b"
              position={labelBPos}
              scale={[0.8, 0.8, 1]}
              color={args.labelColor}
            />
            <MathTex
              ref={labelCRef}
              formula="c"
              position={labelCPos}
              scale={[0.8, 0.8, 1]}
              color={args.labelColor}
            />
            
            {/* Square on side a */}
            <Polygon
              ref={squareARef}
              points={squareAPoints}
              style={{
                fillColor: args.squareAColor,
                fillOpacity: 0.4,
                strokeColor: args.squareAColor,
                strokeWidth: 2,
              }}
            />
            
            {/* Square on side b */}
            <Polygon
              ref={squareBRef}
              points={squareBPoints}
              style={{
                fillColor: args.squareBColor,
                fillOpacity: 0.4,
                strokeColor: args.squareBColor,
                strokeWidth: 2,
              }}
            />
            
            {/* Square on hypotenuse c - simplified as rectangle for now */}
            <Rectangle
              ref={squareCRef}
              position={[2, 0, 0]}
              width={c}
              height={c}
              style={{
                fillColor: args.squareCColor,
                fillOpacity: 0.4,
                strokeColor: args.squareCColor,
                strokeWidth: 2,
              }}
            />
            
            {/* Final Equation */}
            <MathTex
              ref={equationRef}
              formula="a^2 + b^2 = c^2"
              position={[0, -3, 0]}
              scale={[1.5, 1.5, 1]}
              color={args.equationColor}
            />
          </AnimationSequence>
        </ManimScene>
        
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
          <button
            onClick={handlePlay}
            disabled={isPlaying}
            style={{
              padding: '8px 16px',
              backgroundColor: isPlaying ? '#555' : '#2196F3',
              color: '#fff',
              border: 'none',
              borderRadius: '4px',
              cursor: isPlaying ? 'default' : 'pointer',
            }}
          >
            {isPlaying ? 'Playing...' : 'Play Animation'}
          </button>
          <button
            onClick={handleReset}
            style={{
              padding: '8px 16px',
              backgroundColor: '#333',
              color: '#fff',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
            }}
          >
            Reset
          </button>
        </div>
        
        <div style={{ textAlign: 'center', color: '#888', fontSize: '12px' }}>
          <p>With a = {a.toFixed(2)}, b = {b.toFixed(2)}, c = {c.toFixed(2)}</p>
          <p>{a.toFixed(2)}² + {b.toFixed(2)}² = {(a*a + b*b).toFixed(2)} = {c.toFixed(2)}²</p>
        </div>
      </div>
    );
  },
};

// ============================================
// EULER'S IDENTITY
// ============================================

interface EulerIdentityArgs {
  autoPlay: boolean;
  titleDuration: number;
  componentsDuration: number;
  finalDuration: number;
  titleColor: string;
  equationColor: string;
  highlightColor: string;
  backgroundColor: string;
}

export const EulerIdentity: StoryObj<EulerIdentityArgs> = {
  argTypes: {
    autoPlay: { control: 'boolean' },
    titleDuration: { control: { type: 'range', min: 0.5, max: 3, step: 0.1 } },
    componentsDuration: { control: { type: 'range', min: 0.5, max: 3, step: 0.1 } },
    finalDuration: { control: { type: 'range', min: 0.5, max: 3, step: 0.1 } },
    titleColor: { control: 'color' },
    equationColor: { control: 'color' },
    highlightColor: { control: 'color' },
    backgroundColor: { control: 'color' },
  },
  args: {
    autoPlay: false,
    titleDuration: 1.5,
    componentsDuration: 1,
    finalDuration: 2,
    titleColor: COLORS.WHITE,
    equationColor: COLORS.WHITE,
    highlightColor: COLORS.YELLOW,
    backgroundColor: COLORS.BACKGROUND,
  },
  render: (args) => {
    const [isPlaying, setIsPlaying] = useState(args.autoPlay);
    const [key, setKey] = useState(0);

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <ManimScene
          key={key}
          width={900}
          height={500}
          backgroundColor={args.backgroundColor}
          showControls
        >
          {/* Title */}
          <Animated
            animation="write"
            trigger={isPlaying}
            duration={args.titleDuration}
          >
            <Text
              text="Euler's Identity"
              position={[0, 2.5, 0]}
              fontSize={48}
              style={{ fillColor: args.titleColor }}
            />
          </Animated>
          
          {/* Subtitle */}
          <Animated
            animation="fadeIn"
            trigger={isPlaying}
            duration={args.componentsDuration}
            delay={args.titleDuration}
          >
            <Text
              text="The most beautiful equation in mathematics"
              position={[0, 1.5, 0]}
              fontSize={24}
              style={{ fillColor: '#888888' }}
            />
          </Animated>
          
          {/* Main Equation */}
          <Animated
            animation="write"
            trigger={isPlaying}
            duration={args.finalDuration}
            delay={args.titleDuration + args.componentsDuration * 0.5}
          >
            <MathTex
              formula="e^{i\pi} + 1 = 0"
              position={[0, 0, 0]}
              scale={[2.5, 2.5, 1]}
              color={args.equationColor}
            />
          </Animated>
          
          {/* Components explanation */}
          <Animated
            animation="fadeIn"
            trigger={isPlaying}
            duration={args.componentsDuration}
            delay={args.titleDuration + args.componentsDuration + args.finalDuration}
          >
            <MathTex
              formula="e \text{ (Euler's number)}"
              position={[-3, -1.5, 0]}
              scale={[0.8, 0.8, 1]}
              color={COLORS.BLUE}
            />
          </Animated>
          
          <Animated
            animation="fadeIn"
            trigger={isPlaying}
            duration={args.componentsDuration}
            delay={args.titleDuration + args.componentsDuration * 1.3 + args.finalDuration}
          >
            <MathTex
              formula="i \text{ (imaginary unit)}"
              position={[0, -1.5, 0]}
              scale={[0.8, 0.8, 1]}
              color={COLORS.GREEN}
            />
          </Animated>
          
          <Animated
            animation="fadeIn"
            trigger={isPlaying}
            duration={args.componentsDuration}
            delay={args.titleDuration + args.componentsDuration * 1.6 + args.finalDuration}
          >
            <MathTex
              formula="\pi \text{ (pi)}"
              position={[3, -1.5, 0]}
              scale={[0.8, 0.8, 1]}
              color={COLORS.RED}
            />
          </Animated>
          
          {/* Circle hint */}
          <Animated
            animation="create"
            trigger={isPlaying}
            duration={args.componentsDuration * 2}
            delay={args.titleDuration + args.componentsDuration * 2 + args.finalDuration}
          >
            <Circle
              position={[0, -3, 0]}
              radius={0.5}
              style={{
                fillColor: 'transparent',
                fillOpacity: 0,
                strokeColor: args.highlightColor,
                strokeWidth: 2,
                strokeOpacity: 0.5,
              }}
            />
          </Animated>
        </ManimScene>
        
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
          <button
            onClick={() => setIsPlaying(true)}
            disabled={isPlaying}
            style={{
              padding: '8px 16px',
              backgroundColor: isPlaying ? '#555' : '#2196F3',
              color: '#fff',
              border: 'none',
              borderRadius: '4px',
              cursor: isPlaying ? 'default' : 'pointer',
            }}
          >
            {isPlaying ? 'Playing...' : 'Play Animation'}
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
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
            Reset
          </button>
        </div>
      </div>
    );
  },
};

// ============================================
// AREA OF CIRCLE
// ============================================

interface CircleAreaArgs {
  autoPlay: boolean;
  radius: number;
  circleDuration: number;
  labelsDuration: number;
  equationDuration: number;
  circleColor: string;
  radiusColor: string;
  labelColor: string;
  backgroundColor: string;
}

export const CircleArea: StoryObj<CircleAreaArgs> = {
  argTypes: {
    autoPlay: { control: 'boolean' },
    radius: { control: { type: 'range', min: 0.5, max: 2.5, step: 0.1 } },
    circleDuration: { control: { type: 'range', min: 0.5, max: 3, step: 0.1 } },
    labelsDuration: { control: { type: 'range', min: 0.3, max: 2, step: 0.1 } },
    equationDuration: { control: { type: 'range', min: 0.5, max: 3, step: 0.1 } },
    circleColor: { control: 'color' },
    radiusColor: { control: 'color' },
    labelColor: { control: 'color' },
    backgroundColor: { control: 'color' },
  },
  args: {
    autoPlay: false,
    radius: 1.5,
    circleDuration: 1.5,
    labelsDuration: 0.8,
    equationDuration: 2,
    circleColor: COLORS.BLUE,
    radiusColor: COLORS.YELLOW,
    labelColor: COLORS.WHITE,
    backgroundColor: COLORS.BACKGROUND,
  },
  render: (args) => {
    const [isPlaying, setIsPlaying] = useState(args.autoPlay);
    const [key, setKey] = useState(0);
    
    const r = args.radius;
    const area = Math.PI * r * r;

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <ManimScene
          key={key}
          width={900}
          height={500}
          backgroundColor={args.backgroundColor}
          showControls
        >
          {/* Title */}
          <Animated
            animation="write"
            trigger={isPlaying}
            duration={args.labelsDuration}
          >
            <Text
              text="Area of a Circle"
              position={[0, 3, 0]}
              fontSize={42}
              style={{ fillColor: args.labelColor }}
            />
          </Animated>
          
          {/* Circle */}
          <Animated
            animation="create"
            trigger={isPlaying}
            duration={args.circleDuration}
            delay={args.labelsDuration * 0.5}
          >
            <Circle
              position={[-2, 0, 0]}
              radius={r}
              style={{
                fillColor: args.circleColor,
                fillOpacity: 0.3,
                strokeColor: args.circleColor,
                strokeWidth: 3,
              }}
            />
          </Animated>
          
          {/* Radius line */}
          <Animated
            animation="create"
            trigger={isPlaying}
            duration={args.labelsDuration}
            delay={args.labelsDuration + args.circleDuration}
          >
            <Line
              start={[-2, 0, 0]}
              end={[-2 + r, 0, 0]}
              style={{
                strokeColor: args.radiusColor,
                strokeWidth: 4,
              }}
            />
          </Animated>
          
          {/* Radius label */}
          <Animated
            animation="fadeIn"
            trigger={isPlaying}
            duration={args.labelsDuration}
            delay={args.labelsDuration * 1.5 + args.circleDuration}
          >
            <MathTex
              formula="r"
              position={[-2 + r / 2, 0.3, 0]}
              scale={[0.8, 0.8, 1]}
              color={args.radiusColor}
            />
          </Animated>
          
          {/* Formula derivation */}
          <Animated
            animation="write"
            trigger={isPlaying}
            duration={args.equationDuration}
            delay={args.labelsDuration * 2 + args.circleDuration}
          >
            <MathTex
              formula="A = \pi r^2"
              position={[2.5, 0.5, 0]}
              scale={[1.8, 1.8, 1]}
              color={args.labelColor}
            />
          </Animated>
          
          {/* Calculated value */}
          <Animated
            animation="fadeIn"
            trigger={isPlaying}
            duration={args.labelsDuration}
            delay={args.labelsDuration * 2 + args.circleDuration + args.equationDuration}
          >
            <MathTex
              latex={`A = \\pi \\times ${r}^2 = ${area.toFixed(2)}`}
              position={[2.5, -1, 0]}
              scale={[1, 1, 1]}
              color={'#888888'}
            />
          </Animated>
        </ManimScene>
        
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
          <button
            onClick={() => setIsPlaying(true)}
            disabled={isPlaying}
            style={{
              padding: '8px 16px',
              backgroundColor: isPlaying ? '#555' : '#2196F3',
              color: '#fff',
              border: 'none',
              borderRadius: '4px',
              cursor: isPlaying ? 'default' : 'pointer',
            }}
          >
            {isPlaying ? 'Playing...' : 'Play Animation'}
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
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
            Reset
          </button>
        </div>
        
        <div style={{ textAlign: 'center', color: '#888', fontSize: '12px' }}>
          <p>Radius: {r} | Area: π × {r}² = {area.toFixed(4)}</p>
        </div>
      </div>
    );
  },
};
