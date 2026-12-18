import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import './HeroSlider.css';

// Import hero images from assets
import img5 from '../assets/img5.jpg';
import img1 from '../assets/img1.png';
import img2 from '../assets/img2.jpg';
import img3 from '../assets/img3.png';
import img4 from '../assets/img4.jpg';

export default function HeroSlider() {
  const slides = [
    {
      image: img5,
      title: 'Welcome to Glow & Charm',
      subtitle: 'Your Ultimate Destination for Cute, Mini & Aesthetic Beauty Essentials',
      cta: 'Shop Now',
    },
    {
      image: img1,
      title: 'Premium Beauty Products',
      subtitle: 'Discover our exclusive collection of mini and aesthetic beauty items',
      cta: 'Explore',
    },
    {
      image: img2,
      title: 'Aesthetic Perfection',
      subtitle: 'Every product handpicked for your unique style',
      cta: 'Browse',
    },
    {
      image: img3,
      title: 'Miniature Magic',
      subtitle: 'Compact size, maximum charm and beauty',
      cta: 'Discover',
    },
    {
      image: img4,
      title: 'Glow Up Your Style',
      subtitle: 'Transform your beauty routine with our curated collection',
      cta: 'Shop',
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoplay, setIsAutoplay] = useState(true);

  // Auto-advance slides
  useEffect(() => {
    if (!isAutoplay) return;
    
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [isAutoplay, slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setIsAutoplay(false);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setIsAutoplay(false);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
    setIsAutoplay(false);
  };

  return (
    <div className="hero-slider-container">
      {/* Slides */}
      <div className="hero-slider">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`slide ${index === currentSlide ? 'active' : ''}`}
            style={{
              backgroundImage: `url(${slide.image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            {/* Dark overlay for better text readability */}
            <div className="slide-overlay"></div>

            {/* Slide content */}
            <div className="slide-content">
              <h1 className="slide-title">{slide.title}</h1>
              <p className="slide-subtitle">{slide.subtitle}</p>
              <Link to="/products" className="slide-cta">
                {slide.cta}
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        className="slider-arrow prev-arrow"
        onClick={prevSlide}
        aria-label="Previous slide"
      >
        <FiChevronLeft />
      </button>
      <button
        className="slider-arrow next-arrow"
        onClick={nextSlide}
        aria-label="Next slide"
      >
        <FiChevronRight />
      </button>

      {/* Navigation Dots */}
      <div className="slider-dots">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`dot ${index === currentSlide ? 'active' : ''}`}
            onClick={() => goToSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
          ></button>
        ))}
      </div>

      {/* Autoplay toggle */}
      <button
        className="autoplay-toggle"
        onClick={() => setIsAutoplay(!isAutoplay)}
        aria-label={isAutoplay ? 'Pause autoplay' : 'Resume autoplay'}
      >
        {isAutoplay ? '⏸' : '▶'}
      </button>
    </div>
  );
}
