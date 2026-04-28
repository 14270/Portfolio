import React, { useEffect, useState, useMemo } from 'react';

const StarBackground = () => {
  const [windowSize, setWindowSize] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 1000,
    height: typeof window !== 'undefined' ? window.innerHeight : 1000,
  });

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const stars = useMemo(() => {
    const newStars = [];
    const starCount = Math.floor((windowSize.width * windowSize.height) / 10000);
    const maxStars = Math.min(starCount, 150); // Increased for better visibility

    for (let i = 0; i < maxStars; i++) {
      // Depth simulation
      const depth = Math.random(); 
      
      // Width is thicker (2px to 4.5px)
      const width = depth * 2.5 + 2; 
      
      // Height represents the "trail" of the falling star/rain (30px to 80px)
      const height = depth * 50 + 30; 
      
      // Slower, calm speed (10s to 25s)
      const speed = (1 - depth) * 15 + 10; 
      
      newStars.push({
        id: i,
        x: Math.random() * 100, 
        y: Math.random() * -100, // random start above screen
        width: width,
        height: height,
        speed: speed,
        delay: Math.random() * -20, // Random start time
        baseOpacity: depth * 0.5 + 0.5 // Increased opacity for better visibility
      });
    }
    return newStars;
  }, [windowSize.width, windowSize.height]);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none bg-transparent">
      {stars.map((star) => (
        <div
          key={star.id}
          className="absolute rounded-full"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.width}px`,
            height: `${star.height}px`,
            opacity: star.baseOpacity,
            // Linear gradient: transparent at top, bright white at the bottom tip
            background: `linear-gradient(to bottom, transparent 0%, rgba(255, 255, 255, 0.1) 40%, rgba(255, 255, 255, 0.8) 80%, #ffffff 100%)`,
            animation: `fall ${star.speed}s linear ${star.delay}s infinite`,
            // Removed boxShadow as requested
          }}
        />
      ))}
    </div>
  );
};

export default StarBackground;
