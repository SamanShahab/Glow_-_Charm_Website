import { useEffect, useRef, useCallback, useState } from 'react';
import './About.css';
import AboutHeroSlider from '../components/sliders/AboutHeroSlider';
import img5 from '../assets/img5.jpg';
import img9 from '../assets/img9.jpg';
import samanImg from '../assets/Saman.png';
import hibaImg from '../assets/Hibaa.png';
import hamnaImg from '../assets/Hamna.jpeg';
import ifraImg from '../assets/Ifraa.png';

import { Link } from 'react-router-dom';
import { GiLipstick, GiFlowerEmblem, GiSparkles } from 'react-icons/gi';
import { FaStar, FaLeaf, FaRocket, FaGift, FaGem, FaHeart, FaBullseye, FaEye, FaHandHoldingHeart } from 'react-icons/fa';
import { MdAutoAwesome, MdDiamond } from 'react-icons/md';
import { PiFlowerLotusFill } from 'react-icons/pi';

function OurStorySection() {
  const leftRef = useRef(null);
  const rightRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('story-visible');
        });
      },
      { threshold: 0.15 }
    );
    if (leftRef.current) observer.observe(leftRef.current);
    if (rightRef.current) observer.observe(rightRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="our-story-section">
      <div className="story-images-col story-animate-left" ref={leftRef}>
        <div className="story-img-wrap story-img-top">
          <img src={img5} alt="Mini skincare products" />
          <div className="story-img-badge"><GiSparkles /> Mini Essentials</div>
        </div>
        <div className="story-img-wrap story-img-bottom">
          <img src={img9} alt="Makeup flat lay" />
          <div className="story-img-badge"><GiLipstick /> Flat Lay</div>
        </div>
        <span className="story-blob story-blob-1" />
        <span className="story-blob story-blob-2" />
      </div>

      <div className="story-text-col story-animate-right" ref={rightRef}>
        <span className="story-eyebrow">Who We Are</span>
        <h2 className="story-title">Our Story</h2>
        <div className="story-divider" />
        <p className="story-body">
          Glow &amp; Charm by MAHIS is a girls-led beauty brand born from passion and creativity.
          We started with a simple vision: to make beauty accessible, adorable, and empowering for everyone.
        </p>
        <p className="story-body">
          Our journey began when a group of young entrepreneurs discovered a gap in the market for
          cute, mini, and aesthetic beauty essentials that never compromise on quality — products
          that make you feel beautiful <em>and</em> make you smile.
        </p>
        <p className="story-body">
          Today, we're a trusted name known for unique collections, exceptional quality, and
          dedicated customer care.
        </p>
        <div className="story-timeline">
          <div className="story-tl-item">
            <span className="story-tl-icon"><GiSparkles /></span>
            <div>
              <strong>How It Started</strong>
              <p>A spark of passion turned into a brand loved by thousands.</p>
            </div>
          </div>
          <div className="story-tl-item">
            <span className="story-tl-icon"><GiLipstick /></span>
            <div>
              <strong>Our Vision</strong>
              <p>Mini, aesthetic, and premium beauty for every girl.</p>
            </div>
          </div>
          <div className="story-tl-item">
            <span className="story-tl-icon"><FaHeart /></span>
            <div>
              <strong>The Cutest Essentials</strong>
              <p>Handpicked collections that bring joy to your routine.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const mvCards = [
  {
    icon: <FaBullseye />,
    label: 'Mission',
    title: 'Our Mission',
    text: 'To provide cute, mini, and aesthetic beauty products that empower every individual to express their unique style and personality.',
    gradient: 'mv-card-gradient-1',
  },
  {
    icon: <FaEye />,
    label: 'Vision',
    title: 'Our Vision',
    text: 'To become a global brand known for innovation, quality, and creating meaningful connections with our customers through beautiful products.',
    gradient: 'mv-card-gradient-2',
  },
  {
    icon: <FaHandHoldingHeart />,
    label: 'Values',
    title: 'Our Values',
    text: 'Creativity, Quality, Authenticity, and Customer Care are the pillars that guide everything we do.',
    gradient: 'mv-card-gradient-3',
  },
];

function MissionVisionSection() {
  const sectionRef = useRef(null);

  const observeCards = useCallback(() => {
    const cards = sectionRef.current?.querySelectorAll('.mv-card');
    if (!cards) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = entry.target.dataset.idx;
            setTimeout(() => entry.target.classList.add('mv-card-visible'), idx * 180);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const cleanup = observeCards();
    return cleanup;
  }, [observeCards]);

  return (
    <section className="mv-section" ref={sectionRef}>
      <div className="mv-bg-blob mv-blob-a" />
      <div className="mv-bg-blob mv-blob-b" />
      <div className="mv-grid">
        {mvCards.map((card, i) => (
          <div className={`mv-card ${card.gradient}`} key={card.label} data-idx={i}>
            <div className="mv-icon-wrap">
              <span className="mv-icon">{card.icon}</span>
              <span className="mv-icon-ring" />
            </div>
            <span className="mv-eyebrow">{card.label}</span>
            <h3 className="mv-title">{card.title}</h3>
            <div className="mv-divider" />
            <p className="mv-text">{card.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

const whyCards = [
  { icon: <MdAutoAwesome />,   title: 'Aesthetic Design',     text: 'Every product is carefully designed with aesthetics in mind, making your beauty routine a delightful experience.' },
  { icon: <MdDiamond />,       title: 'Premium Quality',       text: 'We only source from trusted suppliers and maintain strict quality standards for all our products.' },
  { icon: <FaHeart />,         title: 'Customer First',        text: "Your satisfaction is our priority. We're always here to help and support your beauty journey." },
  { icon: <FaLeaf />,          title: 'Eco-Conscious',         text: "We're committed to sustainable practices and eco-friendly packaging for a better future." },
  { icon: <FaRocket />,        title: 'Innovation',            text: 'We constantly innovate to bring you the latest and greatest in beauty trends.' },
  { icon: <FaGift />,          title: 'Exclusive Collections', text: 'Access limited edition and exclusive products not available anywhere else.' },
];

function WhyChooseSection() {
  const [active, setActive] = useState(0);
  const [animDir, setAnimDir] = useState(null);
  const total = whyCards.length;

  const go = (dir) => {
    setAnimDir(dir);
    setActive((prev) => (prev + (dir === 'next' ? 1 : -1) + total) % total);
  };

  const fgIndices = [active, (active + 1) % total, (active + 2) % total];
  const bgIndices = [(active + 3) % total, (active + 4) % total, (active + 5) % total];

  return (
    <section className="wc-section">
      <div className="wc-blob wc-blob-1" />
      <div className="wc-blob wc-blob-2" />
      <div className="wc-header">
        <span className="wc-eyebrow">Our Promise</span>
        <h2 className="wc-title">Why Choose Glow &amp; Charm?</h2>
        <div className="wc-title-divider" />
      </div>
      <div className="wc-carousel-wrap">
        <button className="wc-arrow wc-arrow-left" onClick={() => go('prev')} aria-label="Previous">
          <span>&#8249;</span>
        </button>
        <div className="wc-stage">
          <div className="wc-stack">
            {bgIndices.map((idx, si) => (
              <div key={`bg-${idx}`} className="wc-card wc-card-bg" style={{ '--si': si }}>
                <span className="wc-card-icon">{whyCards[idx].icon}</span>
                <h4 className="wc-card-title">{whyCards[idx].title}</h4>
              </div>
            ))}
          </div>
          <div className="wc-foreground">
            {fgIndices.map((idx, fi) => (
              <div
                key={`fg-${idx}-${active}`}
                className={`wc-card wc-card-fg wc-card-anim-${animDir ?? 'none'}`}
                style={{ '--fi': fi }}
              >
                <div className="wc-card-glow" />
                <span className="wc-card-icon">{whyCards[idx].icon}</span>
                <h4 className="wc-card-title">{whyCards[idx].title}</h4>
                <div className="wc-card-divider" />
                <p className="wc-card-text">{whyCards[idx].text}</p>
              </div>
            ))}
          </div>
        </div>
        <button className="wc-arrow wc-arrow-right" onClick={() => go('next')} aria-label="Next">
          <span>&#8250;</span>
        </button>
      </div>
      <div className="wc-dots">
        {Array.from({ length: total }).map((_, i) => (
          <button
            key={i}
            className={`wc-dot ${fgIndices.includes(i) ? 'wc-dot-active' : ''}`}
            onClick={() => { setAnimDir('next'); setActive(i); }}
            aria-label={`Go to card ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}

const teamMembers = [
  { img: samanImg, name: 'Saman', role: 'Founder & CEO',    desc: 'The visionary leader driving innovation and growth.',                    badge: <GiLipstick />,    color: 'tm-color-1' },
  { img: hibaImg,  name: 'Hiba',  role: 'Creative Lead',    desc: 'Bringing artistic vision and design expertise to every collection.',     badge: <GiFlowerEmblem />, color: 'tm-color-2' },
  { img: hamnaImg, name: 'Hamna', role: 'Tech Lead',        desc: 'Building seamless digital experiences for our customers.',               badge: <FaRocket />,       color: 'tm-color-3' },
  { img: ifraImg,  name: 'Ifra',  role: 'Operations Lead',  desc: 'Ensuring excellence in every aspect of our business.',                  badge: <FaStar />,         color: 'tm-color-4' },
];

function TeamSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const cards = sectionRef.current?.querySelectorAll('.tm-card');
    if (!cards) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const i = entry.target.dataset.i;
            setTimeout(() => entry.target.classList.add('tm-card-visible'), i * 200);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    cards.forEach((c) => observer.observe(c));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="tm-section" ref={sectionRef}>
      <div className="tm-blob tm-blob-1" />
      <div className="tm-blob tm-blob-2" />
      <div className="tm-header">
        <span className="tm-eyebrow">The Dream Team</span>
        <h2 className="tm-title">Meet the Girls Behind MAHIS</h2>
        <div className="tm-divider" />
        <p className="tm-subtitle">
          MAHIS is powered by talented, passionate, and creative young women who believe in the power of beauty to transform lives.
        </p>
      </div>
      <div className="tm-grid">
        {teamMembers.map((m, i) => (
          <div className={`tm-card ${m.color}`} key={m.name} data-i={i}>
            <div className="tm-polaroid-strip" />
            <div className="tm-avatar-wrap">
              <div className="tm-avatar-ring" />
              <img src={m.img} alt={m.name} className="tm-avatar-img" />
            </div>
            <span className="tm-name">{m.name}</span>
            <h4 className="tm-role">{m.role}</h4>
            <p className="tm-desc">{m.desc}</p>
            <div className="tm-badge">
              <span className="tm-badge-icon">{m.badge}</span>
              <span className="tm-badge-label">MAHIS Team</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function About() {
  return (
    <div className="about-page">
      <AboutHeroSlider />
      <div className="about-container">
        <OurStorySection />
        <MissionVisionSection />
        <WhyChooseSection />
        <TeamSection />

        <section className="impact-section">
          <div className="impact-stats">
            <div className="impact-stat">
              <span className="impact-num">50K+</span>
              <span className="impact-label">Happy Customers</span>
            </div>
            <div className="impact-divider" />
            <div className="impact-stat">
              <span className="impact-num">500+</span>
              <span className="impact-label">Products</span>
            </div>
            <div className="impact-divider" />
            <div className="impact-stat">
              <span className="impact-num">100%</span>
              <span className="impact-label">Satisfaction Rate</span>
            </div>
            <div className="impact-divider" />
            <div className="impact-stat">
              <span className="impact-num">24/7</span>
              <span className="impact-label">Customer Support</span>
            </div>
          </div>

          <div className="impact-cta">
            <span className="impact-eyebrow">Be Part of Something Beautiful</span>
            <h2 className="impact-heading">Join Our Beauty Community</h2>
            <p className="impact-sub">
              Become part of the Glow &amp; Charm family and experience beauty like never before.
            </p>
            <div className="impact-actions">
              <Link to="/products" className="impact-btn-primary">Explore Products <FaGem /></Link>
              <Link to="/contact" className="impact-btn-ghost">Learn More</Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
