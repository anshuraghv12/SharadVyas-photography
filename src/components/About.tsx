import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Quote, Camera, Award, Heart, ExternalLink } from 'lucide-react';

// Animated Counter Component
const Counter = ({ target, duration = 2000 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = parseInt(target.substring(0, target.length - 1)) || parseInt(target);
    const increment = end / (duration / 16);
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [target, duration]);

  const suffix = target.includes('+') ? '+' : target.includes('K') ? 'K+' : '';
  return <span>{count}{suffix}</span>;
};

const ProfessionalAbout = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const sliderImages = [
    '/assets/about/aboutmesharad.jpg',
    '/assets/about/image-2.png',
    '/assets/about/image-4.png',
    '/assets/about/image-8.png',
    '/assets/about/image-9.png',
    '/assets/about/image77.png',
  ];

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, sliderImages.length]);

  const stats = [
    { icon: Camera, value: '10+', label: 'Years of Vision' },
    { icon: Award, value: '500+', label: 'Stills Captured' },
    { icon: Heart, value: '1K+', label: 'Stories Told' },
  ];

  return (
    <div className="min-h-screen bg-black text-gray-100 selection:bg-blue-600 selection:text-white pb-4">
      
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-24 relative">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">
          
          {/* LEFT SIDE: Image + Live Stats Underneath */}
          <div className="w-full lg:w-[45%]">
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-gray-800 shadow-2xl">
              {sliderImages.map((img, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 transition-all duration-1000 ${
                    index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-110'
                  }`}
                >
                  <img src={img} alt="Portfolio" className="w-full h-full object-cover" loading="lazy" />
                </div>
              ))}
              
              <div className="absolute bottom-6 right-6 flex gap-3 z-20">
                <button 
                  onClick={() => {setCurrentSlide(prev => (prev - 1 + sliderImages.length) % sliderImages.length); setIsAutoPlaying(false);}}
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-black/20 backdrop-blur-md text-white hover:bg-white hover:text-black transition-all"
                >
                  <ChevronLeft size={18} />
                </button>
                <button 
                  onClick={() => {setCurrentSlide(prev => (prev + 1) % sliderImages.length); setIsAutoPlaying(false);}}
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-black/20 backdrop-blur-md text-white hover:bg-white hover:text-black transition-all"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>

            {/* ENHANCED LIVE STATS - Directly under the image */}
            <div className="mt-10 grid grid-cols-3 gap-2 border-t border-gray-700 pt-8">
              {stats.map((stat, i) => (
                <div key={i} className="text-center group">
                  <div className="text-3xl md:text-4xl font-light text-gray-100 tracking-tighter group-hover:text-blue-400 transition-colors">
                    <Counter target={stat.value} />
                  </div>
                  <div className="text-[9px] md:text-[10px] uppercase tracking-[0.2em] font-bold text-gray-500 mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT SIDE: Content */}
          <div className="w-full lg:w-[55%]">
            <div className="space-y-8">
              <header className="space-y-4">
                <div className="flex items-center gap-4 text-xs font-bold tracking-[0.3em] uppercase text-blue-400">
                  <span className=""></span>
                  The Artist Behind The Lens
                </div>
                <h1 className="text-5xl lg:text-7xl font-light tracking-tight text-gray-100 leading-[1.1]">
                  Dr. Sharad <br />
                  <span className="italic font-serif text-blue-400">Kumar Vyas</span>
                </h1>
              </header>

              <div className="space-y-6 text-lg text-gray-400 font-light leading-relaxed max-w-xl">
                <p className="first-letter:text-5xl first-letter:font-serif first-letter:mr-3 first-letter:float-left first-letter:text-gray-100">
                  Combining the passion for photography with my professional journey has been incredibly rewarding. For over a decade, I’ve pursued the art of visual storytelling, transforming a simple hobby into a profound realization.
                </p>
                <p>
                  My camera isn't just equipment; it's a witness to the ever-moving stream of time, capturing the soul of nature and human emotion in a single frame.
                </p>
              </div>

              {/* Hindi Quote Card */}
              <div className="bg-gray-800 p-8 rounded-3xl border border-gray-700 shadow-sm relative group overflow-hidden">
                <div className="relative z-10">
                  <p className="text-xl font-medium text-gray-200 italic">
                    "तस्वीरें लेना भी जरूरी हैं, जिंदगी में साहेब... ! <br />
                    आइने गुजरा हुआ वक्त नहीं बताया करते...!!"
                  </p>
                  <footer className="text-sm font-bold text-blue-400 tracking-widest uppercase mt-4">— Gulzar</footer>
                </div>
              </div>

              {/* <div className="flex items-center gap-6 pt-6">
                <button className="px-8 py-4 bg-gray-100 text-gray-900 rounded-full flex items-center gap-2 hover:bg-blue-600 hover:text-white transition-all duration-300 shadow-lg shadow-gray-800">
                  Explore Work <ExternalLink size={16} />
                </button>
              </div> */}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProfessionalAbout;


