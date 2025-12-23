import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { ChevronLeft, ChevronRight, Quote, Camera, Award, Heart } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import Footer from '../components/Footer';

const About = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Image slider data
  const sliderImages = [
     '/assets/about/aboutmesharad.jpg',
    '/assets/about/image-2.png',
    '/assets/about/image-4.png',
    '/assets/about/image-8.png',
    '/assets/about/image-9.png',
    '/assets/about/image77.png',
  ];

  // Auto-play slider - 2-3 seconds interval
  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
    }, 2500); // 2.5 seconds

    return () => clearInterval(interval);
  }, [isAutoPlaying, sliderImages.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
    setIsAutoPlaying(false);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + sliderImages.length) % sliderImages.length);
    setIsAutoPlaying(false);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
  };

  const stats = [
    { icon: Camera, value: '10+', label: 'Years Experience' },
    { icon: Award, value: '500+', label: 'Projects Completed' },
    { icon: Heart, value: '1000+', label: 'Happy Clients' },
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      <Helmet>
        <title>About Dr. Sharad Kumar Vyas - Professional Photographer</title>
        <meta name="description" content="Learn about Dr. Sharad Kumar Vyas, a professional photographer with over 10 years of experience in visual storytelling and premium photography." />
      </Helmet>
      <Navbar searchQuery="" onSearchChange={() => {}} />
      {/* Hero Section with Slider and Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-6 py-4 lg:py-4">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          
          {/* Left Side - Image Slider */}
          <div className="relative order-2 lg:order-1">
            {/* Main Slider Container */}
            <div className="relative h-[400px] sm:h-[500px] lg:h-[600px] rounded-2xl overflow-hidden shadow-2xl bg-gray-900 flex items-center justify-center">
              {/* Images */}
              {sliderImages.map((img, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 transition-all duration-700 ease-in-out flex items-center justify-center ${
                    index === currentSlide
                      ? 'opacity-100 scale-100'
                      : 'opacity-0 scale-105'
                  }`}
                >
                  <img
                    src={img}
                    alt={`Dr. Sharad Kumar Vyas ${index + 1}`}
                    className="max-w-full max-h-full w-auto h-auto object-contain"
                  />
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none"></div>
                </div>
              ))}

              {/* Navigation Arrows */}
              <button
                onClick={prevSlide}
                className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-2 sm:p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 z-10"
                aria-label="Previous slide"
              >
                <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-2 sm:p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 z-10"
                aria-label="Next slide"
              >
                <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>

              {/* Dots Navigation */}
              <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                {sliderImages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`transition-all duration-300 rounded-full ${
                      index === currentSlide
                        ? 'bg-white w-6 sm:w-8 h-2'
                        : 'bg-white/50 w-2 h-2 hover:bg-white/75'
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl"></div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl"></div>
          </div>

          {/* Right Side - Content */}
          <div className="order-1 lg:order-2 space-y-6">
            {/* Title Section */}
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-medium">
                <Camera className="w-4 h-4" />
                <span>About Me</span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                My Name is{' '}
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Dr. Sharad Kumar Vyas
                </span>
              </h1>
              
              <p className="text-xl sm:text-2xl text-gray-600 font-light">
                Passionate for nature and capturing moments through lenses.
              </p>
            </div>

            {/* Main Description */}
            <div className="space-y-4 text-gray-600 text-base sm:text-lg leading-relaxed">
              <p>
                Combining the passion for photography with the job has been credibly rewarding for me. For last more than 10 years, I am following this passion. I started working with the camera as a hobby, but now it has taught me that only a camera can capture this ever moving time.
              </p>
              <p>
                Photography has been a creative outlet that has allowed me to express myself, tell stories and preserve memories.
              </p>
            </div>

            {/* Hindi Quote */}
            <div className="relative bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-xl border-l-4 border-blue-500">
              <Quote className="absolute top-4 right-4 w-8 h-8 text-blue-200" />
              <p className="text-gray-700 text-lg font-medium mb-2">
                तस्वीरें लेना भी जरूरी हैं, जिंदगी में साहेब... !
              </p>
              <p className="text-gray-700 text-lg font-medium mb-3">
                आइने गुजरा हुआ वक्त नहीं बताया करते...!!
              </p>
              <p className="text-right text-gray-600 font-semibold">
                - गुलजार
              </p>
            </div>

            {/* Stats Section */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-6">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={index}
                    className="text-center p-3 sm:p-4 bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                  >
                    <Icon className="w-6 h-6 sm:w-8 sm:h-8 mx-auto mb-2 text-blue-600" />
                    <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900">{stat.value}</div>
                    <div className="text-xs sm:text-sm text-gray-600 mt-1">{stat.label}</div>
                  </div>
                );
              })}
            </div>

            {/* CTA Button */}
            <div className="pt-4">
              <button className="group relative w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-full overflow-hidden transition-all duration-300 hover:shadow-2xl hover:scale-105">
                <span className="relative z-10 flex items-center justify-center gap-2">
                  View My Work
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Additional Info Section */}
      {/* <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              Why Choose Me?
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              With over a decade of experience in capturing life's precious moments, I bring a unique blend of technical expertise and artistic vision to every project. My goal is not just to take photographs, but to tell stories that will be cherished for generations.
            </p>
          </div>
        </div>
      </div> */}
      <Footer />
    </div>
  );
};

export default About;