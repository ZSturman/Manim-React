/**
 * ManimReact - 3Blue1Brown Style Example
 * Recreates a classic 3b1b animation demonstrating the Pythagorean theorem
 */

import React, { useRef, useEffect } from 'react';
import {
  ManimScene,
  Circle,
  Square,
  Line,
  Arrow,
  Polygon,
  MathTex,
  Text,
  Axes,
  FunctionGraph,
  Dot,
  useAnimationEngine,
  create,
  fadeIn,
  fadeOut,
  moveTo,
  rotate,
  transform,
  indicate,
  succession,
  animationGroup,
  laggedStart,
  wait,
  COLORS,
  UP, DOWN, LEFT, RIGHT,
  PI,
  type SceneHandle,
  type MobjectHandle,
} from 'manim-react';

/**
 * Pythagorean Theorem Visualization
 * A 3Blue1Brown style proof animation
 */
export const PythagoreanProof: React.FC = () => {
  const sceneRef = useRef<SceneHandle>(null);
  
  // Triangle vertices
  const triangleRef = useRef<MobjectHandle>(null);
  
  // Squares on each side
  const squareARef = useRef<MobjectHandle>(null);
  const squareBRef = useRef<MobjectHandle>(null);
  const squareCRef = useRef<MobjectHandle>(null);
  
  // Labels
  const labelARef = useRef<MobjectHandle>(null);
  const labelBRef = useRef<MobjectHandle>(null);
  const labelCRef = useRef<MobjectHandle>(null);
  
  // Equation
  const equationRef = useRef<MobjectHandle>(null);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;

    const refs = [
      triangleRef.current,
      squareARef.current,
      squareBRef.current,
      squareCRef.current,
      labelARef.current,
      labelBRef.current,
      labelCRef.current,
      equationRef.current,
    ];

    if (refs.some((ref) => !ref)) return;

    // Build the animation sequence
    const animation = succession([
      // Draw the triangle
      create(triangleRef.current!, { duration: 1.5 }),
      wait(0.5),
      
      // Add labels
      animationGroup([
        fadeIn(labelARef.current!, { duration: 0.5 }),
        fadeIn(labelBRef.current!, { duration: 0.5 }),
        fadeIn(labelCRef.current!, { duration: 0.5 }),
      ]),
      wait(0.5),
      
      // Draw squares on each side
      laggedStart([
        create(squareARef.current!, { duration: 1 }),
        create(squareBRef.current!, { duration: 1 }),
        create(squareCRef.current!, { duration: 1 }),
      ], { lagRatio: 0.5 }),
      wait(0.5),
      
      // Highlight the squares
      animationGroup([
        indicate(squareARef.current!, { duration: 0.5 }),
        indicate(squareBRef.current!, { duration: 0.5 }),
      ]),
      wait(0.3),
      indicate(squareCRef.current!, { duration: 0.5 }),
      wait(0.5),
      
      // Show the equation
      create(equationRef.current!, { duration: 2 }),
      wait(1),
    ]);

    scene.play([animation]);
  }, []);

  // Triangle vertices (3-4-5 right triangle)
  const A: [number, number, number] = [-2, -1, 0];
  const B: [number, number, number] = [1, -1, 0];
  const C: [number, number, number] = [-2, 2, 0];

  return (
    <ManimScene ref={sceneRef} showControls width={800} height={450}>
      {/* Right triangle */}
      <Polygon
        ref={triangleRef}
        points={[A, B, C]}
        fill={COLORS.BLUE}
        fillOpacity={0.3}
        stroke={COLORS.WHITE}
        strokeWidth={3}
      />

      {/* Square on side a (opposite to A) */}
      <Square
        ref={squareARef}
        size={3}
        position={[1, 0.5, 0]}
        fill={COLORS.RED}
        fillOpacity={0.5}
        stroke={COLORS.RED}
        strokeWidth={2}
        rotation={Math.atan2(3, 4)}
        opacity={0}
      />

      {/* Square on side b */}
      <Square
        ref={squareBRef}
        size={4}
        position={[-4, 0.5, 0]}
        fill={COLORS.GREEN}
        fillOpacity={0.5}
        stroke={COLORS.GREEN}
        strokeWidth={2}
        opacity={0}
      />

      {/* Square on side c (hypotenuse) */}
      <Square
        ref={squareCRef}
        size={5}
        position={[1.5, 3, 0]}
        fill={COLORS.YELLOW}
        fillOpacity={0.5}
        stroke={COLORS.YELLOW}
        strokeWidth={2}
        rotation={Math.atan2(3, 4)}
        opacity={0}
      />

      {/* Labels */}
      <MathTex
        ref={labelARef}
        tex="a"
        color={COLORS.RED}
        position={[-0.5, -1.5, 0]}
        fontSize={24}
        opacity={0}
      />
      <MathTex
        ref={labelBRef}
        tex="b"
        color={COLORS.GREEN}
        position={[-2.5, 0.5, 0]}
        fontSize={24}
        opacity={0}
      />
      <MathTex
        ref={labelCRef}
        tex="c"
        color={COLORS.YELLOW}
        position={[0.5, 1, 0]}
        fontSize={24}
        opacity={0}
      />

      {/* Equation */}
      <MathTex
        ref={equationRef}
        tex="a^2 + b^2 = c^2"
        color={COLORS.WHITE}
        position={[0, -3, 0]}
        fontSize={36}
        opacity={0}
      />
    </ManimScene>
  );
};

