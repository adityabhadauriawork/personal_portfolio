import React, { useState } from 'react';
import {
  ExternalLink,
  ArrowUpRight,
  ShieldAlert,
  Navigation as NavigationIcon,
} from 'lucide-react';
import { GithubIcon } from '../ui/BrandIcons';
import { projectsData, type Project } from '../../data/projects';
import { ProjectDetailModal } from './ProjectDetailModal';
import { RevealText } from '../effects/RevealText';
import { RevealBlock } from '../effects/RevealBlock';
import styles from './Chapter04_Projects.module.css';

// =============================================================================
// Compact, Consistent 16:9 Project Visual Covers
// =============================================================================

/** LinkForge (MERN Stack): Telemetry & Redirect Engine Preview */
const LinkForgePreview: React.FC = () => (
  <div className={styles.previewTelemetry}>
    <div className={styles.previewHeaderRow}>
      <span className={styles.previewBadge}>MERN Stack Engine</span>
      <span className={styles.previewMeta}>/lnk/v9x4p → Redirect</span>
    </div>
    <div className={styles.telemetryStats}>
      <div className={styles.statCol}>
        <span className={styles.statNum}>&lt; 4ms</span>
        <span className={styles.statLabel}>Cache</span>
      </div>
      <div className={styles.statCol}>
        <span className={styles.statNum}>62-Base</span>
        <span className={styles.statLabel}>Hash</span>
      </div>
      <div className={styles.statCol}>
        <span className={styles.statNum}>Redis</span>
        <span className={styles.statLabel}>Rate Limit</span>
      </div>
    </div>
    <div className={styles.previewFooterRow}>
      <span>Async Event Buffer · Dual-Tier Caching &amp; Analytics</span>
    </div>
  </div>
);

/** CausalLens: Restrained Typographic Multimodal RCA Cover */
const CausalLensPreview: React.FC = () => (
  <div className={styles.typographicCover}>
    <div className={styles.previewHeaderRow}>
      <span className={styles.previewBadge}>Multimodal RCA</span>
      <span className={styles.previewMeta}>Incident Window Alignment</span>
    </div>
    <div className={styles.typoCenter}>
      <span className={styles.typoDisplay}>CausalLens</span>
      <div className={styles.modalityRow}>
        <span className={styles.modalityChip}>Metrics</span>
        <span className={styles.modalityChip}>Logs</span>
        <span className={styles.modalityChip}>Traces</span>
        <span className={styles.modalityChip}>Service Graph</span>
      </div>
    </div>
    <div className={styles.previewFooterRow}>
      <span>PyTorch · Hugging Face · FAISS · NetworkX</span>
    </div>
  </div>
);

/** AegisAgent: Restrained Typographic LLM Agent Evaluation Cover */
const AegisAgentPreview: React.FC = () => (
  <div className={styles.typographicCover}>
    <div className={styles.previewHeaderRow}>
      <span className={styles.previewBadge}>Agent Evaluation</span>
      <span className={styles.previewMeta}>Reliability &amp; Safety</span>
    </div>
    <div className={styles.typoCenter}>
      <span className={styles.typoDisplay}>AegisAgent</span>
      <div className={styles.modalityRow}>
        <span className={styles.modalityChip}>Tool Calling</span>
        <span className={styles.modalityChip}>RAG Grounding</span>
        <span className={styles.modalityChip}>Policy Gating</span>
      </div>
    </div>
    <div className={styles.previewFooterRow}>
      <span>LlamaIndex · Groq · FastAPI · Docker</span>
    </div>
  </div>
);

/** AutoMind Enterprise: Compact Dashboard & Forecasting Preview */
const AutoMindPreview: React.FC = () => (
  <div className={styles.previewDashboard}>
    <div className={styles.previewHeaderRow}>
      <span className={styles.previewBadge}>Live Platform</span>
      <span className={styles.previewMeta}>automind-enterprise.streamlit.app</span>
    </div>
    <div className={styles.dashChart}>
      <div className={styles.chartBars}>
        <div className={styles.barItem} style={{ height: '42%' }}><span className={styles.barVal}>Q1</span></div>
        <div className={styles.barItem} style={{ height: '62%' }}><span className={styles.barVal}>Q2</span></div>
        <div className={styles.barItem} style={{ height: '82%' }}><span className={styles.barVal}>Q3</span></div>
        <div className={`${styles.barItem} ${styles.barActive}`} style={{ height: '94%' }}><span className={styles.barVal}>Q4*</span></div>
      </div>
    </div>
    <div className={styles.previewFooterRow}>
      <span>Forecasting Pipelines · Grounded LLM Copilot</span>
    </div>
  </div>
);

/** REACT-X: Compact Geospatial Hazard Map & Route Preview */
const ReactXPreview: React.FC = () => (
  <div className={styles.previewGeospatial}>
    <div className={styles.previewHeaderRow}>
      <span className={styles.geoStatus}>
        <ShieldAlert size={12} />
        <span>Thermal Hazard Grid</span>
      </span>
      <span className={styles.previewMeta}>26.45° N, 80.33° E</span>
    </div>
    <div className={styles.geoMapArea}>
      <div className={styles.hazardZone}>
        <span className={styles.hazardLabel}>Thermal Zone</span>
      </div>
      <svg className={styles.routeSvg} viewBox="0 0 260 90">
        <path
          d="M 20 74 Q 75 22, 140 56 T 240 20"
          fill="none"
          stroke="#10B981"
          strokeWidth="2.5"
          strokeDasharray="5 3"
        />
        <circle cx="20" cy="74" r="4" fill="#3B82F6" />
        <circle cx="240" cy="20" r="4" fill="#10B981" />
      </svg>
      <div className={styles.safeBeacon}>
        <NavigationIcon size={11} />
        <span>Safe Route</span>
      </div>
    </div>
    <div className={styles.previewFooterRow}>
      <span>A* Pathfinding · Dynamic Hazard Buffer Matrix</span>
    </div>
  </div>
);

