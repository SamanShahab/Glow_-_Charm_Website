import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import '../HeroSlider.css';

// Import cart hero images from assets
import img9 from '../../assets/img9.jpg';
import img18 from '../../assets/img18.png';
import img8 from '../../assets/img8.jpg';

export default function CartHeroSlider() {
  const slides = [
    {
      image: img9,
      title: 'Your Cart Awaits',
      subtitle: 'Review your selections and proceed to checkout',
      cta: 'View Cart',
    },
    {
      image: img18,
      title: 'Ready to Glow?',
      subtitle: 'Complete your purchase and enjoy our beauty products',
      cta: 'Checkout Now',
    },
    {
      image: img8,
      title: 'Exclusive Offers',
      subtitle: 'Get the best deals on your favorite items',
      cta: 'Shop More',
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
              <Link to="/contact" className="slide-cta">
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
