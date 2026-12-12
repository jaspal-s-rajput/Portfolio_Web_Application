import React, { useState, useEffect } from 'react';
import {
  ExternalLink,
  Github,
  BugPlayIcon,
  Smartphone,
  Globe,
  CheckCircle2,
  ArrowUpRight,
  Lock,
  X,
  FolderGit2
} from 'lucide-react';
import HindNational from "../media/hnbProject.png";
import RgpvSports from "../media/RgpvSports.png";
import YaarsSociety from "../media/yaarsPrjct.png";
import PortfolioApp from "../media/portfolioProject.png";
import Shrium from "../media/shriumPrjct.png";
import CivicPulse from "../media/CivicPulseBanner.png";
import LeetInsightProject from "../media/LeetInsightProject.png";

interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  image?: string;
  codeLabel?: string;
  fallbackIcon?: React.ReactNode;
  technologies: string[];
  category: 'QA Automation' | 'Full Stack' | 'Web App' | 'Cross Platform';
  flagship?: boolean;
  liveUrl: string;
  githubUrl: string;
}

const Projects: React.FC = () => {
  const projects: ProjectItem[] = [
    {
      id: 'lise-task-automation',
      title: 'LISE Task Automation',
      subtitle: 'Enterprise Web UI Test Suite',
      description:
        'Built automated UI test coverage for authentication, dashboard, password-reset, and core enterprise application workflows using Playwright and TypeScript.',
      highlights: [
        'Automated UI test coverage across authentication, dashboard, and password-reset flows',
        'Structured with Page Object Model (POM), reusable locators, and environment-specific config',
        'Organized smoke and regression test suites with maintained test data in Playwright Test'
      ],
      codeLabel: 'tests/e2e/auth.spec.ts',
      fallbackIcon: <BugPlayIcon className="w-6 h-6 text-blue-400" />,
      technologies: ['Playwright', 'TypeScript', 'Page Object Model', 'Playwright Test'],
      category: 'QA Automation',
      flagship: true,
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      id: 'mobile-app-automation',
      title: 'Cross-Platform Mobile Application Automation',
      subtitle: 'Modular Mobile QA Framework',
      description:
        'Designed and set up a modular mobile automation framework from the ground up using Appium, Java, and Appium Inspector to validate end-to-end user journeys.',
      highlights: [
        'Architected a modular mobile automation framework from the ground up in Java',
        'Automated core end-to-end mobile flows across multiple device configurations',
        'Isolated UI and functional defects with detailed logs across the defect lifecycle'
      ],
      codeLabel: 'src/test/java/MobileFlowTest.java',
      fallbackIcon: <Smartphone className="w-6 h-6 text-purple-400" />,
      technologies: ['Appium', 'Java', 'Appium Inspector', 'Mobile QA'],
      category: 'QA Automation',
      flagship: true,
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      id: 'civic-pulse',
      title: 'CivicPulse - Smart City Grievance System',
      subtitle: 'Civic Complaint & Redressal Platform',
      description:
        'Smart City grievance and redressal system facilitating structured complaint submission, tracking, and resolution between citizens and municipal authorities.',
      highlights: [
        'Structured citizen complaint submission, status tracking, and municipal resolution flows',
        'Spring Boot + Hibernate backend paired with MySQL relational persistence',
        'Responsive React.js and Tailwind CSS frontend interface'
      ],
      image: CivicPulse,
      technologies: ['Java', 'Spring Boot', 'Hibernate', 'MySQL', 'React.js', 'Tailwind'],
      category: 'Full Stack',
      liveUrl: 'https://jaspal-s-rajput.github.io/CivicPulse_Public_Grievence_System/',
      githubUrl: 'https://github.com/jaspal-s-rajput/CivicPulse_Public_Grievence_System'
    },
    {
      id: 'shrium-ecom',
      title: 'SHRIUM - Automotive E-Com. Platform',
      subtitle: 'Cross-Platform E-Commerce App',
      description:
        'Cross-platform automotive e-commerce platform with responsive UI components, user-focused product workflows, and backend API integration for dynamic data rendering.',
      highlights: [
        'Developed responsive cross-platform UI components in FlutterFlow',
        'Integrated frontend views with backend APIs for dynamic product rendering',
        'Streamlined user-focused browsing and catalog navigation'
      ],
      image: Shrium,
      technologies: ['FlutterFlow', 'Firebase', 'REST APIs', 'Canva'],
      category: 'Cross Platform',
      liveUrl: 'https://byshrium.com/',
      githubUrl: '#'
    },
    {
      id: 'rgpv-sportsconnect',
      title: 'RGPV - SportsConnect',
      subtitle: 'Tournament & Player Management System',
      description:
        'Web-based sports management system built to streamline player registration, tournament brackets, ranking calculations, and real-time performance tracking.',
      highlights: [
        'Player data management and tournament bracket coordination',
        'Automated ranking algorithms and performance tracking views',
        'Deployed on Apache Tomcat 10.1 with Jakarta EE and MySQL'
      ],
      image: RgpvSports,
      technologies: ['Java', 'Jakarta EE', 'MySQL', 'Tomcat 10.1'],
      category: 'Full Stack',
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      id: 'yaars-society',
      title: 'YAARS SOCIETY : NGO Blood Bank Management',
      subtitle: 'Healthcare & Donor Coordination App',
      description:
        'Healthcare and community service platform built to support blood donation drives, donor matching, and Thalassemia patient assistance.',
      highlights: [
        'Donor registry and blood inventory management workflows',
        'TypeScript + React.js frontend connected to Spring Boot REST APIs',
        'Relational MySQL schema for reliable request tracking'
      ],
      image: YaarsSociety,
      technologies: ['React.js', 'TypeScript', 'Spring Boot', 'MySQL'],
      category: 'Full Stack',
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      id: 'leet-insight',
      title: 'LeetInsight – LeetCode Profile Analyzer',
      subtitle: 'Developer Analytics Dashboard',
      description:
        'Interactive LeetCode analytics dashboard that fetches user stats via GraphQL and visualizes rank, solved problems, streak, acceptance rate, and difficulty breakdowns.',
      highlights: [
        'Fetches live profile metrics through GraphQL queries',
        'Visualizes rank, acceptance rate, streaks, and Easy/Medium/Hard distribution',
        'Clean Tailwind CSS dashboard with responsive charts'
      ],
      image: LeetInsightProject,
      technologies: ['HTML', 'Tailwind', 'Node.js', 'GraphQL'],
      category: 'Web App',
      liveUrl: '#',
      githubUrl: 'https://github.com/jaspal-s-rajput/LeetInsight_LeetCode_Profile_Analyzer?tab=readme-ov-file'
    },
    {
      id: 'hind-national',
      title: 'Hind National E-Banking',
      subtitle: 'Digital Banking Portal Prototype',
      description:
        'Responsive e-banking web application enabling users to manage accounts, transactions, and support requests with authentication and compliance-oriented flows.',
      highlights: [
        'Account overview, fund transfer forms, and support request workflows',
        'User authentication and structured form validation',
        'Built with React.js, CSS3, Node.js, and REST APIs'
      ],
      image: HindNational,
      technologies: ['React.js', 'CSS3', 'Node.js', 'REST APIs'],
      category: 'Web App',
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      id: 'capy-arena',
      title: 'CapyArena : Wildlife Reserve App',
      subtitle: 'Conservation & Editorial Website',
      description:
        'Static website promoting wildlife conservation through curated blogs, educational articles, and awareness campaigns with accessible responsive layouts.',
      highlights: [
        'Editorial layout for conservation blogs and awareness articles',
        'Clean responsive HTML5 & CSS3 grid across mobile and desktop viewports'
      ],
      codeLabel: 'index.html • styles.css',
      fallbackIcon: <Globe className="w-6 h-6 text-emerald-400" />,
      technologies: ['HTML5', 'CSS3', 'Responsive Design'],
      category: 'Web App',
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      id: 'portfolio-app',
      title: 'Personal Portfolio Application',
      subtitle: 'React + TypeScript Portfolio',
      description:
        'Responsive developer and QA automation portfolio showcasing experience, interactive skills & tools explorer, case studies, and downloadable resume.',
      highlights: [
        'Interactive Skills filter, Tools workbench, and Project detail modal',
        'Class-based Dark/Light theme persistence and responsive navigation',
        'Built with React, TypeScript, Tailwind CSS, and Vite'
      ],
      image: PortfolioApp,
      technologies: ['React.js', 'Tailwind CSS', 'TypeScript', 'Vite'],
      category: 'Web App',
      liveUrl: '#',
      githubUrl: 'https://github.com/jaspal-s-rajput/Portfolio_Web_Application'
    }
  ];

  const categories: Array<'All' | ProjectItem['category']> = [
    'All',
    'QA Automation',
    'Full Stack',
    'Web App',
    'Cross Platform'
  ];

  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectItem['category']>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  const flagshipProjects = filteredProjects.filter((p) => p.flagship);
  const galleryProjects = filteredProjects.filter((p) => !p.flagship);

  const countForCategory = (cat: 'All' | ProjectItem['category']) =>
    cat === 'All' ? projects.length : projects.filter((p) => p.category === cat).length;

  return (
    <section id="projects" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto px-6">
        {/* Header & Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300 mb-4">
              <FolderGit2 className="w-3.5 h-3.5" />
              Selected Work
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Featured Projects
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Enterprise QA automation frameworks alongside full-stack, web, and cross-platform applications
            </p>
          </div>

          {/* Filter Pills with Counts */}
          <div className="flex flex-wrap gap-2.5">
            {categories.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center gap-2 ${
                    isSelected
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md'
                      : 'bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`text-xs px-1.5 py-0.5 rounded-md ${
                      isSelected
                        ? 'bg-white/20 text-white'
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400'
                    }`}
                  >
                    {countForCategory(category)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Flagship QA Automation Case Studies */}
        {flagshipProjects.length > 0 && (
          <div className="grid lg:grid-cols-2 gap-8 mb-10">
            {flagshipProjects.map((project) => (
              <div
                key={project.id}
                className="bg-white dark:bg-gray-900 rounded-3xl overflow-hidden shadow-lg border border-gray-200/80 dark:border-gray-700/80 hover:shadow-2xl transition-all duration-300 flex flex-col"
              >
                {/* Code-Editor Style Top Header */}
                <div className="bg-gray-900 dark:bg-gray-950 px-6 py-4 flex items-center justify-between border-b border-gray-800">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                    </div>
                    <span className="font-mono text-xs text-gray-400 truncate">
                      {project.codeLabel}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    {project.fallbackIcon}
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-500/15 text-blue-300 border border-blue-500/30">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Case Study Body */}
                <div className="p-7 flex-1 flex flex-col">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-purple-600 dark:text-purple-400">
                        {project.subtitle}
                      </span>
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                        {project.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-gray-600 dark:text-gray-300 mb-5 leading-relaxed">
                    {project.description}
                  </p>

                  <ul className="space-y-2.5 mb-6">
                    {project.highlights.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-gray-700 dark:text-gray-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-lg text-xs font-semibold bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-100 dark:border-blue-800/70"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto pt-4 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-500 dark:text-gray-400">
                      <Lock className="w-3.5 h-3.5" />
                      Internal / Enterprise QA Project
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1"
                    >
                      <span>Case Study</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Project Gallery Grid */}
        {galleryProjects.length > 0 && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            {galleryProjects.map((project) => {
              const hasLiveUrl = project.liveUrl !== '#';
              const hasGithubUrl = project.githubUrl !== '#';

              return (
                <div
                  key={project.id}
                  className="group bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-md hover:shadow-xl border border-gray-200/70 dark:border-gray-700/80 transition-all duration-300 hover:-translate-y-1 flex flex-col"
                >
                  {/* Visual Preview */}
                  <div className="relative h-48 overflow-hidden bg-gray-900">
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-emerald-600 via-teal-700 to-slate-900 flex flex-col items-center justify-center gap-2 text-white">
                        {project.fallbackIcon}
                        <span className="font-mono text-xs text-white/80">{project.codeLabel}</span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <span className="absolute top-3 right-3 bg-black/60 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-medium">
                      {project.category}
                    </span>
                    <span className="absolute bottom-3 left-4 text-white/90 text-xs font-medium">
                      {project.subtitle}
                    </span>
                  </div>

                  {/* Body */}
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                      {project.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 line-clamp-3 leading-relaxed">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-md text-xs font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto pt-4 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        {hasLiveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700 transition-all"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            <span>Live</span>
                          </a>
                        )}
                        {hasGithubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all"
                          >
                            <Github className="w-3.5 h-3.5" />
                            <span>Code</span>
                          </a>
                        )}
                        {!hasLiveUrl && !hasGithubUrl && (
                          <span className="text-xs text-gray-500 dark:text-gray-400">
                            Academic / Private
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1"
                      >
                        <span>Details</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* GitHub CTA */}
        <div className="mt-14 bg-white dark:bg-gray-900 rounded-2xl p-8 border border-gray-200/80 dark:border-gray-700/80 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
              Explore more repositories on GitHub
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Browse source code, automation experiments, and full-stack builds
            </p>
          </div>
          <a
            href="https://github.com/jaspal-s-rajput"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-6 py-3.5 rounded-xl font-semibold hover:bg-gray-800 dark:hover:bg-gray-100 transition-all duration-200 flex-shrink-0"
          >
            <Github className="w-5 h-5" />
            <span>View All on GitHub</span>
          </a>
        </div>
      </div>

      {/* Project Detail Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="bg-white dark:bg-gray-900 rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-gray-200 dark:border-gray-700"
            onClick={(e) => e.stopPropagation()}
          >
            {activeProject.image ? (
              <div className="relative h-56 bg-gray-900">
                <img
                  src={activeProject.image}
                  alt={activeProject.title}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close project details"
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <div className="bg-gray-900 px-6 py-4 flex items-center justify-between border-b border-gray-800">
                <span className="font-mono text-xs text-gray-300">{activeProject.codeLabel}</span>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close project details"
                  className="w-8 h-8 rounded-full bg-gray-800 text-gray-300 flex items-center justify-center hover:bg-gray-700"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            <div className="p-7">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300">
                  {activeProject.category}
                </span>
                <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
                  {activeProject.subtitle}
                </span>
              </div>

              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                {activeProject.title}
              </h3>

              <p className="text-gray-600 dark:text-gray-300 mb-5 leading-relaxed">
                {activeProject.description}
              </p>

              <h4 className="text-sm font-bold uppercase tracking-wider text-gray-900 dark:text-white mb-3">
                Key Highlights
              </h4>
              <ul className="space-y-2 mb-6">
                {activeProject.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-gray-700 dark:text-gray-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 mb-6">
                {activeProject.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-lg text-xs font-semibold bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-gray-100 dark:border-gray-800">
                {activeProject.liveUrl !== '#' && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Live Demo</span>
                  </a>
                )}
                {activeProject.githubUrl !== '#' && (
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800"
                  >
                    <Github className="w-4 h-4" />
                    <span>View Code</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;