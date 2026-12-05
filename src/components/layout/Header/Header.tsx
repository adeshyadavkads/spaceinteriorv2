'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { navigationData } from '@/data/navigation';
import { Container } from '@/components/ui/Container/Container';
import { SpaceLogoSVG } from '@/components/ui/SpaceLogoSVG/SpaceLogoSVG';
import './Header.scss';

export const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLogoVisible, setIsLogoVisible] = useState(false);
  const [activeNav, setActiveNav] = useState('nav-home');

  useEffect(() => {
    // Listen for the animated logo docking into the header
    const handleIntroLanded = () => {
      setIsLogoVisible(true);
    };

    window.addEventListener('space-intro-landed', handleIntroLanded);

    // Fallback timer: ensure header logo is visible after intro finishes
    const timer = setTimeout(() => {
      setIsLogoVisible(true);
    }, 6000);

    return () => {
      window.removeEventListener('space-intro-landed', handleIntroLanded);
      clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    // Scroll spy: Update active navigation link based on scroll position
    const handleScroll = () => {
      const scrollPos = window.scrollY + 200;
      const sections = navigationData
        .filter((item) => item.href.startsWith('#'))
        .map((item) => ({
          id: item.id,
          element: document.querySelector(item.href),
        }));

      for (let i = sections.length - 1; i >= 0; i--) {
        const sec = sections[i];
        if (sec.element) {
          const top = (sec.element as HTMLElement).offsetTop;
          if (scrollPos >= top) {
            setActiveNav(sec.id);
            return;
          }
        }
      }

      if (window.scrollY < 300) {
        setActiveNav('nav-home');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  const handleNavClick = (id: string) => {
    setActiveNav(id);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="c-header">
      <Container className="c-header__inner">
        <Link
          href="/"
          className={`c-header__logo ${isLogoVisible ? 'c-header__logo--visible' : 'c-header__logo--hidden'}`}
          aria-label="SpaceInterrioz Home"
          onClick={() => setActiveNav('nav-home')}
        >
          <div className="c-header__logo-wrapper">
            <SpaceLogoSVG showTagline={true} />
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="c-header__nav" aria-label="Main Navigation">
          <ul className="c-header__nav-list">
            {navigationData.map((item) => (
              <li key={item.id} className="c-header__nav-item">
                <Link
                  href={item.href}
                  className={`c-header__nav-link ${activeNav === item.id ? 'c-header__nav-link--active' : ''}`}
                  onClick={() => handleNavClick(item.id)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile Hamburger Toggle */}
        <button
          className="c-header__toggle"
          onClick={toggleMenu}
          aria-expanded={isMobileMenuOpen}
          aria-label="Toggle navigation menu"
        >
          <span className="c-header__toggle-bar"></span>
          <span className="c-header__toggle-bar"></span>
          <span className="c-header__toggle-bar"></span>
        </button>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div className="c-header__mobile-menu">
            <ul className="c-header__mobile-list">
              {navigationData.map((item) => (
                <li key={item.id} className="c-header__mobile-item">
                  <Link
                    href={item.href}
                    className={`c-header__mobile-link ${activeNav === item.id ? 'c-header__mobile-link--active' : ''}`}
                    onClick={() => handleNavClick(item.id)}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </Container>
    </header>
  );
};
