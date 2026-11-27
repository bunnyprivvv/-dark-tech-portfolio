import React from 'react';
import SplineViewer from './SplineViewer';

const Scene = () => {
  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
    >
      {/* 3D Canvas with cinematic dark-tech color grading filter */}
      <div
        style={{
          width: '100%',
          height: '100%',
          opacity: 0.52,
          filter: 'brightness(0.7) contrast(1.2) saturate(1.1)',
          mixBlendMode: 'screen',
        }}
      >
        <SplineViewer sceneUrl="https://prod.spline.design/FkXfppfybo8wiC-r/scene.splinecode" />
      </div>

      {/* Cinematic dark radial vignette overlay to blend 3D canvas seamlessly into dark obsidian space */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at 50% 35%, transparent 20%, rgba(7, 9, 14, 0.6) 60%, #07090E 95%)',
          pointerEvents: 'none',
        }}
      />
    </div>
  );
};

export default Scene;
