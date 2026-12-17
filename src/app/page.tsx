'use client';

import { useState, ChangeEvent, FormEvent } from 'react';
import { trackLead } from '@/lib/analytics';

export default function Home() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState<'success' | 'error' | 'loading' | ''>('');

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email) {
      setMessage('✗ Email field is required');
      setMessageType('error');
      return;
    }
    if (!emailRegex.test(email)) {
      setMessage('✗ Please enter a valid email address');
      setMessageType('error');
      return;
    }
    setMessage('⏳ Registering your email...');
    setMessageType('loading');
    try {
      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      if (response.ok) {
        trackLead('home');
        setMessage('✓ Email registered successfully! Check your inbox.');
        setMessageType('success');
        setEmail('');
      } else {
        setMessage('Failed to register email. Please try again.');
        setMessageType('error');
      }
    } catch (error) {
      console.error('Error:', error);
      setMessage('An error occurred. Please try again later.');
      setMessageType('error');
    }
  };

  return (
    <main>
      <section className="hero">
        <div className="container">
          <div className="hero-wrapper">
            <div className="hero-content">
              <h1 className="hero-title">Stop the Repetitive Work. Start Driving Strategy. The Agentic AI Platform that Transforms Your PMM Role.</h1>
              <p className="hero-subtitle">Automatically offload the manual, tactical work—from competitive monitoring to first-draft content—so you can focus on market orchestration and high-impact revenue growth.</p>
              <div className="hero-buttons">
                <form className="email-form" onSubmit={handleSubmit} noValidate>
                  <div className="email-input-wrapper">
                    <input type="email" placeholder="Enter your email" className="email-input" value={email} onChange={(e: ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)} />
                    <button type="submit" className="btn btn-primary btn-large">Claim Your Strategic Capacity!</button>
                  </div>
                  {message && <p className={`form-message ${messageType}`}>{message}</p>}
                </form>
              </div>
            </div>
            <div className="hero-image">
              <div className="placeholder-image">
                <img src="/img/img1.png" alt="AI Platform" className="hero-img" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pmm-burden">
        <div className="container">
          <h2 className="section-title">The PMM Burden: More Tasks, Less Strategy.</h2>
          <p className="section-subtitle">Your role has expanded, but your day hasn't. You're stuck in the tactical tasks—managing data, drafting repetitive content, and battling burnout—instead of defining the market and proving your value.</p>
          <div className="burden-grid">
            <div className="burden-card">
              <div className="burden-icon">📊</div>
              <h3>The 80/20 Rule is Broken</h3>
              <p>You spend 80% of your time on tactical, low-impact tasks. The remaining 20% on strategic initiatives that drive growth. It's backwards.</p>
            </div>
            <div className="burden-card">
              <div className="burden-icon">🎯</div>
              <h3>Data is Trapped</h3>
              <p>Siloed across tools and scattered across spreadsheets. No unified view. No actionable insights. You can't act on what you don't see.</p>
            </div>
            <div className="burden-card">
              <div className="burden-icon">💡</div>
              <h3>Your Value is Invisible</h3>
              <p>You're drowning in execution but rarely have time to synthesize insights and present them to leadership. Your impact becomes impossible to measure or communicate.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="strategic-value">
        <div className="container">
          <h2 className="section-title">From Tactical Executor to Strategic Value Contributor.</h2>
          <div className="value-grid">
            <div className="value-card">
              <div className="value-icon">✨</div>
              <h3>Strategic Empowerment</h3>
              <p>Automate the heavy lifting. Offload the repetitive tasks our AI agents handle effortlessly. Our AI automatically handles competitive intelligence, messaging synthesis, and content orchestration—freeing you to focus on high-impact strategic work.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">📈</div>
              <h3>Data-Driven Value</h3>
              <p>Unified, actionable insights. Aggregate competitor intelligence, market data, sales feedback, and GTM effectiveness. Get the insights hidden in your data. Become the strategic advisor your company needs.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🚀</div>
              <h3>Accelerated GTM</h3>
              <p>Speed up time-to-market by 30%. AI-powered content generation, market positioning, message testing, automated launch strategies, and more. Execute better, faster, and with more confidence.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="strategic-mandate">
        <div className="container">
          <h2 className="section-title">Your Strategic Mandate Starts Now.</h2>
          <p className="mandate-subtitle">The industry is evolving. Stop selling tactical skill sets. Reposition as the Agentic AI partner designed not just to automate, but to elevate you to the strategic partner your company needs.</p>
          <div className="mandate-form-container">
            <form className="email-form mandate-email-form" onSubmit={handleSubmit} noValidate>
              <div className="email-input-wrapper">
                <input type="email" placeholder="Enter your email" className="email-input" value={email} onChange={(e: ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)} />
                <button type="submit" className="btn btn-primary btn-large">Reclaim Your Strategic Focus</button>
              </div>
              {message && <p className={`form-message ${messageType}`}>{message}</p>}
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
