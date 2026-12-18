import './About.css';
import AboutHeroSlider from '../components/sliders/AboutHeroSlider';

export default function About() {
  return (
    <div className="about-page">
      <AboutHeroSlider />

      <div className="about-container">
        {/* Story Section */}
        <section className="story-section slide-in-left">
          <div className="story-content">
            <h2>Our Story 📖</h2>
            <p>
              Glow & Charm by MAHIS is a girls-led beauty brand born from passion and creativity. We started with a simple vision: to make beauty accessible, adorable, and empowering for everyone.
            </p>
            <p>
              Our journey began when a group of young entrepreneurs realized that there was a gap in the market for cute, mini, and aesthetic beauty essentials that didn't compromise on quality. We wanted to create products that not only made people feel beautiful but also made them smile.
            </p>
            <p>
              Today, we're proud to be a trusted name in the beauty industry, known for our unique collections, exceptional quality, and dedicated customer service.
            </p>
          </div>
          <div className="story-image float">
            <span>✨💄</span>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="mission-vision-section">
          <div className="mission-card scale-up">
            <span className="card-icon">🎯</span>
            <h3>Our Mission</h3>
            <p>To provide cute, mini, and aesthetic beauty products that empower every individual to express their unique style and personality.</p>
          </div>
          <div className="vision-card scale-up">
            <span className="card-icon">👀</span>
            <h3>Our Vision</h3>
            <p>To become a global brand known for innovation, quality, and creating meaningful connections with our customers through beautiful products.</p>
          </div>
          <div className="values-card scale-up">
            <span className="card-icon">💖</span>
            <h3>Our Values</h3>
            <p>Creativity, Quality, Authenticity, and Customer Care are the pillars that guide everything we do.</p>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="why-us-section">
          <h2>Why Choose Glow & Charm?</h2>
          <div className="why-us-grid">
            <div className="why-card slide-in-left">
              <span>✨</span>
              <h4>Aesthetic Design</h4>
              <p>Every product is carefully designed with aesthetics in mind, making your beauty routine a delightful experience.</p>
            </div>
            <div className="why-card slide-in-right">
              <span>💯</span>
              <h4>Premium Quality</h4>
              <p>We only source from trusted suppliers and maintain strict quality standards for all our products.</p>
            </div>
            <div className="why-card slide-in-left">
              <span>💖</span>
              <h4>Customer First</h4>
              <p>Your satisfaction is our priority. We're always here to help and support your beauty journey.</p>
            </div>
            <div className="why-card slide-in-right">
              <span>🌱</span>
              <h4>Eco-Conscious</h4>
              <p>We're committed to sustainable practices and eco-friendly packaging for a better future.</p>
            </div>
            <div className="why-card slide-in-left">
              <span>🚀</span>
              <h4>Innovation</h4>
              <p>We constantly innovate to bring you the latest and greatest in beauty trends.</p>
            </div>
            <div className="why-card slide-in-right">
              <span>🎁</span>
              <h4>Exclusive Collections</h4>
              <p>Access limited edition and exclusive products not available anywhere else.</p>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="team-section">
          <h2>Meet the Girls Behind MAHIS</h2>
          <p>MAHIS is powered by talented, passionate, and creative young women who believe in the power of beauty to transform lives.</p>
          
          <div className="team-grid">
            <div className="team-member scale-up">
              <div className="member-avatar">👩‍💼</div>
              <h4>Founder & CEO</h4>
              <p>The visionary leader driving innovation and growth.</p>
            </div>
            <div className="team-member scale-up">
              <div className="member-avatar">👩‍🎨</div>
              <h4>Creative Lead</h4>
              <p>Bringing artistic vision and design expertise to every collection.</p>
            </div>
            <div className="team-member scale-up">
              <div className="member-avatar">👩‍💻</div>
              <h4>Tech Lead</h4>
              <p>Building seamless digital experiences for our customers.</p>
            </div>
            <div className="team-member scale-up">
              <div className="member-avatar">👩‍📊</div>
              <h4>Operations Lead</h4>
              <p>Ensuring excellence in every aspect of our business.</p>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="stats-section">
          <div className="stat-box fade-in-up">
            <span className="stat-number">50K+</span>
            <span className="stat-label">Happy Customers</span>
          </div>
          <div className="stat-box fade-in-up">
            <span className="stat-number">500+</span>
            <span className="stat-label">Products</span>
          </div>
          <div className="stat-box fade-in-up">
            <span className="stat-number">100%</span>
            <span className="stat-label">Satisfaction Rate</span>
          </div>
          <div className="stat-box fade-in-up">
            <span className="stat-number">24/7</span>
            <span className="stat-label">Customer Support</span>
          </div>
        </section>

        {/* Call to Action */}
        <section className="cta-box scale-up">
          <h2>Join Our Beauty Community</h2>
          <p>Become part of the Glow & Charm family and experience beauty like never before.</p>
          <button className="cta-btn">Explore Our Products</button>
        </section>
      </div>
    </div>
  );
}
