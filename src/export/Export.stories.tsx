/**
 * Export Stories
 * Test export functionality and components
 * 
 * TODO: Add API documentation for export functions
 * TODO: Add export configuration examples
 * TODO: Add format comparison examples
 */

import type { Meta, StoryObj } from '@storybook/react';
import { useRef, useEffect } from 'react';
import { ManimScene } from '../components/Scene/ManimScene';
import { Circle } from '../mobjects/geometry/Circle';
import { MathTex } from '../mobjects/text/MathTex';
import { Text } from '../mobjects/text/Text';
import { COLORS } from '../core/constants';
import { create, rotate } from '../animations';
import type { MobjectHandle, SceneHandle } from '../core/types';

const meta: Meta = {
  title: 'Export/ExportFunctionality',
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

/**
 * Basic scene ready for export
 * Note: Actual export functionality requires user interaction
 */
export const SceneReadyForExport: Story = {
  render: () => {
    const sceneRef = useRef<SceneHandle>(null);
    const circleRef = useRef<MobjectHandle>(null);

    useEffect(() => {
      if (!circleRef.current) return;
      create(circleRef.current, { duration: 2 });
    }, []);

    return (
      <div style={{ textAlign: 'center' }}>
        <ManimScene ref={sceneRef} width={800} height={450} showControls>
          <Circle
            ref={circleRef}
            radius={2}
            style={{ fillColor: COLORS.BLUE, strokeColor: COLORS.WHITE, strokeWidth: 3 }}
          />
        </ManimScene>
        <div style={{ marginTop: '16px', color: '#666' }}>
          <p>This scene can be exported using scene.render() method</p>
          <p>Supported formats: WebM, MP4, GIF, PNG sequence</p>
        </div>
      </div>
    );
  },
};

/**
 * Complex animation for export testing
 */
export const ComplexAnimationForExport: Story = {
  render: () => {
    const sceneRef = useRef<SceneHandle>(null);
    const circleRef = useRef<MobjectHandle>(null);
    const mathRef = useRef<MobjectHandle>(null);

    useEffect(() => {
      if (!circleRef.current || !mathRef.current) return;

      // Parallel animations
      rotate(circleRef.current, Math.PI * 2, { duration: 3 });
      create(mathRef.current, { duration: 2, delay: 0.5 });
    }, []);

    return (
      <div style={{ textAlign: 'center' }}>
        <ManimScene ref={sceneRef} width={800} height={450} showControls>
          <Circle
            ref={circleRef}
            radius={1.5}
            style={{ fillColor: COLORS.PURPLE, strokeColor: COLORS.WHITE, strokeWidth: 2 }}
            position={[0, 1, 0]}
          />
          <MathTex
            ref={mathRef}
            formula="e^{i\pi} + 1 = 0"
            fontSize={36}
            style={{ fillColor: COLORS.YELLOW }}
            position={[0, -1.5, 0]}
          />
        </ManimScene>
        <div style={{ marginTop: '16px', color: '#666' }}>
          <p>Complex animation with multiple mobjects</p>
          <p>Use scene.render() to export this animation</p>
        </div>
      </div>
    );
  },
};

/**
 * Static frame for PNG export
 */
export const StaticFrameForPNG: Story = {
  render: () => (
    <div style={{ textAlign: 'center' }}>
      <ManimScene width={800} height={450} showControls={false}>
        <Text
          text="Static Frame"
          fontSize={48}
          fontWeight="bold"
          style={{ fillColor: COLORS.BLUE }}
          position={[0, 1, 0]}
        />
        <MathTex
          formula="\sum_{n=1}^{\infty} \frac{1}{n^2} = \frac{\pi^2}{6}"
          fontSize={36}
          style={{ fillColor: COLORS.WHITE }}
          position={[0, -1, 0]}
        />
      </ManimScene>
      <div style={{ marginTop: '16px', color: '#666' }}>
        <p>Perfect for single frame PNG export</p>
        <p>Use exportToPNG() for static frames</p>
      </div>
    </div>
  ),
};

/**
 * Export usage example (documentation)
 */
export const ExportUsageExample: Story = {
  render: () => (
    <div style={{ padding: '32px', maxWidth: '800px', margin: '0 auto' }}>
      <h2 style={{ color: COLORS.BLUE, marginBottom: '16px' }}>How to Export Animations</h2>
      
      <div style={{ marginBottom: '24px' }}>
        <h3 style={{ color: COLORS.WHITE, marginBottom: '8px' }}>1. Using scene.render()</h3>
        <pre style={{ 
          background: '#1a1a1a', 
          padding: '16px', 
          borderRadius: '8px',
          overflow: 'auto',
          fontSize: '14px',
          color: '#ddd'
        }}>
{`const sceneRef = useRef<SceneHandle>(null);

const handleExport = async () => {
  const scene = sceneRef.current;
  if (!scene) return;

  await scene.render({
    format: 'webm',        // 'webm', 'mp4', 'gif', 'png-sequence'
    quality: 0.95,         // 0-1
    fps: 60,               // frames per second
    onProgress: (progress) => {
      console.log(\`\${progress.percent}%\`);
    },
  });
};

<button onClick={handleExport}>Export Video</button>`}
        </pre>
      </div>

      <div style={{ marginBottom: '24px' }}>
        <h3 style={{ color: COLORS.WHITE, marginBottom: '8px' }}>2. Using useVideoExport hook</h3>
        <pre style={{ 
          background: '#1a1a1a', 
          padding: '16px', 
          borderRadius: '8px',
          overflow: 'auto',
          fontSize: '14px',
          color: '#ddd'
        }}>
{`const { exportToVideo, isExporting, progress } = useVideoExport();

const handleExport = async () => {
  await exportToVideo(sceneRef.current, {
    format: 'webm',
    quality: 0.95,
  });
};`}
        </pre>
      </div>

      <div>
        <h3 style={{ color: COLORS.WHITE, marginBottom: '8px' }}>3. Export formats</h3>
        <ul style={{ color: '#999', lineHeight: '1.8' }}>
          <li><strong style={{ color: COLORS.GREEN }}>WebM</strong> - Best for web, good compression</li>
          <li><strong style={{ color: COLORS.BLUE }}>MP4</strong> - Universal compatibility</li>
          <li><strong style={{ color: COLORS.YELLOW }}>GIF</strong> - Animated, large file size</li>
          <li><strong style={{ color: COLORS.PURPLE }}>PNG Sequence</strong> - Frame-by-frame images</li>
        </ul>
      </div>
    </div>
  ),
};

/**
 * Export feature availability
 */
export const ExportFeatureSupport: Story = {
  render: () => (
    <div style={{ padding: '32px', maxWidth: '800px', margin: '0 auto' }}>
      <h2 style={{ color: COLORS.BLUE, marginBottom: '24px' }}>Export Features</h2>
      
      <div style={{ marginBottom: '24px' }}>
        <h3 style={{ color: COLORS.WHITE, marginBottom: '12px' }}>✓ Supported Features</h3>
        <ul style={{ color: '#999', lineHeight: '1.8' }}>
          <li>Multiple format export (WebM, MP4, GIF, PNG)</li>
          <li>Progress tracking during export</li>
          <li>Quality settings (0-1)</li>
          <li>FPS configuration</li>
          <li>Browser-based export (no server required)</li>
          <li>FFmpeg.wasm integration</li>
          <li>Canvas-based frame capture</li>
        </ul>
      </div>

      <div>
        <h3 style={{ color: COLORS.WHITE, marginBottom: '12px' }}>⚠️ Requirements</h3>
        <ul style={{ color: '#999', lineHeight: '1.8' }}>
          <li>Modern browser with WebCodecs or MediaRecorder support</li>
          <li>Sufficient memory for video encoding</li>
          <li>FFmpeg.wasm loaded for some formats</li>
          <li>Cross-origin isolation for SharedArrayBuffer (optional)</li>
        </ul>
      </div>
    </div>
  ),
};
