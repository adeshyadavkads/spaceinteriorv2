import React from 'react';
import Link from 'next/link';
import { Container } from '@/components/ui/Container/Container';
import { SpaceLogoSVG } from '@/components/ui/SpaceLogoSVG/SpaceLogoSVG';
import './Footer.scss';

const TOP_BAR_SEGMENTS = [
  { id: 1, width: 49, color: '#E85222' },
  { id: 2, width: 13, color: '#F3986B' },
  { id: 3, width: 4, color: '#264796' },
  { id: 4, width: 38, color: '#97C230' },
  { id: 5, width: 16, color: '#264796' },
  { id: 6, width: 16, color: '#F08365' },
  { id: 7, width: 8, color: '#E5097F' },
] as const;

const FOOTER_COL_1 = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '#about' },
  { label: 'Why SpaceInterrioz', href: '#why-spaceinterrioz' },
  { label: 'Design Studio', href: '#wow-delivery' },
  { label: 'Build', href: '#build' },
  { label: 'Design & Build', href: '#wow-delivery' },
];

const FOOTER_COL_2 = [
  { label: 'Portfolio', href: '#projects' },
  { label: 'Factory', href: '#process' },
  { label: 'Sectors', href: '#projects' },
  { label: 'Case Studies', href: '#build' },
  { label: 'Clients', href: '#clients' },
  { label: 'Contact', href: '#contact' },
];

export const Footer: React.FC = () => {
  return (
    <footer className="c-footer" id="contact">
      {/* Multi-color brand accent bar */}
      <div className="c-footer__top-bar" aria-hidden="true">
        {TOP_BAR_SEGMENTS.map((swatch) => (
          <span
            key={swatch.id}
            className="c-footer__top-segment"
            style={{
              backgroundColor: swatch.color,
              flexGrow: swatch.width,
            }}
          />
        ))}
      </div>

      <Container>
        <div className="c-footer__grid">
          {/* Column 1: Brand Logo & Display Tagline */}
          <div className="c-footer__brand">
            <Link href="/" className="c-footer__logo-link" aria-label="SpaceInterrioz Home">
              <div className="c-footer__logo-wrapper">
                <SpaceLogoSVG showTagline={true} variant="default" />
              </div>
            </Link>

            <p className="c-footer__display-tagline">
              make things
              <br />
              wowwwwww!
            </p>
          </div>

          {/* Column 2: Navigation Links 1 */}
          <nav className="c-footer__nav" aria-label="Footer navigation primary">
            <ul className="c-footer__links">
              {FOOTER_COL_1.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="c-footer__link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 3: Navigation Links 2 */}
          <nav className="c-footer__nav" aria-label="Footer navigation secondary">
            <ul className="c-footer__links">
              {FOOTER_COL_2.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="c-footer__link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 4: Company & Contact */}
          <div className="c-footer__contact">
            <div className="c-footer__contact-lines">
              <p className="c-footer__contact-line">SpaceInterrioz Ventures</p>
              <p className="c-footer__contact-line">Private Limited</p>
              <p className="c-footer__contact-line">
                Email:{' '}
                <a href="mailto:info@spaceinterrioz.com" className="c-footer__contact-link">
                  info@spaceinterrioz.com
                </a>
              </p>
              <p className="c-footer__contact-line">
                Phone{' '}
                <a href="tel:+911234567890" className="c-footer__contact-link">
                  +91 1234567890
                </a>
              </p>
            </div>

            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="c-footer__linkedin"
              aria-label="SpaceInterrioz on LinkedIn"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
              </svg>
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
};
