import React from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import styles from './HeroSection.module.css';

interface HeroSectionProps {
  onExploreWork: () => void;
  onDiscoverStory: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreWork,
  onDiscoverStory,
}) => {
  return (
    <section
      id="hero"
      className={styles.heroSection}
      aria-label="Introduction"
    >
      <div className={styles.ambientBackdrop} aria-hidden="true" />

      <div className={styles.container}>
        <div className={styles.eyebrow}>
          <span className={styles.eyebrowDot} aria-hidden="true" />
          <span>SOFTWARE ENGINEERING · AI/ML · INTELLIGENT SYSTEMS</span>
        </div>

        <h1 className={styles.nameHeadline}>
          {siteConfig.name}
        </h1>

        <p className={styles.tagline}>
          Where ambitious ideas become{' '}
          <span className={styles.taglineAccent}>intelligent experiences.</span>
        </p>

        <p className={styles.description}>
          Computer science undergraduate exploring AI research, LLMs, model
          behaviour and system architecture — while building thoughtful,
          dependable software.
        </p>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.primaryButton}
            onClick={onExploreWork}
            data-cursor="pointer"
          >
            <span>Explore Projects</span>
            <ArrowRight size={16} />
          </button>

          <button
            type="button"
            className={styles.secondaryButton}
            onClick={onDiscoverStory}
            data-cursor="pointer"
          >
            <span>About Me</span>
            <ArrowDown size={15} />
          </button>
        </div>

        <div className={styles.metaRow}>
          <span className={styles.metaItem}>
            <MapPin size={13} aria-hidden="true" />
            <span>{siteConfig.location}</span>
          </span>
          <span className={styles.metaDivider} aria-hidden="true" />
          <span className={styles.metaItem}>B.Tech CSE · PSIT Kanpur</span>
          <span className={styles.metaDivider} aria-hidden="true" />
          <div className={styles.socialLinks}>
            <a
              href={siteConfig.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              data-cursor="pointer"
            >
              <span>GitHub</span>
              <ArrowUpRight size={12} aria-hidden="true" />
            </a>
            <a
              href={siteConfig.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              data-cursor="pointer"
            >
              <span>LinkedIn</span>
              <ArrowUpRight size={12} aria-hidden="true" />
            </a>
            <a
              href={siteConfig.socials.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              data-cursor="pointer"
            >
              <span>LeetCode</span>
              <ArrowUpRight size={12} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <button
        type="button"
        className={styles.scrollCue}
        onClick={onDiscoverStory}
        aria-label="Scroll to About section"
        data-cursor="pointer"
      >
        <span className={styles.scrollCueLabel}>Scroll to explore</span>
        <span className={styles.scrollCueLine} aria-hidden="true" />
      </button>
    </section>
  );
};
