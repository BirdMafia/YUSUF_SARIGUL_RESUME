import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaShieldAlt, FaMicrochip, FaDesktop, FaMobileAlt, FaProjectDiagram,
  FaGithub, FaExternalLinkAlt,
} from 'react-icons/fa';
import './Projects.css';
import shoeBaeImg from './ShoeBae.png';
import FPGAImg from './FPGA.png';
import DriveNavImg from './DriveNav.webp';
import TI30Img from './TI30.png';
import TPMImg from './TPM.png';
import ATImg from './AT.webp';

const GH = 'https://github.com/BirdMafia';

const projectGroups = [
  {
    heading: 'Featured',
    projects: [
      {
        title: 'Alert Triage Automation',
        description: 'Security alert pipeline with durable queues, retries and explainable priorities.',
        problem: 'Security teams lose time to duplicate alerts, flaky enrichment APIs and work that silently disappears when a step fails.',
        built: 'A synthetic-alert processing lab that enriches alerts through mock APIs, deduplicates them and ranks them with explainable priorities. It uses durable SQLite queues with atomic claims, expiring leases, bounded retries and audit logs, and exports JSON and Markdown reports. A one-command demo injects HTTP 429 and 503 failures to show recovery.',
        next: 'Reuse the queue and dedupe engine as the alerting layer for a multi-machine PC health checker.',
        icon: <FaShieldAlt />,
        links: [{ label: 'Code', href: `${GH}/Alert-Triage-Automation` }],
        tech: ['Python', 'SQLite', 'HTTP APIs', 'JSON', 'GitHub Actions', 'Automated tests'],
      },
      {
        title: 'IoT Guardian',
        description: 'Authenticated device telemetry that rejects tampered and replayed requests.',
        problem: 'Most DIY sensor setups trust any message that reaches the receiver, so a spoofed or replayed reading looks real.',
        built: 'A simulated-device telemetry service where every request is signed with HMAC-SHA256 over its identity, path, timestamp, nonce and payload hash. It uses constant-time comparison, a 60-second freshness window, persistent replay detection with transactional nonce storage, device-scoped history and strict input validation, with unit and HTTP integration tests in CI.',
        next: 'ESP32 firmware that signs real sensor readings, a Raspberry Pi hub and a phone-friendly dashboard.',
        icon: <FaMicrochip />,
        links: [{ label: 'Code', href: `${GH}/IoT-Guardian` }],
        tech: ['Python', 'SQLite', 'HTTP APIs', 'HMAC-SHA256', 'Integration tests'],
      },
      {
        title: 'Windows Diagnostics Toolkit',
        description: 'PowerShell health checks that produce JSON and standalone HTML reports.',
        problem: 'Quick PC health scripts often hide failures: a check that could not run is reported as healthy.',
        built: 'A PowerShell 7 tool that collects system, CPU, memory, disk, service, event-log and connectivity diagnostics into a structured JSON report and a standalone HTML report. Collectors that cannot run stay visible as unknown, exit codes reflect the overall assessment, and a synthetic demo mode runs without touching the host. Checks run in GitHub Actions on Windows.',
        next: 'macOS and Linux collectors behind the same report format, and a small desktop app that runs checks on a schedule.',
        icon: <FaDesktop />,
        links: [{ label: 'Code', href: `${GH}/Windows-Diagnostics-Toolkit` }],
        tech: ['PowerShell 7', 'CIM', 'JSON', 'HTML reports', 'GitHub Actions'],
      },
    ],
  },
  {
    heading: 'Academic and personal',
    projects: [
      {
        title: 'DriveNav',
        description: 'Assistive driving system that alerts deaf and hard-of-hearing drivers to emergency vehicles.',
        problem: 'Drivers who are deaf or hard of hearing can miss sirens and approaching emergency vehicles.',
        built: 'Senior design capstone that I coordinated. It combines emergency-light recognition (YOLOv5) and siren detection (YAMNet) running on a Raspberry Pi with TensorFlow Lite, a Tkinter display, Bluetooth sensor inputs and GPIO haptic alerts.',
        image: DriveNavImg,
        links: [{ label: 'Case study', href: 'https://yas272.wixsite.com/drivenav-1' }],
        tech: ['Python', 'YOLOv5', 'YAMNet', 'TensorFlow Lite', 'BLE', 'Raspberry Pi'],
      },
      {
        title: 'Tornado Prediction',
        description: 'Tornado-intensity classification from temporal and geographic features.',
        problem: 'Estimating how severe a tornado is likely to be from where and when it forms.',
        built: 'A scikit-learn pipeline with missing-value handling, feature scaling, a Random Forest classifier tuned with GridSearchCV, classification reports and feature-importance analysis.',
        next: 'Hold out the test set before tuning, report results per EF class, and turn it into a storm-risk lookup by address.',
        image: TPMImg,
        links: [{ label: 'Code', href: `${GH}/Tornado_Prediction_Model` }],
        tech: ['Python', 'pandas', 'scikit-learn', 'Random Forest', 'GridSearchCV'],
      },
      {
        title: 'Pocket Lab',
        description: 'iPhone-focused coding workspace for GitHub projects (in progress).',
        problem: 'Editing, running and testing project code away from a laptop is awkward on a phone.',
        built: 'A mobile web application that brings GitHub workflows, script editing, code execution and project testing into one phone-friendly interface.',
        icon: <FaMobileAlt />,
        links: [],
        tech: ['Mobile web', 'GitHub workflows', 'Script editing', 'Project testing'],
      },
      {
        title: 'Local Workflow Automation',
        description: 'Self-hosted n8n automation stack with sandboxed execution and private web search.',
        problem: 'Running AI-assisted automations without sending every workflow through third-party hosted tools.',
        built: 'Self-hosted n8n orchestration in Docker Compose on an Ubuntu VM, with sandboxed code execution and SearXNG web search. Configured API-key authentication, VM port forwarding, container networking, startup procedures and service health checks.',
        icon: <FaProjectDiagram />,
        links: [],
        tech: ['n8n', 'Docker Compose', 'Ubuntu', 'VirtualBox', 'OpenAI API', 'SearXNG'],
      },
      {
        title: 'Apollo Threads',
        description: 'E-commerce storefront for custom apparel.',
        built: 'Built with JavaScript, HTML and CSS on Shopify, with custom interactive storefront features.',
        image: ATImg,
        links: [{ label: 'Site', href: 'http://www.apollo-threads.com/' }],
        tech: ['JavaScript', 'Shopify', 'HTML', 'CSS'],
      },
      {
        title: 'ShoeBae',
        description: 'Sneaker resale marketplace (software engineering group project).',
        built: 'A team-built marketplace for listing and buying sneakers, written in Python with Django.',
        image: shoeBaeImg,
        links: [{ label: 'Code', href: 'https://github.com/citlalih1421/Group3-SE' }],
        tech: ['Python', 'Django', 'HTML', 'CSS'],
      },
      {
        title: 'FPGA Digital Signal Processor',
        description: 'Verilog DSP pipeline for audio signal analysis on a Basys3 board.',
        built: 'Designed and simulated Verilog for a working DSP pipeline on a Basys3 FPGA.',
        image: FPGAImg,
        links: [],
        tech: ['Verilog', 'Basys3', 'FPGA'],
      },
      {
        title: 'TI-30XIIS Calculator Dissection',
        description: 'Hardware teardown and analysis of a scientific calculator.',
        built: 'Disassembled a TI-30XIIS to examine its PCB design, integrated circuits and hardware layout, and documented the logic control IC and power management system.',
        image: TI30Img,
        links: [{ label: 'Write-up', href: 'https://yas272.wixsite.com/yusuf-sarigul' }],
        tech: ['Hardware analysis', 'Reverse engineering', 'PCB disassembly'],
      },
    ],
  },
];

