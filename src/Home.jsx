import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { useState, useEffect } from 'react';
import './Home.css';

function Home() {
  const { scrollY } = useScroll();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="home">
      {/* Animated background */}
      <div className="home-bg-gradient"></div>

      {/* Cursor follower */}
      <motion.div
        className="cursor-glow"
        animate={{
          x: mousePosition.x - 200,
          y: mousePosition.y - 200,
        }}
        transition={{ type: "spring", damping: 30, stiffness: 200 }}
      />

      {/* Navigation */}
      <nav className="home-nav">
        <motion.div
          className="home-nav-content"
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="logo">
            <span className="logo-bracket">{'{'}</span>
            <span className="logo-text">IdeaHunt</span>
            <span className="logo-bracket">{'}'}</span>
          </div>
          <div className="home-nav-links">
            <a href="#product" className="home-nav-link">Product</a>
            <a href="#community" className="home-nav-link">Community</a>
            <a href="#pricing" className="home-nav-link">Pricing</a>
            <button className="btn-nav-cta">Get Started</button>
          </div>
        </motion.div>
      </nav>

      {/* Hero Section */}
      <section className="home-hero">
        <div className="home-hero-content">
          <motion.div
            className="home-hero-badge"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <span className="badge-dot"></span>
            <span className="mono">LIVE BETA</span>
          </motion.div>

          <motion.h1
            className="home-hero-title"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Turn Ideas Into
            <br />
            <span className="gradient-text-home">Validated Products</span>
          </motion.h1>

          <motion.p
            className="home-hero-subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            AI-powered visual validation platform for founders.
            <br />
            Transform abstract concepts into concrete UI flows—validate demand before you build.
          </motion.p>

          <motion.div
            className="home-hero-cta"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <button className="btn-hero-primary">
              <span>Start Validating Free</span>
              <span className="btn-icon">→</span>
            </button>
            <button className="btn-hero-secondary">
              <span className="play-icon">▶</span>
              <span>See How It Works</span>
            </button>
          </motion.div>

          <motion.div
            className="home-trust-bar"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <div className="trust-item">
              <span className="trust-number mono">2,847</span>
              <span className="trust-label">Ideas Validated</span>
            </div>
            <div className="trust-divider"></div>
            <div className="trust-item">
              <span className="trust-number mono">1,200+</span>
              <span className="trust-label">Active Founders</span>
            </div>
            <div className="trust-divider"></div>
            <div className="trust-item">
              <span className="trust-number mono">42%</span>
              <span className="trust-label">Get Hard Signals</span>
            </div>
          </motion.div>
        </div>

        {/* Visual Elements */}
        <div className="home-hero-visual">
          <HeroVisual />
        </div>
      </section>

      {/* Value Props Grid */}
      <section className="value-section">
        <div className="home-container">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="value-grid">
              <ValueCard
                icon="⚡"
                title="Minutes, Not Weeks"
                description="Generate visual UI flows and start collecting validation signals in under 2 minutes."
                stat="2 min"
                delay={0}
              />
              <ValueCard
                icon="👁️"
                title="Visual-First Validation"
                description="Show concrete UI flows, not abstract descriptions. Eliminate miscommunication."
                stat="100% Visual"
                delay={0.1}
              />
              <ValueCard
                icon="📊"
                title="Hard Signals Only"
                description="Track usage intent, payment willingness, and waitlist sign-ups—not vanity metrics."
                stat="4 Signal Types"
                delay={0.2}
              />
              <ValueCard
                icon="🤖"
                title="AI Validation Reports"
                description="Get actionable insights, user personas, and next-step recommendations automatically."
                stat="AI-Powered"
                delay={0.3}
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* How It Works - Simplified */}
      <section className="home-process">
        <div className="home-container">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="home-section-title">
              <span className="mono home-section-label">// VALIDATION IN 3 STEPS</span>
              From Idea to Insights
            </h2>

            <div className="process-cards">
              <ProcessCard
                number="01"
                title="Describe Your Idea"
                description="Tell us your target user, their pain point, and your solution in plain language."
                color="var(--cyan)"
              />
              <ProcessCard
                number="02"
                title="AI Generates Visual Flow"
                description="Get a complete UI flow showing how users interact with your product idea."
                color="var(--blue)"
              />
              <ProcessCard
                number="03"
                title="Collect Real Signals"
                description="Track intent, payment willingness, and waitlist sign-ups from real founders."
                color="var(--green)"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Social Proof / Testimonials */}
      <section className="testimonial-section">
        <div className="home-container">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="home-section-title centered">
              <span className="mono home-section-label">// FOUNDER STORIES</span>
              Validated Ideas, Real Results
            </h2>

            <div className="testimonial-grid">
              <TestimonialCard
                quote="IdeaHunt saved me 3 weeks of building something nobody wanted. Got clear signals in 2 days."
                author="Alex Chen"
                role="Indie Founder"
                metric="127 signals"
              />
              <TestimonialCard
                quote="Finally, validation that isn't just vanity metrics. The payment willingness data was gold."
                author="Sarah Kim"
                role="YC Founder"
                metric="42% conversion"
              />
              <TestimonialCard
                quote="The AI-generated UI flow helped me articulate my idea better than I ever could with words."
                author="Marcus Johnson"
                role="Product Designer"
                metric="89 waitlist"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="comparison-section">
        <div className="home-container">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="home-section-title centered">
              <span className="mono home-section-label">// WHY IDEAHUNT</span>
              Better Than Traditional Methods
            </h2>

            <div className="comparison-table">
              <div className="comparison-header">
                <div className="comparison-col"></div>
                <div className="comparison-col">
                  <span className="mono">Traditional</span>
                </div>
                <div className="comparison-col highlight">
                  <span className="mono">IdeaHunt</span>
                  <span className="badge-small">BETTER</span>
                </div>
              </div>

              <ComparisonRow
                feature="Time to Validate"
                traditional="2-4 weeks"
                ideahunt="2 minutes"
              />
              <ComparisonRow
                feature="Visual Clarity"
                traditional="Text only"
                ideahunt="Full UI flows"
              />
              <ComparisonRow
                feature="Signal Quality"
                traditional="Likes & comments"
                ideahunt="Intent + Payment"
              />
              <ComparisonRow
                feature="Cost"
                traditional="$500-5000"
                ideahunt="Free (Beta)"
              />
              <ComparisonRow
                feature="AI Insights"
                traditional="Manual analysis"
                ideahunt="Auto-generated"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="home-final-cta">
        <div className="home-container">
          <motion.div
            className="final-cta-content"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="final-cta-badge mono">FREE DURING BETA</div>
            <h2 className="final-cta-title">
              Stop Building in the Dark.
              <br />
              <span className="gradient-text-home">Validate First.</span>
            </h2>
            <p className="final-cta-subtitle">
              Join 1,200+ founders who validate ideas before they build.
            </p>
            <div className="final-cta-buttons">
              <button className="btn-cta-large">
                Get Early Access
                <span className="btn-icon">→</span>
              </button>
            </div>
            <p className="final-cta-note mono">No credit card • 2-minute setup • Free forever for early users</p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="home-footer">
        <div className="home-container">
          <div className="footer-grid">
            <div className="footer-col">
              <div className="logo footer-logo">
                <span className="logo-bracket">{'{'}</span>
                <span className="logo-text">IdeaHunt</span>
                <span className="logo-bracket">{'}'}</span>
              </div>
              <p className="footer-tagline">Show, Don't Just Tell.</p>
              <p className="footer-copyright mono">© 2026 IdeaHunt</p>
            </div>

            <div className="footer-col">
              <h4>Product</h4>
              <a href="#features">Features</a>
              <a href="#pricing">Pricing</a>
              <a href="#changelog">Changelog</a>
            </div>

            <div className="footer-col">
              <h4>Company</h4>
              <a href="#about">About</a>
              <a href="#blog">Blog</a>
              <a href="#careers">Careers</a>
            </div>

            <div className="footer-col">
              <h4>Community</h4>
              <a href="#discord">Discord</a>
              <a href="#twitter">Twitter</a>
              <a href="#github">GitHub</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Hero Visual Component
