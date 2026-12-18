import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import styles from './index.module.css';

const GITHUB_URL = 'https://github.com/Sohail-AI-Architect/physical-ai-humanoid-robotics-textbook';

const stats = ['4 Core Modules', 'ROS 2 & Gazebo', 'NVIDIA Isaac', 'RAG AI Assistant'];

/** Curriculum pillars shown on the landing page. */
const features = [
  {
    number: '01',
    title: 'ROS 2 & Navigation',
    desc: 'Master Robot Operating System 2, SLAM, autonomous navigation, and multi-robot communication.',
    href: '/docs/module-1-ros2',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="5" cy="6" r="2.5" />
        <circle cx="19" cy="6" r="2.5" />
        <circle cx="12" cy="18" r="2.5" />
        <path d="M7.2 7.2 10.5 15.8M16.8 7.2 13.5 15.8M7.5 6h9" />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Gazebo & Unity Simulation',
    desc: 'Build and test robots in photorealistic 3D environments before deploying to hardware.',
    href: '/docs/module-2-gazebo-unity',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 2.8 21 7.4v9.2L12 21.2 3 16.6V7.4L12 2.8Z" />
        <path d="M3 7.4 12 12l9-4.6M12 12v9.2" />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'NVIDIA Isaac Platform',
    desc: 'Leverage GPU-accelerated simulation, Isaac Sim, and edge deployment on Jetson.',
    href: '/docs/module-3-nvidia-isaac',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="6.5" y="6.5" width="11" height="11" rx="2.2" />
        <path d="M9.8 3v3.5M14.2 3v3.5M9.8 17.5V21M14.2 17.5V21M3 9.8h3.5M3 14.2h3.5M17.5 9.8H21M17.5 14.2H21" />
        <path d="M10 10.5h4v3h-4z" />
      </svg>
    ),
  },
  {
    number: '04',
    title: 'Vision-Language-Action Models',
    desc: 'Train VLA models that let humanoid robots understand and act on natural language instructions.',
    href: '/docs/module-4-vla-capstone',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z" />
        <circle cx="12" cy="12" r="2.6" />
        <path d="M18.8 3.4v3.2M17.2 5h3.2" />
      </svg>
    ),
  },
];

/**
 * Landing page. Colours resolve through CSS tokens and CSS-module classes so
 * the hero, stats and module cards stay legible in both themes.
 */
export default function Home(): React.JSX.Element {
  return (
    <Layout
      title="Physical AI & Humanoid Robotics"
      description="A university-level textbook covering ROS 2, simulation, NVIDIA Isaac, and Vision-Language-Action models for humanoid robotics."
    >
      <div className={`${styles.page} lpPage`}>
        <section className={`${styles.hero} lpHero`}>
          <div className={styles.heroBackground} aria-hidden="true">
            <div className={styles.grid} />
            <div className={styles.glowA} />
            <div className={styles.glowB} />
          </div>

          <div className={`${styles.heroInner} lpHeroInner`}>
            <span className={`${styles.eyebrow} lpHeroEyebrow`}>
              <span className={styles.eyebrowDot} aria-hidden="true" />
              Open-Source AI Robotics Curriculum • ROS 2 • Isaac • VLA
            </span>

            <h1 className={`${styles.title} lpHeroTitle`}>
              Physical AI &amp;{' '}
              <span className={styles.titleAccent}>Humanoid Robotics</span>
            </h1>

            <p className={`${styles.subtitle} lpHeroSubtitle`}>
              From digital brain to embodied intelligence. A complete university-level curriculum
              covering ROS 2, simulation, NVIDIA Isaac, and Vision-Language-Action models — with an
              AI study companion grounded in every chapter.
            </p>

            <div className={`${styles.actions} lpHeroActions`}>
              <Link
                className={styles.primaryAction}
                to="/docs/intro-physical-ai/week-1-2-foundations"
              >
                Start Learning
                <span className={styles.arrow} aria-hidden="true">→</span>
              </Link>
              <a
                className={styles.secondaryAction}
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55v-2.15c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.55A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                </svg>
                Explore on GitHub
              </a>
            </div>

            <div className={`${styles.statsStrip} lpHeroStats`} aria-label="Curriculum highlights">
              {stats.map((stat) => (
                <span key={stat} className={`${styles.stat} lpHeroStat`}>
                  {stat}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className={`${styles.modules} lpModules`} aria-labelledby="curriculum-heading">
          <div className={`${styles.modulesHeader} lpModulesHeader`}>
            <span className={`${styles.sectionLabel} lpSectionLabel`}>The Curriculum</span>
            <h2 id="curriculum-heading" className={`${styles.sectionTitle} lpSectionTitle`}>
              Four modules. One embodied AI stack.
            </h2>
          </div>

          <div className={`${styles.moduleGrid} lpModuleGrid`}>
            {features.map((feature) => (
              <article key={feature.title} className={`${styles.moduleCard} lpCard`}>
                <div className={`${styles.cardTop} lpCardTop`}>
                  <span className={`${styles.iconTile} lpIconTile`} aria-hidden="true">
                    {feature.icon}
                  </span>
                  <span className={`${styles.moduleNumber} lpModuleNumber`}>{feature.number}</span>
                </div>
                <h3 className={`${styles.moduleTitle} lpModuleTitle`}>{feature.title}</h3>
                <p className={`${styles.moduleDesc} lpModuleDesc`}>{feature.desc}</p>
                <Link to={feature.href} className={`${styles.moduleLink} lpModuleLink`}>
                  Explore Module
                  <span className={styles.arrow} aria-hidden="true">→</span>
                </Link>
              </article>
            ))}
          </div>
        </section>
      </div>
    </Layout>
  );
}
