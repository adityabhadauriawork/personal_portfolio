import React from 'react';
import { GraduationCap, MapPin, Calendar, Cpu, BookOpen, Code2 } from 'lucide-react';
import { educationData } from '../../data/education';
import { RevealText } from '../effects/RevealText';
import { RevealBlock } from '../effects/RevealBlock';
import styles from './Chapter06_Education.module.css';

interface FoundationGroup {
  title: string;
  icon: React.ReactNode;
  topics: string[];
}

const FOUNDATION_GROUPS: FoundationGroup[] = [
  {
    title: 'Core Computer Science',
    icon: <Cpu size={15} />,
    topics: ['Data Structures', 'Algorithms', 'Operating Systems', 'Distributed Systems'],
  },
  {
    title: 'AI & Mathematical Foundations',
    icon: <BookOpen size={15} />,
    topics: ['Machine Learning', 'AI/ML Architectures', 'Advanced Mathematics', 'Analytical Sciences'],
  },
  {
    title: 'Engineering & Problem Solving',
    icon: <Code2 size={15} />,
    topics: ['Competitive Programming', 'National Hackathons', 'Programming Logic', 'Collaborative Engineering'],
  },
];

export const Chapter06Education: React.FC = () => {
  return (
    <section id="education" className={styles.section} aria-label="Academic Education">
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.eyebrow}>
            <span className={styles.chapterNumber}>EDUCATION / 07</span>
            <span className={styles.separator}>·</span>
            <span>ACADEMIC FOUNDATION</span>
          </div>
          <RevealText tag="h2" className={styles.headline}>
            Academic history and computational foundations.
          </RevealText>
          <p className={styles.subheadline}>
            A structured progression through collegiate Computer Science and foundational school sciences.
          </p>
        </div>

        {/* Part 1: Compact Academic History Timeline / Cards */}
        <div className={styles.subsectionLabel}>ACADEMIC HISTORY</div>
        <div className={styles.educationGrid}>
          {educationData.map((edu, idx) => (
            <RevealBlock key={edu.id} delayMs={idx * 70} className={styles.gridItem}>
              <article className={`${styles.eduCard} ${idx === 0 ? styles.primaryEduCard : ''}`}>
                <div className={styles.cardTop}>
                  <span className={styles.badgePill}>
                    <GraduationCap size={13} aria-hidden="true" />
                    <span>{edu.badge}</span>
                  </span>
                  <span className={styles.datePill}>
                    <Calendar size={12} aria-hidden="true" />
                    <span>{edu.dates}</span>
                  </span>
                </div>

                <h3 className={styles.institutionName}>{edu.institution}</h3>

                <div className={styles.qualificationRow}>
                  <span className={styles.qualification}>{edu.qualification}</span>
                  {edu.degree && <span className={styles.degreeSpan}>· {edu.degree}</span>}
                </div>

                <div className={styles.locationRow}>
                  <MapPin size={12} aria-hidden="true" />
                  <span>{edu.location}</span>
                </div>

                <p className={styles.shortDescription}>{edu.shortDescription}</p>

                <ul className={styles.highlightsList}>
                  {edu.highlights.map((h, i) => (
                    <li key={i} className={styles.highlightItem}>
                      <span className={styles.highlightDot} aria-hidden="true" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                {edu.footerMeta && (
                  <div className={styles.footerMeta}>{edu.footerMeta}</div>
                )}
              </article>
            </RevealBlock>
          ))}
        </div>

        {/* Part 2: Computational Foundations Grouped Categories */}
        <div className={styles.foundationsBlock}>
          <div className={styles.subsectionLabel}>COMPUTATIONAL FOUNDATIONS</div>
          <div className={styles.foundationsGrid}>
            {FOUNDATION_GROUPS.map((group) => (
              <div key={group.title} className={styles.foundationCard}>
                <div className={styles.foundationHeader}>
                  <span className={styles.foundationIcon} aria-hidden="true">
                    {group.icon}
                  </span>
                  <h3 className={styles.foundationTitle}>{group.title}</h3>
                </div>
                <div className={styles.topicTags}>
                  {group.topics.map((topic) => (
                    <span key={topic} className={styles.topicTag}>
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
