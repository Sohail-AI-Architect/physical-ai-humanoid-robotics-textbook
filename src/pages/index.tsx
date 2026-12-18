import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import styles from './index.module.css';

/** Curriculum pillars shown on the landing page. */
const features = [
  {
    title: 'ROS 2 & Navigation',
    desc: 'Master Robot Operating System 2, SLAM, autonomous navigation, and multi-robot communication.',
  },
  {
    title: 'Gazebo & Unity Simulation',
    desc: 'Build and test robots in photorealistic 3D environments before deploying to hardware.',
  },
  {
    title: 'NVIDIA Isaac Platform',
    desc: 'Leverage GPU-accelerated simulation, Isaac Sim, and edge deployment on Jetson.',
  },
  {
    title: 'Vision-Language-Action Models',
    desc: 'Train VLA models that let humanoid robots understand and act on natural language instructions.',
  },
];

/**
 * Landing page. Colours come from CSS-module classes (Infima variables) rather
 * than inline hex values so the page survives the light/dark theme toggle.
 */
export default function Home(): React.JSX.Element {
  return (
    <Layout
      title="Physical AI & Humanoid Robotics"
      description="A university-level textbook covering ROS 2, simulation, NVIDIA Isaac, and Vision-Language-Action models for humanoid robotics."
    >
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <h1 className={styles.title}>Physical AI &amp; Humanoid Robotics</h1>

          <p className={styles.subtitle}>
            From Digital Brain to Embodied Humanoid Intelligence. A comprehensive university
            course covering ROS 2, simulation, NVIDIA Isaac, and Vision-Language-Action models.
          </p>

          <div className={styles.actions}>
            <Link className={styles.primaryAction} to="/docs/intro-physical-ai/week-1-2-foundations">
              Start Learning
            </Link>
            <a
              className={styles.secondaryAction}
              href="https://github.com/Sohail-AI-Architect/physical-ai-humanoid-robotics-textbook"
            >
              GitHub
            </a>
          </div>
        </div>
      </section>

      <section className={styles.features}>
        {features.map((feature) => (
          <article key={feature.title} className={styles.featureCard}>
            <h3 className={styles.featureTitle}>{feature.title}</h3>
            <p className={styles.featureDesc}>{feature.desc}</p>
          </article>
        ))}
      </section>
    </Layout>
  );
}
