import React, { useState } from 'react';
import { MapPin, Calendar, CheckCircle2, FileText, Award, Eye } from 'lucide-react';
import { experiencesData, type InternshipEvidence } from '../../data/experience';
import { ImageLightboxModal, type LightboxData } from './ImageLightboxModal';
import { RevealText } from '../effects/RevealText';
import { RevealBlock } from '../effects/RevealBlock';
import styles from './Chapter05_Experience.module.css';

export const Chapter05Experience: React.FC = () => {
  const [lightboxData, setLightboxData] = useState<LightboxData | null>(null);

  const handlePreviewEvidence = (organization: string, evidence: InternshipEvidence) => {
    setLightboxData({
      title: `${organization} — ${evidence.label}`,
      subtitle: evidence.verificationNote,
      issuerOrCategory: organization,
      imagePath: evidence.assetPath,
      details: evidence.verificationNote || `Official verified ${evidence.label} from ${organization}.`,
    });
  };

  return (
    <section id="experience" className={styles.section} aria-label="Work Experience">
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.eyebrow}>
            <span className={styles.chapterNumber}>EXPERIENCE / 04</span>
            <span className={styles.separator}>·</span>
            <span>PROFESSIONAL TIMELINE</span>
          </div>
          <RevealText tag="h2" className={styles.headline}>
            Internships, contributions, and verified evidence.
          </RevealText>
          <p className={styles.subheadline}>
            Practical software development and machine learning engineering contributions with verifiable supporting documents.
          </p>
        </div>

        {/* Balanced 2-Column Internship Cards Grid */}
        <div className={styles.experienceGrid}>
          {experiencesData.map((exp, idx) => (
            <RevealBlock key={exp.id} delayMs={idx * 80} className={styles.gridItem}>
              <article className={styles.experienceCard}>
                {/* Card Top Meta */}
                <div className={styles.cardTopRow}>
                  <span className={styles.roleBadge}>{exp.badge || 'Engineering'}</span>
                  <div className={styles.metaBadges}>
                    <span className={styles.periodPill}>
                      <Calendar size={12} aria-hidden="true" />
                      <span>{exp.period}</span>
                    </span>
                    <span className={styles.locationPill}>
                      <MapPin size={12} aria-hidden="true" />
                      <span>{exp.location}</span>
                    </span>
                  </div>
                </div>

                {/* Role & Organization */}
                <h3 className={styles.roleTitle}>{exp.role}</h3>
                <div className={styles.orgName}>{exp.organization}</div>

                {/* Summary */}
                <p className={styles.summarySentence}>{exp.summary}</p>

                {/* Contributions */}
                <ul className={styles.contributionsList}>
                  {exp.contributions.map((c, i) => (
                    <li key={i} className={styles.contributionItem}>
                      <CheckCircle2 size={14} className={styles.checkIcon} aria-hidden="true" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>

                {/* Compact Skills */}
                <div className={styles.techPillRow}>
                  {exp.skills.map((s) => (
                    <span key={s} className={styles.techPill}>
                      {s}
                    </span>
                  ))}
                </div>

                {/* Compact Verified Document Actions */}
                <div className={styles.evidenceSection}>
                  <span className={styles.evidenceLabel}>VERIFIED EVIDENCE ({exp.evidence.length})</span>
                  <div className={styles.evidenceButtons}>
                    {exp.evidence.map((ev) => {
                      const isOffer = ev.type === 'offer-letter';
                      return (
                        <button
                          key={ev.id}
                          type="button"
                          className={styles.evidenceBtn}
                          onClick={() => handlePreviewEvidence(exp.organization, ev)}
                          data-cursor="pointer"
                          aria-label={`Preview ${ev.label} from ${exp.organization}`}
                        >
                          <span className={styles.evidenceBtnIcon} aria-hidden="true">
                            {isOffer ? <FileText size={13} /> : <Award size={13} />}
                          </span>
                          <span>{ev.label}</span>
                          <Eye size={12} className={styles.evidenceEyeIcon} aria-hidden="true" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </article>
            </RevealBlock>
          ))}
        </div>
      </div>

      {/* Enlarged Accessible Document Lightbox */}
      <ImageLightboxModal
        data={lightboxData}
        isOpen={Boolean(lightboxData)}
        onClose={() => setLightboxData(null)}
      />
    </section>
  );
};
