import React from 'react';
import Link from 'next/link';
import { companyData } from '@/data/company';
import { navigationData } from '@/data/navigation';
import { Container } from '@/components/ui/Container/Container';
import { SpaceLogoSVG } from '@/components/ui/SpaceLogoSVG/SpaceLogoSVG';
import './Footer.scss';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="c-footer">
      <Container>
        <div className="c-footer__grid">
          {/* Brand Info */}
          <div className="c-footer__col c-footer__col--brand">
            <div className="c-footer__logo">
              <Link href="/" aria-label="SpaceInterrioz Home">
                <div className="c-footer__logo-wrapper">
                  <SpaceLogoSVG showTagline={true} variant="light" />
                </div>
              </Link>
            </div>
            <p className="c-footer__about-text">
              Transforming corporate workspaces and healthcare environments with precision
              planning, factory manufacturing, and turnkey delivery.
            </p>
          </div>

          {/* Quick Links */}
          <div className="c-footer__col">
            <h4 className="c-footer__col-title">Navigation</h4>
            <ul className="c-footer__links">
              {navigationData.map((item) => (
                <li key={item.id}>
                  <Link href={item.href} className="c-footer__link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="c-footer__col">
            <h4 className="c-footer__col-title">Contact</h4>
            <div className="c-footer__contact-info">
              <p>{companyData.address}</p>
              <p>Email: <a href={`mailto:${companyData.email}`}>{companyData.email}</a></p>
              <p>Phone: <a href={`tel:${companyData.phone}`}>{companyData.phone}</a></p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="c-footer__bottom">
          <p>© {currentYear} {companyData.name}. All rights reserved.</p>
        </div>
      </Container>
    </footer>
  );
};
