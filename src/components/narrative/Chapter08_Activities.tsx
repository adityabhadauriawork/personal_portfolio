import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { activitiesData } from '../../data/activities';
import { RevealText } from '../effects/RevealText';
import { RevealBlock } from '../effects/RevealBlock';
import styles from './Chapter08_Activities.module.css';

export const Chapter08Activities: React.FC = () => {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="activities" className={styles.section} aria-label="Activities and Technical Initiatives">
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.eyebrow}>
            <span className={styles.chapterNumber}>ACTIVITIES / 08</span>
            <span className={styles.separator}>·</span>
            <span>TECHNICAL INITIATIVES</span>
          </div>
          <RevealText tag="h2" className={styles.headline}>
            Competitive sprints, engineering labs, and continuous practice.
          </RevealText>
          <p className={styles.subheadline}>
            Ongoing technical practice across algorithmic problem solving, hackathon prototyping, applied AI exploration, and science exhibitions.
          </p>
        </div>

        {/* Compact 2-Column Activity Cards */}
        <div className={styles.activitiesGrid}>
          {activitiesData.map((activity, idx) => {
            const isExpanded = Boolean(expandedIds[activity.id]);

            return (
              <RevealBlock key={activity.id} delayMs={(idx % 2) * 70} className={styles.gridItem}>
                <article className={styles.activityCard} aria-labelledby={`activity-title-${activity.id}`}>
                  {/* Top Row: Category Pill & Compact Metric */}
                  <div className={styles.cardTopRow}>
                    <div className={styles.categoryTag}>
                      <span className={styles.categoryDot} aria-hidden="true" />
                      <span>{activity.category}</span>
                    </div>

                    {activity.metric && (
                      <div className={styles.metricBadge}>
                        <span className={styles.metricVal}>{activity.metric}</span>
                        {activity.metricLabel && (
                          <span className={styles.metricLbl}>{activity.metricLabel}</span>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Title & Context */}
                  <h3 id={`activity-title-${activity.id}`} className={styles.activityTitle}>
                    {activity.title}
                  </h3>
                  <div className={styles.activityContext}>
                    {activity.timeframe} · {activity.roleOrContext}
                  </div>

                  {/* Crisp Summary */}
                  <p className={styles.activitySummary}>{activity.summary}</p>

                  {/* Expandable Highlights (keeps full detail accessible without clutter) */}
                  {isExpanded && (
                    <ul className={styles.highlightsList}>
                      {activity.highlights.map((highlight, hIdx) => (
                        <li key={hIdx} className={styles.highlightItem}>
                          <span className={styles.highlightBullet} aria-hidden="true" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Footer: Compact Tags + Expand Toggle */}
                  <div className={styles.cardFooter}>
                    <div className={styles.tagsRow}>
                      {activity.tags.slice(0, 4).map((tag) => (
                        <span key={tag} className={styles.tagPill}>
                          {tag}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      className={styles.detailsToggleBtn}
                      onClick={() => toggleExpand(activity.id)}
                      aria-expanded={isExpanded}
                      data-cursor="pointer"
                    >
                      <span>{isExpanded ? 'Hide details' : 'Key highlights'}</span>
                      {isExpanded ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                    </button>
                  </div>
                </article>
              </RevealBlock>
            );
          })}
        </div>
      </div>
    </section>
  );
};
