import { motion, useScroll, useTransform } from 'framer-motion';
import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const scale = useTransform(scrollY, [0, 300], [1, 0.8]);

  return (
    <div className="app">
      {/* Animated background gradient */}
      <div className="bg-gradient"></div>

      {/* Navigation */}
      <nav className="nav">
        <motion.div
          className="nav-content"
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <div className="logo">
            <span className="logo-bracket">{'{'}</span>
            <span className="logo-text">IdeaHunt</span>
            <span className="logo-bracket">{'}'}</span>
          </div>
          <div className="nav-links">
            <a href="#features" className="nav-link">Features</a>
            <a href="#how-it-works" className="nav-link">How It Works</a>
            <button className="btn-primary">Join Waitlist</button>
          </div>
        </motion.div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <motion.div
          className="hero-content"
          style={{ opacity, scale }}
        >
          <motion.div
            className="hero-badge"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <span className="mono">v1.0 // BETA</span>
          </motion.div>

          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Show, Don't Just Tell.<br />
            <span className="gradient-text">Validate before you build.</span>
          </motion.h1>

          <motion.p
            className="hero-subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            Transform abstract product ideas into visual UI flows with AI.
            <br />Collect real intent signals from founders and builders—in minutes, not weeks.
          </motion.p>

          <motion.div
            className="hero-cta"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <button className="btn-hero">Start Validating Free</button>
            <button className="btn-secondary">
              <span className="mono">Watch Demo</span>
              <span className="arrow">→</span>
            </button>
          </motion.div>

          <motion.div
            className="hero-stats"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <div className="stat">
              <div className="stat-value mono">2 min</div>
              <div className="stat-label">To Publish</div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat">
              <div className="stat-value mono">30%</div>
              <div className="stat-label">Get Hard Signals</div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat">
              <div className="stat-value mono">0 code</div>
              <div className="stat-label">Required</div>
            </div>
          </motion.div>
        </motion.div>

        <div className="hero-visual">
          <FloatingCards />
        </div>
      </section>

      {/* Problem Statement */}
      <section className="problem-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">
              <span className="mono section-label">// THE PROBLEM</span>
              Most startups fail because they build what nobody wants
            </h2>

            <div className="problem-grid">
              <ProblemCard
                icon="⏳"
                title="Validation takes weeks"
                description="Traditional methods like surveys and landing pages are slow and resource-intensive."
              />
              <ProblemCard
                icon="💭"
                title="Text creates bias"
                description="Abstract descriptions lead to misalignment and false validation signals."
              />
              <ProblemCard
                icon="📊"
                title="Vanity metrics mislead"
                description="Likes and upvotes don't predict real usage or willingness to pay."
              />
              <ProblemCard
                icon="💸"
                title="MVPs cost too much"
                description="Building before validating wastes time, money, and momentum."
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="solution-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">
              <span className="mono section-label">// THE SOLUTION</span>
              Visual validation that drives <span className="gradient-text">hard decisions</span>
            </h2>

            <div className="solution-content">
              <div className="solution-text">
                <h3>From abstract to concrete in seconds</h3>
                <p>
                  IdeaHunt uses AI to transform your plain-language product idea into a
                  concrete UI flow—showing entry points, core interactions, success states,
                  and monetization. Your audience can <em>see</em> what you're building,
                  not just imagine it.
                </p>
                <div className="feature-list">
                  <FeatureListItem text="AI-generated UI flows in under 2 minutes" />
                  <FeatureListItem text="Structured intent signals, not vanity metrics" />
                  <FeatureListItem text="Validation reports with actionable insights" />
                  <FeatureListItem text="Track idea lifecycle from validation to launch" />
                </div>
              </div>

              <div className="solution-visual">
                <SignalCard />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Validation Signals */}
      <section id="features" className="signals-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">
              <span className="mono section-label">// VALIDATION SIGNALS</span>
              Measure intent strength,<br />not popularity
            </h2>

            <div className="signals-grid">
              <SignalItem
                emoji="👍"
                title="Like / Dislike"
                strength="Low"
                strengthColor="var(--gray)"
                description="Quick emotional feedback. Good for initial sentiment but doesn't predict action."
              />
              <SignalItem
                emoji="✋"
                title="I Want to Use"
                strength="Medium"
                strengthColor="var(--cyan)"
                description="Scenario-based intent with frequency confirmation. Shows real usage consideration."
              />
              <SignalItem
                emoji="💰"
                title="Willing to Pay"
                strength="High"
                strengthColor="var(--blue)"
                description="Price range, payment method, and reasoning. Direct indicator of market potential."
              />
              <SignalItem
                emoji="🔔"
                title="Waitlist"
                strength="Highest"
                strengthColor="var(--green)"
                description="Contact info and follow-up consent. Your strongest validation signal."
              />
            </div>

            <div className="signals-callout">
              <p className="mono">
                Validation quality = funnel conversion rate, not total votes
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="how-it-works-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">
              <span className="mono section-label">// HOW IT WORKS</span>
              From idea to validation in 5 steps
            </h2>

            <div className="steps-container">
              <Step
                number="01"
                title="Describe Your Idea"
                description="Just explain your target user, their pain point, and your core solution in plain language."
              />
              <Step
                number="02"
                title="AI Generates UI Flow"
                description="Get a visual end-to-end flow: entry → core interaction → success → monetization."
              />
              <Step
                number="03"
                title="Publish to Community"
                description="Share with founders, builders, and early adopters who give real feedback."
              />
              <Step
                number="04"
                title="Collect Intent Signals"
                description="Track structured signals: likes, usage intent, payment willingness, and waitlist."
              />
              <Step
                number="05"
                title="Get AI Validation Report"
                description="Receive funnel metrics, user personas, key objections, and next-step recommendations."
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Lifecycle Section */}
      <section className="lifecycle-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">
              <span className="mono section-label">// IDEA LIFECYCLE</span>
              Track your journey from concept to launch
            </h2>

            <div className="lifecycle-flow">
              <LifecycleStage name="Draft" color="var(--gray)" />
              <div className="lifecycle-arrow">→</div>
              <LifecycleStage name="Published" color="var(--cyan)" />
              <div className="lifecycle-arrow">→</div>
              <LifecycleStage name="Validating" color="var(--blue)" />
              <div className="lifecycle-arrow">→</div>
              <LifecycleStage name="Iterating" color="var(--purple)" />
              <div className="lifecycle-arrow">→</div>
              <LifecycleStage name="Building" color="var(--green)" />
              <div className="lifecycle-arrow">→</div>
              <LifecycleStage name="Launched" color="var(--green)" />
            </div>

            <p className="lifecycle-note mono">
              Status changes notify your followers in real-time
            </p>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <motion.div
            className="cta-content"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="cta-title">
              Stop guessing.<br />
              Start <span className="gradient-text">validating</span>.
            </h2>
            <p className="cta-subtitle">
              Join founders who validate ideas before they build.
            </p>
            <div className="cta-buttons">
              <button className="btn-hero">Get Early Access</button>
              <p className="cta-note mono">Free during beta • No credit card required</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-left">
              <div className="logo">
                <span className="logo-bracket">{'{'}</span>
                <span className="logo-text">IdeaHunt</span>
                <span className="logo-bracket">{'}'}</span>
              </div>
              <p className="footer-tagline mono">Show, Don't Just Tell</p>
            </div>
            <div className="footer-right">
              <p className="mono">© 2026 IdeaHunt • Built for founders, by founders</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Floating Cards Component
