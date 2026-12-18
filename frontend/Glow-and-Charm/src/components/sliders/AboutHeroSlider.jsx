import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import '../HeroSlider.css';

// Import about hero images from assets
import img12 from '../../assets/img12.jpg';
import img13 from '../../assets/img13.jpg';
import img14 from '../../assets/img14.png';
import img15 from '../../assets/img15.png';
import img16 from '../../assets/img16.png';

export default function AboutHeroSlider() {
  const slides = [
    {
      image: img12,
      title: 'About Glow & Charm',
      subtitle: 'Discover our journey of beauty, passion, and innovation',
      cta: 'Learn More',
    },
    {
      image: img13,
      title: 'Our Mission',
      subtitle: 'Empowering beauty through adorable and aesthetic essentials',
      cta: 'Read Story',
    },
    {
      image: img14,
      title: 'Quality & Creativity',
      subtitle: 'Every product crafted with love and attention to detail',
      cta: 'Explore',
    },
    {
      image: img15,
      title: 'Girls-Led Brand',
      subtitle: 'Building beauty with passion and girl power',
      cta: 'Know Us',
    },
    {
      image: img16,
      title: 'Your Beauty Partner',
      subtitle: 'Creating meaningful connections through beautiful products',
      cta: 'Discover',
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
              <Link to="/about" className="slide-cta">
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
