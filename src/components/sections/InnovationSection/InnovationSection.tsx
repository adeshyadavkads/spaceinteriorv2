import React from 'react';
import Image from 'next/image';
import { Container } from '@/components/ui/Container/Container';
import './InnovationSection.scss';

export const InnovationSection: React.FC = () => {
  return (
    <section className="c-innovation" id="process">
      <Container>
        <div className="c-innovation__wrapper">
          {/* Left Block: Green Content Card */}
          <div className="c-innovation__card">
            <h3 className="c-innovation__title">Innovation</h3>
            <p className="c-innovation__text">
              We bring fresh thinking to corporate workspace interior execution. By combining
              ergonomic planning, precision architecture, and in-house manufacturing, our team
              ensures turnkey delivery that enhances productivity, employee well-being, and brand
              identity.
            </p>
            <p className="c-innovation__text">
              From concept development to the final handover, every square foot is crafted with
              uncompromising quality and structural excellence.
            </p>
          </div>

          {/* Right Block: Image Showcase */}
          <div className="c-innovation__image-box">
            <Image
              src="/728dafc3d393261285674a4449aeadc9ec058237.jpg"
              alt="Innovative corporate office lounge interior"
              width={800}
              height={500}
              className="c-innovation__image"
            />
          </div>
        </div>
      </Container>
    </section>
  );
};