/** OpsForge: Compact Workflow DAG Preview */
const OpsForgePreview: React.FC = () => (
  <div className={styles.previewWorkflow}>
    <div className={styles.previewHeaderRow}>
      <span className={styles.previewBadge}>Durable DAG</span>
      <span className={styles.previewMeta}>Event-Driven Queue</span>
    </div>
    <div className={styles.wfPipeline}>
      <div className={`${styles.wfNode} ${styles.wfDone}`}>
        <span className={styles.wfStep}>01</span>
        <span className={styles.wfLabel}>Ingest</span>
      </div>
      <span className={styles.wfArrow}>→</span>
      <div className={`${styles.wfNode} ${styles.wfDone}`}>
        <span className={styles.wfStep}>02</span>
        <span className={styles.wfLabel}>Verify</span>
      </div>
      <span className={styles.wfArrow}>→</span>
      <div className={`${styles.wfNode} ${styles.wfActive}`}>
        <span className={styles.wfStep}>03</span>
        <span className={styles.wfLabel}>Run</span>
      </div>
      <span className={styles.wfArrow}>→</span>
      <div className={styles.wfNode}>
        <span className={styles.wfStep}>04</span>
        <span className={styles.wfLabel}>Outbox</span>
      </div>
    </div>
    <div className={styles.previewFooterRow}>
      <span>Exponential Retries · Idempotency · Redis BullMQ</span>
    </div>
  </div>
);

export const Chapter04Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const handleOpenCaseStudy = (project: Project) => {
    setSelectedProject(project);
  };

  return (
    <section id="projects" className={styles.section} aria-label="Projects">
      <div className={styles.container}>
        {/* Section Header */}
        <div className={styles.header}>
          <div className={styles.eyebrow}>
            <span className={styles.chapterNumber}>PROJECTS / 03</span>
            <span className={styles.separator}>·</span>
            <span>SELECTED WORK</span>
          </div>
          <RevealText tag="h2" className={styles.headline}>
            Selected projects and working case studies.
          </RevealText>
          <p className={styles.subheadline}>
            Research experiments, AI evaluation frameworks, and full-stack software systems built to address real technical problems.
          </p>
        </div>

        {/* Balanced 2-Column Project Cards Grid */}
        <div className={styles.projectsGrid}>
          {projectsData.map((project, index) => {
            const isMern = project.id === 'linkforge';

            return (
              <RevealBlock key={project.id} delayMs={(index % 2) * 70} className={styles.gridItem}>
                <article className={styles.projectCard}>
                  {/* Controlled 16:9 Visual Cover */}
                  <div
                    className={styles.mediaWrap}
                    onClick={() => handleOpenCaseStudy(project)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleOpenCaseStudy(project);
                      }
                    }}
                    aria-label={`Open full details for ${project.title}`}
                    data-cursor="pointer"
                  >
                    {project.id === 'linkforge' && <LinkForgePreview />}
                    {project.id === 'causallens' && <CausalLensPreview />}
                    {project.id === 'aegisagent' && <AegisAgentPreview />}
                    {project.id === 'automind-enterprise' && <AutoMindPreview />}
                    {project.id === 'react-x' && <ReactXPreview />}
                    {project.id === 'opsforge' && <OpsForgePreview />}
                  </div>

                  {/* Card Content Body */}
                  <div className={styles.cardBody}>
                    <div className={styles.metaRow}>
                      <span className={styles.projectNum}>{project.number}</span>
                      <span className={styles.separator}>/</span>
                      <span className={styles.categoryLabel}>{project.category}</span>
                      {isMern && <span className={styles.mernBadge}>MERN Stack</span>}
                    </div>

                    <h3 className={styles.projectTitle}>
                      {project.title}
                    </h3>

                    <p className={styles.projectDescription}>{project.shortDescription}</p>

                    {/* Compact Technology Tags */}
                    <div className={styles.techPills}>
                      {project.technologies.slice(0, 5).map((tech) => (
                        <span key={tech} className={styles.techPill}>
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 5 && (
                        <span className={styles.moreTechPill}>
                          +{project.technologies.length - 5}
                        </span>
                      )}
                    </div>

                    {/* Actions Footer */}
                    <div className={styles.actionRow}>
                      <button
                        type="button"
                        className={styles.viewCaseStudyBtn}
                        onClick={() => handleOpenCaseStudy(project)}
                        aria-label={`View full details for ${project.title}`}
                        data-cursor="pointer"
                      >
                        <span>View Details</span>
                        <ArrowUpRight size={14} />
                      </button>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.secondaryLink}
                          data-cursor="pointer"
                          aria-label={`Open live deployment for ${project.title}`}
                        >
                          <ExternalLink size={14} />
                          <span>Live Demo</span>
                        </a>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.secondaryLink}
                          data-cursor="pointer"
                          aria-label={`View GitHub repository for ${project.title}`}
                        >
                          <GithubIcon size={14} />
                          <span>GitHub</span>
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </RevealBlock>
            );
          })}
        </div>
      </div>

      {/* Case Study Detail Modal */}
      <ProjectDetailModal
        project={selectedProject}
        isOpen={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
