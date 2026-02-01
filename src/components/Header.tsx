'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

export default function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (href: string) => {
    return pathname === href;
  };

  return (
    <header className="navbar">
      <div className="container navbar-container">
        <Link href="/" className="logo-link">
          <div className="logo">
            <img src="/img/taplantic_logo.webp" alt="Taplantic" className="logo-img" />
          </div>
        </Link>
        <button
          className="hamburger"
          id="hamburger"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
        <nav className={`nav-links ${mobileMenuOpen ? 'active' : ''}`} id="navLinks">
          <Link href="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>
            Home
          </Link>
          <Link href="/product" className={`nav-link ${isActive('/product') ? 'active' : ''}`}>
            Product
          </Link>
          <a href="#" className="nav-link">
            Pricing
          </a>
          <a href="#" className="nav-link">
            Resources
          </a>
        </nav>
        <div className={`nav-actions ${mobileMenuOpen ? 'active' : ''}`} id="navActions">
          <Link href="/product" className="btn btn-secondary">
            Explore Product
          </Link>
        </div>
      </div>
    </header>
  );
}
