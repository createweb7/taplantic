import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-column">
          <Link href="/" className="footer-logo-link">
            <div className="footer-logo">
              <img src="/img/taplantic_logo.webp" alt="Taplantic" className="logo-img" />
            </div>
          </Link>
          <p>Empowering PMMs to drive strategy with agentic orchestration.</p>
        </div>

        <div className="footer-column">
          <h4>Product</h4>
          <ul>
            <li><Link href="/product">AI Agents</Link></li>
            <li><Link href="/pricing">Pricing</Link></li>
            <li><Link href="/resources">Resources</Link></li>
            <li><Link href="/product">Integrations</Link></li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Company</h4>
          <ul>
            <li><Link href="/contact">Contact</Link></li>
            <li><Link href="/careers">Careers</Link></li>
            <li><Link href="/privacy">Privacy Policy</Link></li>
            <li><Link href="/product">Roadmap</Link></li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Connect</h4>
          <div className="social-links">
            <a href="#" aria-label="Twitter">𝕏</a>
            <a href="https://www.linkedin.com/company/taplantic" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">in</a>
            <a href="#" aria-label="Email">✉</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2026 PMM AI Platform. All rights reserved.</p>
      </div>
    </footer>
  );
}
