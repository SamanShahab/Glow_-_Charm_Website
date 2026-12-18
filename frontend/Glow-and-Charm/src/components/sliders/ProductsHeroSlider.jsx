import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import '../HeroSlider.css';

// Import product hero images from assets
import img8 from '../../assets/img8.jpg';
import img6 from '../../assets/img6.jpg';
import img9 from '../../assets/img9.jpg';
import img10 from '../../assets/img10.jpg';
import img11 from '../../assets/img11.jpg';

export default function ProductsHeroSlider() {
  const slides = [
    {
      image: img8,
      title: 'Mini & Mighty',
      subtitle: 'Perfect size, powerful results for your beauty routine',
      cta: 'Explore',
    },
    {
      image: img6,
      title: 'Our Premium Collection',
      subtitle: 'Discover the finest selection of beauty essentials curated just for you',
      cta: 'Shop Collection',
    },
    {
      image: img9,
      title: 'Aesthetic Beauty',
      subtitle: 'Every product is a masterpiece of design and quality',
      cta: 'Browse',
    },
    {
      image: img10,
      title: 'Beauty Essentials',
      subtitle: 'Everything you need to shine and glow beautifully',
      cta: 'Discover',
    },
    {
      image: img11,
      title: 'Your Beauty Destination',
      subtitle: 'Premium quality meets adorable aesthetics',
      cta: 'Shop Now',
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoplay, setIsAutoplay] = useState(true);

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
            <div className="slide-overlay"></div>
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

      <button className="slider-arrow prev-arrow" onClick={prevSlide} aria-label="Previous slide">
        <FiChevronLeft />
      </button>
      <button className="slider-arrow next-arrow" onClick={nextSlide} aria-label="Next slide">
        <FiChevronRight />
      </button>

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
