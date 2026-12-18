import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import '../HeroSlider.css';

// Import contact hero images from assets
import img17 from '../../assets/img17.png';
import img18 from '../../assets/img18.png';
import img4 from '../../assets/img4.jpg';
import img3 from '../../assets/img3.png';
import img2 from '../../assets/img2.jpg';

export default function ContactHeroSlider() {
  const slides = [
    {
      image: img17,
      title: 'Get in Touch',
      subtitle: 'We love hearing from you. Reach out anytime!',
      cta: 'Contact Us',
    },
    {
      image: img18,
      title: 'We Are Here for You',
      subtitle: 'Questions? We are always ready to help and assist',
      cta: 'Send Message',
    },
    {
      image: img4,
      title: 'Customer Support',
      subtitle: 'Your satisfaction is our top priority',
      cta: 'Chat Now',
    },
    {
      image: img3,
      title: 'Let\'s Connect',
      subtitle: 'Follow us on social media for updates and beauty tips',
      cta: 'Follow',
    },
    {
      image: img2,
      title: 'Glow & Charm Community',
      subtitle: 'Join our community and stay updated with latest collections',
      cta: 'Join Now',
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

      <div className="slider-indicators">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`indicator ${index === currentSlide ? 'active' : ''}`}
            onClick={() => goToSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}