function HeroVisual() {
  return (
    <div className="hero-visual-container">
      <motion.div
        className="hero-card main-card"
        animate={{
          y: [0, -15, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <div className="card-glow"></div>
        <div className="card-header">
          <span className="mono">Your Idea</span>
          <div className="status-badge">
            <span className="status-dot"></span>
            <span>Validating</span>
          </div>
        </div>
        <div className="card-body">
          <div className="ui-preview">
            <div className="ui-bar"></div>
            <div className="ui-bar short"></div>
            <div className="ui-bar medium"></div>
          </div>
          <div className="signal-row">
            <div className="signal-pill">
              <span>👍</span>
              <span className="mono">42</span>
            </div>
            <div className="signal-pill active">
              <span>💰</span>
              <span className="mono">18</span>
            </div>
            <div className="signal-pill active">
              <span>🔔</span>
              <span className="mono">7</span>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        className="floating-stat stat-1"
        animate={{
          y: [0, -20, 0],
          rotate: [0, 5, 0]
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
      >
        <span className="stat-value mono">89%</span>
        <span className="stat-label">Intent Rate</span>
      </motion.div>

      <motion.div
        className="floating-stat stat-2"
        animate={{
          y: [0, -25, 0],
          rotate: [0, -5, 0]
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
      >
        <span className="stat-value mono">$49</span>
        <span className="stat-label">Avg. Price Point</span>
      </motion.div>
    </div>
  );
}

// Value Card Component
function ValueCard({ icon, title, description, stat, delay }) {
  return (
    <motion.div
      className="value-card"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      whileHover={{ y: -8, borderColor: 'var(--cyan)' }}
    >
      <div className="value-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
      <div className="value-stat mono">{stat}</div>
    </motion.div>
  );
}

// Process Card Component
function ProcessCard({ number, title, description, color }) {
  return (
    <motion.div
      className="process-card"
      whileHover={{ x: 10 }}
      transition={{ duration: 0.3 }}
      style={{ borderLeftColor: color }}
    >
      <div className="process-number mono" style={{ color }}>{number}</div>
      <div className="process-content">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
      <div className="process-arrow" style={{ color }}>→</div>
    </motion.div>
  );
}

// Testimonial Card Component
function TestimonialCard({ quote, author, role, metric }) {
  return (
    <motion.div
      className="testimonial-card"
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
    >
      <div className="testimonial-quote">"{quote}"</div>
      <div className="testimonial-footer">
        <div className="testimonial-author">
          <div className="author-name">{author}</div>
          <div className="author-role">{role}</div>
        </div>
        <div className="testimonial-metric mono">{metric}</div>
      </div>
    </motion.div>
  );
}

// Comparison Row Component
function ComparisonRow({ feature, traditional, ideahunt }) {
  return (
    <div className="comparison-row">
      <div className="comparison-col feature-col">{feature}</div>
      <div className="comparison-col">
        <span className="comparison-value traditional mono">{traditional}</span>
      </div>
      <div className="comparison-col highlight">
        <span className="comparison-value ideahunt mono">{ideahunt}</span>
      </div>
    </div>
  );
}

export default Home;
