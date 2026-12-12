import React, { useState } from 'react';
import {
  BugPlayIcon,
  Sparkles,
  Code2,
  ShieldCheck,
  Wrench,
  Layers,
  Terminal,
  Smartphone,
  Workflow
} from 'lucide-react';

interface SkillCategory {
  id: string;
  filterGroup: 'Automation & AI' | 'Testing & Process' | 'Engineering';
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  accentGradient: string;
  badgeClasses: string;
  pillHoverClasses: string;
  featured?: boolean;
  skills: { name: string; primary?: boolean }[];
}

const Skills: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<'All' | 'Automation & AI' | 'Testing & Process' | 'Engineering'>('All');

  const coreHighlights = [
    {
      icon: <BugPlayIcon className="w-6 h-6" />,
      title: 'Playwright & POM',
      detail: 'Reusable page objects, smoke & regression suites, cross-browser runs via Sauce Labs',
      gradient: 'from-blue-600 to-indigo-600'
    },
    {
      icon: <Smartphone className="w-6 h-6" />,
      title: 'Appium & Java',
      detail: 'Ground-up modular mobile automation frameworks & multi-device flow validation',
      gradient: 'from-indigo-600 to-purple-600'
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: 'AI-Assisted QA',
      detail: 'GitHub Copilot scripting, Sauce Labs failure analysis & AI test/boundary design',
      gradient: 'from-purple-600 to-pink-600'
    },
    {
      icon: <Code2 className="w-6 h-6" />,
      title: 'TypeScript & Java',
      detail: 'Strongly-typed test architecture backed by Spring Framework, Hibernate & MySQL',
      gradient: 'from-teal-500 to-blue-600'
    }
  ];

  const skillCategories: SkillCategory[] = [
    {
      id: 'automation',
      filterGroup: 'Automation & AI',
      icon: <BugPlayIcon className="w-6 h-6" />,
      title: 'Test Automation',
      subtitle: 'Web UI, Mobile & Cross-Browser Frameworks',
      accentGradient: 'from-blue-500 to-indigo-600',
      badgeClasses: 'bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 border-blue-200 dark:border-blue-800',
      pillHoverClasses: 'hover:border-blue-400 dark:hover:border-blue-500',
      featured: true,
      skills: [
        { name: 'Playwright', primary: true },
        { name: 'Playwright Test', primary: true },
        { name: 'Page Object Model (POM)', primary: true },
        { name: 'Appium', primary: true },
        { name: 'Selenium WebDriver' },
        { name: 'Sauce Labs' }
      ]
    },
    {
      id: 'ai-qa',
      filterGroup: 'Automation & AI',
      icon: <Sparkles className="w-6 h-6" />,
      title: 'AI-Assisted QA & Tooling',
      subtitle: 'Accelerated Scripting & Root-Cause Triage',
      accentGradient: 'from-violet-500 to-purple-600',
      badgeClasses: 'bg-purple-50 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300 border-purple-200 dark:border-purple-800',
      pillHoverClasses: 'hover:border-purple-400 dark:hover:border-purple-500',
      featured: true,
      skills: [
        { name: 'GitHub Copilot', primary: true },
        { name: 'Sauce Labs Failure Analysis', primary: true },
        { name: 'AI Test Case & Boundary Data Design (Jira)' },
        { name: 'Prompt Engineering for QA' },
        { name: 'AI-Assisted Log Analysis' }
      ]
    },
    {
      id: 'testing',
      filterGroup: 'Testing & Process',
      icon: <ShieldCheck className="w-6 h-6" />,
      title: 'Testing Methodologies',
      subtitle: 'Quality Coverage Across Release Cycles',
      accentGradient: 'from-emerald-500 to-teal-600',
      badgeClasses: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800',
      pillHoverClasses: 'hover:border-emerald-400 dark:hover:border-emerald-500',
      skills: [
        { name: 'End-to-End Testing', primary: true },
        { name: 'Regression Testing', primary: true },
        { name: 'Functional Testing' },
        { name: 'UI Testing' },
        { name: 'Sanity & Smoke Suites' },
        { name: 'Defect Lifecycle' },
        { name: 'SDLC & STLC' }
      ]
    },
    {
      id: 'tools',
      filterGroup: 'Testing & Process',
      icon: <Wrench className="w-6 h-6" />,
      title: 'QA & Build Tooling',
      subtitle: 'Test Management, CI Checks & Performance',
      accentGradient: 'from-amber-500 to-orange-600',
      badgeClasses: 'bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300 border-amber-200 dark:border-amber-800',
      pillHoverClasses: 'hover:border-amber-400 dark:hover:border-amber-500',
      skills: [
        { name: 'Jira', primary: true },
        { name: 'TestRail', primary: true },
        { name: 'Git / GitHub / BitBucket' },
        { name: 'Appium Inspector' },
        { name: 'JMeter' },
        { name: 'Maven' },
        { name: 'Node.js' },
        { name: 'ESLint' }
      ]
    },
    {
      id: 'programming',
      filterGroup: 'Engineering',
      icon: <Terminal className="w-6 h-6" />,
      title: 'Programming & Backend',
      subtitle: 'Automation Scripting & Enterprise APIs',
      accentGradient: 'from-cyan-500 to-blue-600',
      badgeClasses: 'bg-cyan-50 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-300 border-cyan-200 dark:border-cyan-800',
      pillHoverClasses: 'hover:border-cyan-400 dark:hover:border-cyan-500',
      skills: [
        { name: 'TypeScript', primary: true },
        { name: 'Java', primary: true },
        { name: 'JavaScript' },
        { name: 'Spring Framework' },
        { name: 'Hibernate' },
        { name: 'MySQL' },
        { name: 'RESTful APIs' }
      ]
    },
    {
      id: 'web-mobile',
      filterGroup: 'Engineering',
      icon: <Layers className="w-6 h-6" />,
      title: 'Web & Cross-Platform UI',
      subtitle: 'Modern Frontend & App Interfaces',
      accentGradient: 'from-pink-500 to-rose-600',
      badgeClasses: 'bg-pink-50 text-pink-700 dark:bg-pink-900/30 dark:text-pink-300 border-pink-200 dark:border-pink-800',
      pillHoverClasses: 'hover:border-pink-400 dark:hover:border-pink-500',
      skills: [
        { name: 'React.js', primary: true },
        { name: 'Tailwind CSS' },
        { name: 'HTML5 & CSS3' },
        { name: 'FlutterFlow' },
        { name: 'Firebase' }
      ]
    }
  ];

  const filterTabs: Array<'All' | 'Automation & AI' | 'Testing & Process' | 'Engineering'> = [
    'All',
    'Automation & AI',
    'Testing & Process',
    'Engineering'
  ];

  const visibleCategories =
    activeFilter === 'All'
      ? skillCategories
      : skillCategories.filter((cat) => cat.filterGroup === activeFilter);

  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300 mb-4">
            Technical Expertise
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Skills &amp; Capabilities
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Specialized in scalable web &amp; mobile test automation, AI-assisted QA workflows, and full-stack Java &amp; TypeScript engineering
          </p>
        </div>

        {/* Core 4 Spotlight Row */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {coreHighlights.map((item, idx) => (
            <div
              key={idx}
              className="relative overflow-hidden rounded-2xl bg-white dark:bg-gray-900 p-6 shadow-md border border-gray-100 dark:border-gray-700/80 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className={`w-11 h-11 rounded-xl bg-gradient-to-r ${item.gradient} text-white flex items-center justify-center mb-4 shadow-sm`}>
                {item.icon}
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1.5">
                {item.title}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Interactive Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {filterTabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveFilter(tab)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                activeFilter === tab
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md'
                  : 'bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Bento Skill Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {visibleCategories.map((category) => (
            <div
              key={category.id}
              className={`bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-lg border border-gray-100 dark:border-gray-700/80 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 flex flex-col ${
                activeFilter === 'All' && category.featured ? 'lg:col-span-1' : ''
              }`}
            >
              {/* Gradient Top Strip */}
              <div className={`h-1.5 w-full bg-gradient-to-r ${category.accentGradient}`} />

              <div className="p-7 flex-1 flex flex-col">
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className="flex items-center space-x-3.5">
                    <div className={`p-3 rounded-xl bg-gradient-to-r ${category.accentGradient} text-white shadow-sm`}>
                      {category.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                        {category.title}
                      </h3>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                        {category.subtitle}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Skill Chips */}
                <div className="flex flex-wrap gap-2.5">
                  {category.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className={`px-3.5 py-1.5 rounded-lg text-sm font-medium border transition-all duration-200 cursor-default ${
                        skill.primary
                          ? category.badgeClasses
                          : `bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700 ${category.pillHoverClasses}`
                      }`}
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Engineering & QA Workflow Strip */}
        <div className="mt-14 bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-md border border-gray-100 dark:border-gray-700/80">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="flex items-center space-x-3">
              <div className="p-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                <Workflow className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                  End-to-End QA &amp; Agile Delivery
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Core engineering &amp; quality lifecycle practices across projects
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {[
                'Agile Release Workflows',
                'Cross-Browser Validation',
                'Ground-Up Framework Setup',
                'Defect Investigation',
                'Data Structures',
                'Object-Oriented Design'
              ].map((practice) => (
                <span
                  key={practice}
                  className="px-4 py-2 rounded-full text-sm font-medium bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-700 text-gray-700 dark:text-gray-200 border border-blue-100 dark:border-gray-600"
                >
                  {practice}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;