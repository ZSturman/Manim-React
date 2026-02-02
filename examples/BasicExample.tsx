/**
 * ManimReact - Basic Example
 * Demonstrates the core functionality of the library
 */

import React, { useRef, useEffect } from 'react';
import {
  ManimScene,
  Circle,
  Square,
  MathTex,
  Axes,
  FunctionGraph,
  useAnimationEngine,
  create,
  fadeIn,
  fadeOut,
  moveTo,
  rotate,
  succession,
  COLORS,
  type SceneHandle,
  type MobjectHandle,
} from 'manim-react';

/**
 * Basic Animation Example
 * Shows a circle being created and animated
 */
export const BasicExample: React.FC = () => {
  const sceneRef = useRef<SceneHandle>(null);
  const circleRef = useRef<MobjectHandle>(null);

  return (
    <ManimScene ref={sceneRef} showControls width={800} height={450}>
      <Circle
        ref={circleRef}
        radius={1}
        fill={COLORS.BLUE}
        stroke={COLORS.WHITE}
        strokeWidth={2}
      />
    </ManimScene>
  );
};

/**
 * Math Animation Example
 * Shows LaTeX rendering with Pythagorean theorem
 */
export const MathExample: React.FC = () => {
  const sceneRef = useRef<SceneHandle>(null);
  const equationRef = useRef<MobjectHandle>(null);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene || !equationRef.current) return;

    // Play write animation on mount
    const animation = create(equationRef.current, { duration: 2 });
    scene.play([animation]);
  }, []);

  return (
    <ManimScene ref={sceneRef} showControls width={800} height={450}>
      <MathTex
        ref={equationRef}
        tex="a^2 + b^2 = c^2"
        color={COLORS.WHITE}
        fontSize={48}
        position={[0, 0, 0]}
      />
    </ManimScene>
  );
};

/**
 * Graph Example
 * Shows function plotting with axes
 */
export const GraphExample: React.FC = () => {
  const sceneRef = useRef<SceneHandle>(null);

  return (
    <ManimScene ref={sceneRef} showControls width={800} height={450}>
      <Axes
        xRange={[-5, 5]}
        yRange={[-2, 2]}
        showNumbers
        axisColor={COLORS.GRAY}
      />
      <FunctionGraph
        func={(x) => Math.sin(x)}
        xRange={[-5, 5]}
        color={COLORS.YELLOW}
        strokeWidth={3}
      />
    </ManimScene>
  );
};

/**
 * Complex Animation Example
 * Shows multiple objects with sequenced animations
 */
export const ComplexExample: React.FC = () => {
  const sceneRef = useRef<SceneHandle>(null);
  const circleRef = useRef<MobjectHandle>(null);
  const squareRef = useRef<MobjectHandle>(null);
  const textRef = useRef<MobjectHandle>(null);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene || !circleRef.current || !squareRef.current || !textRef.current) return;

    // Create a sequence of animations
    const sequence = succession([
      // First: fade in the circle
      fadeIn(circleRef.current, { duration: 1 }),
      // Then: fade in the square
      fadeIn(squareRef.current, { duration: 1 }),
      // Move circle to the left
      moveTo(circleRef.current, [-3, 0, 0], { duration: 1 }),
      // Move square to the right
      moveTo(squareRef.current, [3, 0, 0], { duration: 1 }),
      // Write the equation
      create(textRef.current, { duration: 2 }),
      // Rotate both shapes
      rotate(circleRef.current, Math.PI * 2, { duration: 2 }),
      rotate(squareRef.current, Math.PI * 2, { duration: 2 }),
    ]);

    scene.play([sequence]);
  }, []);

  return (
    <ManimScene ref={sceneRef} showControls width={800} height={450}>
      <Circle
        ref={circleRef}
        radius={1}
        fill={COLORS.BLUE}
        position={[0, 0, 0]}
        opacity={0}
      />
      <Square
        ref={squareRef}
        size={2}
        fill={COLORS.RED}
        position={[0, 0, 0]}
        opacity={0}
      />
      <MathTex
        ref={textRef}
        tex="\\text{Circle} \\neq \\text{Square}"
        color={COLORS.WHITE}
        position={[0, 2, 0]}
        opacity={0}
      />
    </ManimScene>
  );
};

/**
 * Export Example
 * Shows how to export animations as video
 */
export const ExportExample: React.FC = () => {
  const sceneRef = useRef<SceneHandle>(null);
  const circleRef = useRef<MobjectHandle>(null);

  const handleExport = async () => {
    const scene = sceneRef.current;
    if (!scene) return;

    // Export the scene animation
    await scene.render({
      format: 'webm',
      quality: 0.95,
      onProgress: (progress) => {
        console.log(`Export progress: ${progress.percent}%`);
      },
    });
  };

  return (
    <div>
      <ManimScene ref={sceneRef} showControls width={800} height={450}>
        <Circle
          ref={circleRef}
          radius={1}
          fill={COLORS.PURPLE}
        />
      </ManimScene>
      <button onClick={handleExport} style={{ marginTop: 16 }}>
        Export Video
      </button>
    </div>
  );
};

export default BasicExample;
