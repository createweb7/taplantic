'use client';

import { useState, ChangeEvent, FormEvent } from 'react';
import { useRecaptcha } from '@/hooks/useRecaptcha';

interface FAQItem {
  id: number;
  question: string;
  answer: string[];
}

export default function Product() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState<'success' | 'error' | 'loading' | ''>('');
  const [activeFAQ, setActiveFAQ] = useState<number | null>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { executeRecaptcha } = useRecaptcha();

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const faqs: FAQItem[] = [
    {
      id: 1,
      question: 'What does Taplantic Platform do?',
      answer: [
        'Taplantic is the Agentic AI Platform for software and technology Product Marketing teams.',
        'We do not offer another point AI tool solution; this platform comprises of suite of specialized agents—from Competitor Intelligence to GTM Launch to Content Enablement—working off as a single and collective intelligence unit.',
      ],
    },
    {
      id: 2,
      question: 'What is "Agentic AI" in the context of Product Marketing?',
      answer: [
        'Agentic AI means connected, autonomous action. Instead of static tools that require manual user input (like ChatGPT), our agents are goal-oriented. They monitor, analyze, and proactively act on insights required for Product Marketing (PMM) functions. For example, the Competitor Intelligence Agent doesn\'t just alert you with the competitor event updates; it tasks the Content Enablement Agent to generate CI Newsletter content for internal team broadcast as well as update the sales battlecard for sales team—all automatically.',
      ],
    },
    {
      id: 3,
      question: 'Can the platform integrate with my existing enterprise systems such as CRM and other work tools?',
      answer: [
        'Yes. Integration is key to agentic orchestration. Our Single Agentic PMM workflow solution is designed to gather data from your core systems (CRM, Analytics) to provide context for the Agents. Furthermore, our Agents generate outputs that can trigger actual CRM events and pipeline updates, moving beyond simple content generation to business impact.',
      ],
    },
  ];

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    if (!email) {
      setMessage('✗ Email field is required');
      setMessageType('error');
      setIsSubmitting(false);
      return;
    }

    if (!emailRegex.test(email)) {
      setMessage('✗ Please enter a valid email address');
      setMessageType('error');
      setIsSubmitting(false);
      return;
    }

    setMessage('⏳ Registering your email...');
    setMessageType('loading');

    try {
      // Get reCAPTCHA token
      const recaptchaToken = await executeRecaptcha('subscribe');
      if (!recaptchaToken) {
        setMessage('✗ reCAPTCHA verification failed. Please try again.');
        setMessageType('error');
        setIsSubmitting(false);
        return;
      }

      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, recaptchaToken }),
      });

      if (response.ok) {
        setMessage('✓ Email registered successfully! Check your inbox.');
        setMessageType('success');
        setEmail('');
      } else {
        const data = await response.json();
        setMessage(data.message || 'Failed to register email. Please try again.');
        setMessageType('error');
      }
    } catch (error) {
      console.error('Error:', error);
      setMessage('An error occurred. Please try again later.');
      setMessageType('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge">AI AGENTS FOR PMM</div>
            <h1 className="hero-title">
              Agentic AI Platform for PMMs: Competitor Intelligence Today, Full PMM Suite Soon
            </h1>
            <p className="hero-subtitle">
              Start with the Competitor Intelligence Agent — continuously monitor competitors, surface executive-ready insights, and free time for strategic work across other PMM agents.
            </p>
            <div className="hero-buttons">
              <form className="email-form centered-form" onSubmit={handleSubmit} noValidate>
                <div className="email-input-wrapper">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="email-input"
                    value={email}
                    onChange={(e: ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
                  />
                  <button type="submit" className="btn btn-primary btn-large">
                    Claim Early Access
                  </button>
                </div>
                {message && <p className={`form-message ${messageType}`}>{message}</p>}
              </form>
            </div>
            <p className="hero-footnote">
              Limited spots for PMM early access — no credit card required
            </p>
          </div>
          <div className="hero-brands">
            <p>Trusted by PMM teams at</p>
            <div className="brand-logos">
              <div className="brand-placeholder"></div>
              <div className="brand-placeholder"></div>
              <div className="brand-placeholder"></div>
              <div className="brand-placeholder"></div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Agents Section */}
      <section id="agents" className="agents">
        <div className="container">
          <h2 className="section-title">AI Agents for each critical PMM activity</h2>

          <div className="agents-grid">
            {/* Competitor Intelligence Agent */}
            <div className="agent-card agent-card-featured">
              <div className="agent-header">
                <div className="agent-icon">🎯</div>
                <h3>Competitor Intelligence Agent</h3>
              </div>
              <p className="agent-description">
                Continuously monitors competitors, analyzes market shifts, and provides actionable insights for proactive strategy.
              </p>
              <div className="agent-outputs">
                <h4>Key Outputs:</h4>
                <div className="outputs-grid">
                  <div>
                    <span className="check">✓</span> Executive-Ready Competitive Briefs
                  </div>
                  <div>
                    <span className="check">✓</span> Real-time Positioning Change Alerts
                  </div>
                  <div>
                    <span className="check">✓</span> Automated Feature Comparison Matrices
                  </div>
                  <div>
                    <span className="check">✓</span> Market Sentiment & Perception Analysis
                  </div>
                </div>
              </div>
            </div>

            {/* Messaging Agent */}
            <div className="agent-card agent-card-featured">
              <div className="agent-header">
                <div className="agent-icon">💬</div>
                <h3>Messaging Agent</h3>
              </div>
              <p className="agent-description">
                Analyzes market language, customer feedback, and competitor positioning to refine and strengthen your product messaging.
              </p>
              <div className="agent-outputs">
                <h4>Key Outputs:</h4>
                <div className="outputs-grid">
                  <div>
                    <span className="check">✓</span> Audience-Specific Messaging Recommendations
                  </div>
                  <div>
                    <span className="check">✓</span> Win/Loss Analysis & Messaging Insights
                  </div>
                  <div>
                    <span className="check">✓</span> Competitive Positioning Recommendations
                  </div>
                  <div>
                    <span className="check">✓</span> Sales Battlecard Updates
                  </div>
                </div>
              </div>
            </div>

            {/* Content Enablement Agent */}
            <div className="agent-card">
              <div className="agent-header">
                <div className="agent-icon">📄</div>
                <h3>Content Enablement Agent</h3>
              </div>
              <p className="agent-description">
                Generates data-driven content outlines, campaign ideas, and provides recommendations for optimal channel distribution.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works">
        <div className="container">
          <h2 className="section-title">How the Competitor Intelligence Agent Works</h2>

          <div className="steps-grid">
            <div className="step">
              <div className="step-icon">🔍</div>
              <div className="step-label">Step 1</div>
              <h3>Continuous Monitoring</h3>
              <p>
                Our AI agents tirelessly scan the market, social media, news, and competitor websites for signals and changes.
              </p>
            </div>

            <div className="step-arrow">→</div>

            <div className="step">
              <div className="step-icon">💡</div>
              <div className="step-label">Step 2</div>
              <h3>Signal Extraction & Synthesis</h3>
              <p>
                AI extracts key data points, analyzes trends, and synthesizes complex information into clear, concise insights.
              </p>
            </div>

            <div className="step-arrow">→</div>

            <div className="step">
              <div className="step-icon">📋</div>
              <div className="step-label">Step 3</div>
              <h3>Executive-Ready Briefs & Actions</h3>
              <p>
                Receive automated competitive briefs, positioning alerts, and feature comparison matrices directly to your inbox/Slack/MS-Teams.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Roadmap Section */}
      <section id="roadmap" className="roadmap">
        <div className="container">
          <h2 className="section-title">Other Agents on the Roadmap</h2>

          <div className="roadmap-items">
            <div className="roadmap-item">
              <h3>Customer Insights Agent</h3>
              <p className="status">Coming Soon</p>
            </div>

            <div className="roadmap-item">
              <h3>Content Enablement Agent</h3>
              <p className="status">Coming Soon</p>
            </div>
          </div>
        </div>
      </section>

      {/* Early Access Section */}
      <section id="pricing" className="early-access">
        <div className="container">
          <h2 className="section-title">Early Access & Exclusive Benefits</h2>
          <p className="section-subtitle">
            Join our early access program to shape the future of Agentic PMM Orchestration and unlock special pricing.
          </p>
          <form className="email-form centered-form" onSubmit={handleSubmit} noValidate>
            <div className="email-input-wrapper">
              <input
                type="email"
                className="email-input"
                placeholder="Enter your email"
                value={email}
                onChange={(e: ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
              />
              <button type="submit" className="btn btn-primary btn-large">
                Claim Early-access Benefits
              </button>
            </div>
            {message && <p className={`form-message ${messageType}`}>{message}</p>}
          </form>
          <p className="footnote">
            Limited spots for PMM early access — no credit card required
          </p>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq">
        <div className="container">
          <h2 className="section-title">Frequently Asked Questions</h2>

          <div className="faq-items">
            {faqs.map((faq) => (
              <div key={faq.id} className={`faq-item ${activeFAQ === faq.id ? 'active' : ''}`}>
                <button
                  className="faq-question"
                  onClick={() => setActiveFAQ(activeFAQ === faq.id ? null : faq.id)}
                >
                  {faq.question}
                </button>
                {activeFAQ === faq.id && (
                  <div className="faq-answer">
                    {faq.answer.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <h2>Secure Strategic Bandwidth - Join the Waitlist.</h2>
          <p>
            Start with the Competitor Intelligence Agent and reclaim hours for high-impact strategy.
          </p>
          <form className="email-form centered-form" onSubmit={handleSubmit} noValidate>
            <div className="email-input-wrapper">
              <input
                type="email"
                className="email-input"
                placeholder="Enter your email"
                value={email}
                onChange={(e: ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
              />
              <button type="submit" className="btn btn-primary btn-large">
                Claim Early Access
              </button>
            </div>
            {message && <p className={`form-message ${messageType}`}>{message}</p>}
          </form>
        </div>
      </section>
    </main>
  );
}
