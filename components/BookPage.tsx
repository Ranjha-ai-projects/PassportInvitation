
import React from 'react';
import { motion } from 'framer-motion';

interface BookPageProps {
  index: number;
  currentPage: number;
  zIndex: number;
  isFlipped: boolean;
  frontContent: React.ReactNode;
  backContent: React.ReactNode;
}

const BookPage: React.FC<BookPageProps> = ({ 
  index, 
  zIndex, 
  isFlipped, 
  frontContent, 
  backContent 
}) => {
  // We want the z-index to change right as the page is vertical (90deg)
  // to prevent layering artifacts.
  const dynamicZIndex = isFlipped ? index : zIndex;

  return (
    <motion.div
      className="absolute inset-0 w-full h-full preserve-3d"
      initial={false}
      animate={{ 
        rotateY: isFlipped ? -180 : 0,
        zIndex: dynamicZIndex
      }}
      transition={{ 
        type: "spring", 
        stiffness: 60, 
        damping: 22,
        mass: 0.8 // Lighter mass for snappier response
      }}
      style={{ 
        transformOrigin: "left center",
      }}
    >
      {/* Front Face (Right side when closed) */}
      <div className="absolute inset-0 w-full h-full backface-hidden rounded-r-lg overflow-hidden shadow-2xl border-l border-black/5">
        {frontContent}
        
        {/* Subtle Spine Shadow - Lightened per request */}
        <div className="absolute top-0 left-0 w-8 h-full bg-gradient-to-r from-black/10 to-transparent pointer-events-none" />
        <div className="absolute top-0 left-0 w-[1px] h-full bg-white/5 pointer-events-none" />
        
        {/* Flip Shadow Overlay - Drastically lightened for natural look */}
        <motion.div 
          className="absolute inset-0 bg-black/20 pointer-events-none"
          animate={{ opacity: isFlipped ? 1 : 0 }}
          transition={{ duration: 0.4 }}
        />
      </div>

      {/* Back Face (Left side when open) */}
      <div 
        className="absolute inset-0 w-full h-full backface-hidden rounded-l-lg overflow-hidden shadow-2xl"
        style={{ transform: "rotateY(180deg)" }}
      >
        {backContent}
        
        {/* Subtle Spine Shadow (Left) - Lightened per request */}
        <div className="absolute top-0 right-0 w-8 h-full bg-gradient-to-l from-black/15 to-transparent pointer-events-none" />
        <div className="absolute top-0 right-0 w-[1px] h-full bg-black/10 pointer-events-none" />
        
        {/* Flip Back Shadow Overlay - Lightened */}
        <motion.div 
          className="absolute inset-0 bg-black/20 pointer-events-none"
          animate={{ opacity: isFlipped ? 0 : 1 }}
          transition={{ duration: 0.4 }}
        />
      </div>
    </motion.div>
  );
};

export default BookPage;
