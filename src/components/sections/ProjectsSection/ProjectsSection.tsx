import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { featuredProjectsData } from '@/data/projects';
import { Container } from '@/components/ui/Container/Container';
import './ProjectsSection.scss';

export const ProjectsSection: React.FC = () => {
  return (
    <section className="c-projects-section" id="projects">
      <Container>
        <div className="c-projects-section__header">
          <h2 className="c-projects-section__title">Recent Projects</h2>
        </div>

        <div className="c-projects-section__grid">
          {featuredProjectsData.map((project, index) => (
            <Link
              href={project.link || '#'}
              key={project.id}
              className="c-projects-section__card"
              aria-label={`View project details for ${project.title}`}
            >
              <div className="c-projects-section__image-box">
                <Image
                  src={project.imageUrl}
                  alt={project.title}
                  width={600}
                  height={450}
                  className="c-projects-section__image"
                />
              </div>

              <div className="c-projects-section__card-footer">
                <div className="c-projects-section__card-info">
                  <h3 className="c-projects-section__card-title">{project.title}</h3>
                  <span className="c-projects-section__card-meta">
                    {project.area} • {project.location}
                  </span>
                </div>
                <span className="c-projects-section__arrow" aria-hidden="true">
                  <svg
                    width="10"
                    height="16"
                    viewBox="0 0 12 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <polygon points="0,0 11,10 0,20 0,16.8 7.6,10 0,3.2" />
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
};
