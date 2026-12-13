import React from 'react';
import { ArrowRight, BrainCircuit, FlaskConical, MessageSquareCode, Network, Layers, ShieldCheck } from 'lucide-react';
import { RevealText } from '../effects/RevealText';
import { RevealBlock } from '../effects/RevealBlock';
import styles from './Chapter02_About.module.css';

interface InterestItem {
  label: string;
  icon: React.ReactNode;
}

const INTERESTS: InterestItem[] = [
  { label: 'AI & Machine Learning', icon: <BrainCircuit size={15} /> },
  { label: 'AI Research & Experimentation', icon: <FlaskConical size={15} /> },
  { label: 'LLMs & Model Behaviour', icon: <MessageSquareCode size={15} /> },
  { label: 'Model Architectures & Evaluation', icon: <ShieldCheck size={15} /> },
  { label: 'RAG & Intelligent Agents', icon: <Network size={15} /> },
  { label: 'System Architecture & Software Engineering', icon: <Layers size={15} /> },
];

interface Chapter02AboutProps {
  onExploreWork: () => void;
}

export const Chapter02About: React.FC<Chapter02AboutProps> = ({ onExploreWork }) => {
  return (
    <section id="about" className={styles.section} aria-label="About Aditya">
      <div className={styles.container}>
        {/* Editorial Subtitle / Chapter Index */}
        <div className={styles.header}>
          <div className={styles.eyebrow}>
            <span className={styles.chapterNumber}>ABOUT / 02</span>
          </div>
          <RevealText tag="h2" className={styles.headline}>
            Exploring intelligent systems, from model behaviour to reliable software.
          </RevealText>
        </div>

        {/* Crisp Two-Column Composition */}
        <div className={styles.contentGrid}>
          {/* Left Column: Concise Research & Engineering Statement */}
          <RevealBlock className={styles.textColumn} delayMs={60}>
            <div className={styles.leadCard}>
              <p className={styles.leadParagraph}>
                I am interested in understanding how intelligent systems work — from the behaviour and evaluation of language models to the architectures that make AI applications reliable.
              </p>
              <p className={styles.supportingParagraph}>
                I enjoy exploring research ideas, experimenting with models, and turning technical concepts into useful, dependable software.
              </p>
            </div>

            <div className={styles.actionRow}>
              <button
                type="button"
                className={styles.exploreBtn}
                onClick={onExploreWork}
                data-cursor="pointer"
                aria-label="Jump to Selected Projects"
              >
                <span>Explore Selected Projects</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </RevealBlock>

          {/* Right Column: Focused Research & Technical Interests */}
          <RevealBlock className={styles.interestsColumn} delayMs={120}>
            <div className={styles.interestsCard}>
              <span className={styles.interestsEyebrow}>AREAS OF INTEREST & EXPLORATION</span>
              <ul className={styles.interestsGrid}>
                {INTERESTS.map((item) => (
                  <li key={item.label} className={styles.interestPill}>
                    <span className={styles.interestIcon} aria-hidden="true">
                      {item.icon}
                    </span>
                    <span>{item.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
};