function ProjectCard({ project, onOpen }) {
  return (
    <motion.div
      className="project-card"
      whileHover={{ scale: 1.03 }}
      onClick={() => onOpen(project)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen(project);
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`${project.title}: open details`}
    >
      {project.image ? (
        <img src={project.image} alt="" className="project-thumbnail" />
      ) : (
        <div className="project-thumbnail project-icon" aria-hidden="true">{project.icon}</div>
      )}
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <div className="tech-list compact">
        {project.tech.slice(0, 3).map((t) => (
          <span key={t} className="tech-tag">{t}</span>
        ))}
      </div>
    </motion.div>
  );
}

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (!selectedProject) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedProject]);

  return (
    <div className="projects-section">
      <h2 className="projects-title">Projects</h2>

      {projectGroups.map((group) => (
        <section key={group.heading} className="project-group">
          <h3 className="project-group-title">{group.heading}</h3>
          <div className="projects-grid">
            {group.projects.map((project) => (
              <ProjectCard key={project.title} project={project} onOpen={setSelectedProject} />
            ))}
          </div>
        </section>
      ))}

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className="modal-content"
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <h3 id="project-modal-title">{selectedProject.title}</h3>

              {selectedProject.problem && (
                <>
                  <h4>The problem</h4>
                  <p>{selectedProject.problem}</p>
                </>
              )}
              <h4>What I built</h4>
              <p>{selectedProject.built}</p>
              {selectedProject.next && (
                <>
                  <h4>What&apos;s next</h4>
                  <p>{selectedProject.next}</p>
                </>
              )}

              <div className="tech-list">
                {selectedProject.tech.map((t) => (
                  <span key={t} className="tech-tag">{t}</span>
                ))}
              </div>

              <div className="modal-actions">
                {selectedProject.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    {link.href.startsWith('https://github.com') ? <FaGithub /> : <FaExternalLinkAlt />}
                    {' '}{link.label}
                  </a>
                ))}
                <button
                  type="button"
                  className="close-btn"
                  onClick={() => setSelectedProject(null)}
                  autoFocus
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Projects;