function FloatingCards() {
  return (
    <div className="floating-cards">
      <motion.div
        className="floating-card card-1"
        animate={{
          y: [0, -20, 0],
          rotate: [0, 5, 0]
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <div className="card-header">
          <span className="mono">UI Flow</span>
          <span className="card-badge">AI Generated</span>
        </div>
        <div className="card-content">
          <div className="ui-mock"></div>
          <div className="ui-mock"></div>
          <div className="ui-mock small"></div>
        </div>
      </motion.div>

      <motion.div
        className="floating-card card-2"
        animate={{
          y: [0, -30, 0],
          rotate: [0, -5, 0]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
      >
        <div className="card-header">
          <span className="mono">Validation</span>
          <div className="signal-indicators">
            <div className="signal-dot green"></div>
            <div className="signal-dot cyan"></div>
            <div className="signal-dot blue"></div>
          </div>
        </div>
        <div className="card-stats">
          <div className="stat-row">
            <span className="mono">Intent</span>
            <span className="stat-bar">
              <span className="stat-fill"></span>
            </span>
            <span className="mono">78%</span>
          </div>
          <div className="stat-row">
            <span className="mono">Pay</span>
            <span className="stat-bar">
              <span className="stat-fill medium"></span>
            </span>
            <span className="mono">42%</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// Problem Card Component
function ProblemCard({ icon, title, description }) {
  return (
    <motion.div
      className="problem-card"
      whileHover={{ y: -5, borderColor: 'var(--cyan)' }}
      transition={{ duration: 0.3 }}
    >
      <div className="problem-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
    </motion.div>
  );
}

// Feature List Item
function FeatureListItem({ text }) {
  return (
    <div className="feature-item">
      <span className="feature-check">✓</span>
      <span>{text}</span>
    </div>
  );
}

// Signal Card Component
function SignalCard() {
  const [activeSignal, setActiveSignal] = useState(0);
  const signals = ['👍', '✋', '💰', '🔔'];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSignal((prev) => (prev + 1) % signals.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="signal-card">
      <div className="signal-header">
        <span className="mono">Live Intent Signals</span>
        <div className="pulse-indicator"></div>
      </div>
      <div className="signal-display">
        {signals.map((emoji, idx) => (
          <motion.div
            key={idx}
            className={`signal-emoji ${idx === activeSignal ? 'active' : ''}`}
            animate={{
              scale: idx === activeSignal ? 1.2 : 1,
              opacity: idx === activeSignal ? 1 : 0.3
            }}
          >
            {emoji}
          </motion.div>
        ))}
      </div>
      <div className="signal-metrics mono">
        <div>Conversion: <span className="metric-value">42%</span></div>
        <div>Strong Signals: <span className="metric-value">127</span></div>
      </div>
    </div>
  );
}

// Signal Item Component
function SignalItem({ emoji, title, strength, strengthColor, description }) {
  return (
    <motion.div
      className="signal-item"
      whileHover={{ y: -8, borderColor: strengthColor }}
      transition={{ duration: 0.3 }}
    >
      <div className="signal-item-emoji">{emoji}</div>
      <h3>{title}</h3>
      <div className="signal-strength" style={{ color: strengthColor }}>
        <span className="mono">{strength} Signal</span>
      </div>
      <p>{description}</p>
    </motion.div>
  );
}

// Step Component
function Step({ number, title, description }) {
  return (
    <motion.div
      className="step"
      whileHover={{ x: 10 }}
      transition={{ duration: 0.3 }}
    >
      <div className="step-number mono">{number}</div>
      <div className="step-content">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </motion.div>
  );
}

// Lifecycle Stage Component
function LifecycleStage({ name, color }) {
  return (
    <motion.div
      className="lifecycle-stage"
      whileHover={{ scale: 1.1, borderColor: color }}
      transition={{ duration: 0.3 }}
      style={{ borderColor: color }}
    >
      <span className="mono" style={{ color }}>{name}</span>
    </motion.div>
  );
}

export default App;