/**
 * Euler's Identity Animation
 * e^(iπ) + 1 = 0
 */
export const EulersIdentity: React.FC = () => {
  const sceneRef = useRef<SceneHandle>(null);
  
  const titleRef = useRef<MobjectHandle>(null);
  const identityRef = useRef<MobjectHandle>(null);
  const circleRef = useRef<MobjectHandle>(null);
  const arrowRef = useRef<MobjectHandle>(null);
  const pointRef = useRef<MobjectHandle>(null);
  const labelRef = useRef<MobjectHandle>(null);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;

    const refs = [
      titleRef.current,
      identityRef.current,
      circleRef.current,
      arrowRef.current,
      pointRef.current,
      labelRef.current,
    ];

    if (refs.some((ref) => !ref)) return;

    const animation = succession([
      // Title
      create(titleRef.current!, { duration: 1 }),
      wait(0.5),
      
      // Draw unit circle
      create(circleRef.current!, { duration: 1.5 }),
      wait(0.3),
      
      // Draw arrow from origin to -1
      create(arrowRef.current!, { duration: 1 }),
      wait(0.3),
      
      // Mark the point
      fadeIn(pointRef.current!, { duration: 0.5 }),
      fadeIn(labelRef.current!, { duration: 0.5 }),
      wait(0.5),
      
      // Move title up and show identity
      moveTo(titleRef.current!, [0, 3, 0], { duration: 0.5 }),
      create(identityRef.current!, { duration: 2 }),
      wait(0.5),
      
      // Indicate the identity
      indicate(identityRef.current!, { duration: 1 }),
    ]);

    scene.play([animation]);
  }, []);

  return (
    <ManimScene ref={sceneRef} showControls width={800} height={450}>
      {/* Title */}
      <Text
        ref={titleRef}
        text="Euler's Identity"
        color={COLORS.WHITE}
        fontSize={32}
        fontWeight="bold"
        position={[0, 2, 0]}
        opacity={0}
      />

      {/* Unit circle */}
      <Circle
        ref={circleRef}
        radius={2}
        fill="none"
        stroke={COLORS.BLUE}
        strokeWidth={2}
        position={[0, 0, 0]}
      />

      {/* Arrow from origin to e^(iπ) = -1 */}
      <Arrow
        ref={arrowRef}
        start={[0, 0, 0]}
        end={[-2, 0, 0]}
        color={COLORS.YELLOW}
        strokeWidth={3}
      />

      {/* Point at -1 */}
      <Dot
        ref={pointRef}
        position={[-2, 0, 0]}
        radius={0.1}
        color={COLORS.RED}
        opacity={0}
      />

      {/* Label */}
      <MathTex
        ref={labelRef}
        tex="e^{i\\pi} = -1"
        color={COLORS.YELLOW}
        position={[-2, -0.5, 0]}
        fontSize={20}
        opacity={0}
      />

      {/* The identity */}
      <MathTex
        ref={identityRef}
        tex="e^{i\\pi} + 1 = 0"
        color={COLORS.WHITE}
        position={[0, -2.5, 0]}
        fontSize={36}
        opacity={0}
      />
    </ManimScene>
  );
};

/**
 * Derivative Visualization
 * Shows the concept of a derivative as a limit
 */
export const DerivativeVisualization: React.FC = () => {
  const sceneRef = useRef<SceneHandle>(null);
  
  const axesRef = useRef<MobjectHandle>(null);
  const graphRef = useRef<MobjectHandle>(null);
  const secantRef = useRef<MobjectHandle>(null);
  const tangentRef = useRef<MobjectHandle>(null);
  const formulaRef = useRef<MobjectHandle>(null);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;

    const refs = [
      axesRef.current,
      graphRef.current,
      formulaRef.current,
    ];

    if (refs.some((ref) => !ref)) return;

    const animation = succession([
      // Draw axes
      create(axesRef.current!, { duration: 1 }),
      wait(0.3),
      
      // Draw function
      create(graphRef.current!, { duration: 1.5 }),
      wait(0.5),
      
      // Show formula
      fadeIn(formulaRef.current!, { duration: 1 }),
    ]);

    scene.play([animation]);
  }, []);

  return (
    <ManimScene ref={sceneRef} showControls width={800} height={450}>
      {/* Coordinate axes */}
      <Axes
        ref={axesRef}
        xRange={[-1, 5]}
        yRange={[-1, 10]}
        showNumbers
        axisColor={COLORS.GRAY}
      />

      {/* Function f(x) = x² */}
      <FunctionGraph
        ref={graphRef}
        func={(x) => x * x}
        xRange={[-0.5, 3.5]}
        color={COLORS.BLUE}
        strokeWidth={3}
      />

      {/* Derivative formula */}
      <MathTex
        ref={formulaRef}
        tex="f'(x) = \\lim_{h \\to 0} \\frac{f(x+h) - f(x)}{h}"
        color={COLORS.WHITE}
        position={[2.5, 8, 0]}
        fontSize={24}
        opacity={0}
      />
    </ManimScene>
  );
};

export default PythagoreanProof;
