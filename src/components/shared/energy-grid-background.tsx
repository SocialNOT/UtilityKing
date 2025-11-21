"use client";

import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';

interface Line {
  id: number;
  left: string;
  duration: number;
  delay: number;
}

const EnergyGridBackground = () => {
  const [lines, setLines] = useState<Line[]>([]);
  const numLines = 50;

  useEffect(() => {
    // Generate lines only on the client side to prevent hydration mismatch
    const generatedLines = Array.from({ length: numLines }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      duration: Math.random() * 5 + 5, // 5 to 10 seconds
      delay: Math.random() * 5,
    }));
    setLines(generatedLines);
  }, []); // Empty dependency array ensures this runs only once on the client

  return (
    <div className="absolute inset-0 z-0 overflow-hidden bg-primary/80">
      <div className="relative h-full w-full">
        {lines.map(line => (
          <motion.div
            key={line.id}
            className="absolute top-0 h-full w-px bg-gradient-to-b from-transparent via-accent/50 to-transparent"
            style={{
              left: line.left,
            }}
            initial={{ y: '-100%', opacity: 0 }}
            animate={{ y: ['-100%', '100%'], opacity: [0, 1, 0] }}
            transition={{
              duration: line.duration,
              delay: line.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default EnergyGridBackground;
