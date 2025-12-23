import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const CinematicPhotoReel = () => {
  const row1Ref = useRef(null);
  const row2Ref = useRef(null);
  const row3Ref = useRef(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  // All images combined for mobile slider
  const allImages = [
    '/assets/hero/A27I3498.jpg',
    '/assets/hero/A27I5301.jpg',
    '/assets/hero/A27I5764.jpg',
    '/assets/hero/A27I5770.jpg',
    '/assets/hero/A27I5951.jpg',
    '/assets/hero/A27I4624.jpg',
    '/assets/hero/A27I4819.jpg',
    '/assets/hero/A27I5069.jpg',
    '/assets/hero/A27I5976.jpg',
    '/assets/hero/A27I6557.jpg',
    '/assets/hero/A27I2773.jpg',
    '/assets/hero/A27I3087.jpg',
    '/assets/hero/A27I3118.jpg',
    '/assets/hero/A27I3377.jpg',
    '/assets/hero/A27I5775.jpg',
  ];

  // Detect mobile device
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Auto-slide for mobile
  useEffect(() => {
    if (isMobile) {
      const interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % allImages.length);
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [isMobile, allImages.length]);

  // Desktop animation
  useEffect(() => {
    if (isMobile) return;

    let animationId;
    let position1 = 0;
    let position2 = 0;
    let position3 = 0;

    const animate = () => {
      if (!isPaused) {
        position1 += 0.4;
        position2 += 0.3;
        position3 += 0.35;

        [
          { ref: row1Ref, pos: position1, setter: (v) => position1 = v },
          { ref: row2Ref, pos: position2, setter: (v) => position2 = v },
          { ref: row3Ref, pos: position3, setter: (v) => position3 = v }
        ].forEach(row => {
          if (row.ref.current) {
            const width = row.ref.current.scrollWidth / 2;
            if (row.pos >= width) row.setter(0);
            row.ref.current.style.transform = `translate3d(-${row.pos}px, 0, 0)`;
          }
        });
      }
      animationId = requestAnimationFrame(animate);
    };

    animate();
    return () => cancelAnimationFrame(animationId);
  }, [isPaused, isMobile]);

  const row1Images = [
    '/assets/hero/A27I3498.jpg',
    '/assets/hero/A27I5301.jpg',
    '/assets/hero/A27I5764.jpg',
    '/assets/hero/A27I5770.jpg',
    '/assets/hero/A27I5951.jpg',
  ];

  const row2Images = [
    '/assets/hero/A27I4624.jpg',
    '/assets/hero/A27I4819.jpg',
    '/assets/hero/A27I5069.jpg',
    '/assets/hero/A27I5976.jpg',
    '/assets/hero/A27I6557.jpg',
  ];

  const row3Images = [
    '/assets/hero/A27I2773.jpg',
    '/assets/hero/A27I3087.jpg',
    '/assets/hero/A27I3118.jpg',
    '/assets/hero/A27I3377.jpg',
    '/assets/hero/A27I5775.jpg',
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % allImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + allImages.length) % allImages.length);
  };

  const renderRow = (images, ref, rowId) => (
    <div 
      className="overflow-hidden py-2"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div 
        ref={ref}
        className="flex gap-6 items-center"
        style={{ 
          willChange: 'transform',
          width: 'max-content'
        }}
      >
        {[...images, ...images].map((url, idx) => (
          <div
            key={`${rowId}-${idx}`}
            className="relative flex-shrink-0 rounded-xl overflow-hidden shadow-lg bg-transparent group cursor-pointer transition-transform duration-500 hover:scale-[1.03] hover:z-30"
          >
            <img
              src={url}
              alt="Photography"
              className="h-[30vh] w-auto object-cover block"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </div>
  );

  // Mobile Slider View
  if (isMobile) {
    return (
      <div className="relative w-full h-screen overflow-hidden bg-black flex items-center justify-center">
        {/* Slider Container */}
        <div className="relative w-full h-full flex items-center justify-center">
          {allImages.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 flex items-center justify-center transition-opacity duration-500 ${
                index === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img
                src={image}
                alt={`Slide ${index + 1}`}
                className="max-w-full max-h-full w-auto h-auto object-contain"
              />
              {/* Gradient Overlay - only on edges */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/20 pointer-events-none" />
            </div>
          ))}
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white/20 backdrop-blur-sm p-2 rounded-full hover:bg-white/30 transition-all"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-6 h-6 text-white" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white/20 backdrop-blur-sm p-2 rounded-full hover:bg-white/30 transition-all"
          aria-label="Next slide"
        >
          <ChevronRight className="w-6 h-6 text-white" />
        </button>

        {/* Dot Indicators */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex gap-2">
          {allImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentSlide 
                  ? 'bg-white w-8' 
                  : 'bg-white/50 hover:bg-white/75'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Optional: Text Overlay */}
        {/* <div className="absolute bottom-24 left-0 right-0 z-10 text-center px-6">
          <h2 className="text-white text-2xl font-bold mb-2 drop-shadow-lg">
            Luxury Sofas for Every Home
          </h2>
          <button className="bg-white text-black px-6 py-2 rounded-full font-semibold hover:bg-gray-100 transition-all shadow-lg">
            View Collection
          </button>
        </div> */}
      </div>
    );
  }

  // Desktop View (Original scrolling rows)
  return (
    <div className="relative w-full h-screen overflow-hidden bg-black">
      <div className="absolute inset-0 flex flex-col justify-center gap-4 md:gap-2">
        {renderRow(row1Images, row1Ref, 'row1')}
        {renderRow(row2Images, row2Ref, 'row2')}
        {renderRow(row3Images, row3Ref, 'row3')}
      </div>
    </div>
  );
};

export default CinematicPhotoReel;