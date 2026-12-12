import React, { useState } from 'react';
import {
  Monitor,
  BugPlayIcon,
  Sparkles,
  GitBranch,
  Terminal,
  ChevronRight,
  ArrowRight,
  Compass,
  Code2,
  Activity,
  Rocket
} from 'lucide-react';

interface ToolItem {
  name: string;
  role: string;
  context: string;
}

interface ToolGroup {
  id: string;
  icon: React.ReactNode;
  title: string;
  tagline: string;
  accentText: string;
  accentBg: string;
  accentBorder: string;
  tools: ToolItem[];
}

const Tools: React.FC = () => {
  const toolGroups: ToolGroup[] = [
    {
      id: 'automation',
      icon: <BugPlayIcon className="w-5 h-5" />,
      title: 'Automation & Testing',
      tagline: 'Web UI, mobile & cross-browser validation',
      accentText: 'text-blue-600 dark:text-blue-400',
      accentBg: 'bg-blue-600',
      accentBorder: 'hover:border-blue-500/40 dark:hover:border-blue-400/50',
      tools: [
        { name: 'Playwright', role: 'Web E2E Framework', context: 'TypeScript POM suites, smoke & regression coverage' },
        { name: 'Appium', role: 'Mobile Automation', context: 'Ground-up Java mobile framework across device configs' },
        { name: 'Appium Inspector', role: 'Element Inspection', context: 'Mobile locator discovery & hierarchy debugging' },
        { name: 'Selenium WebDriver', role: 'Browser Automation', context: 'WebDriver-based UI test scripting & validation' },
        { name: 'Sauce Labs', role: 'Cloud Test Grid', context: 'Cross-browser execution & environment stability checks' },
        { name: 'JMeter', role: 'Performance Testing', context: 'Load & response validation across endpoints' },
        { name: 'TestRail', role: 'Test Management', context: 'Manual functional, regression & release test tracking' },
        { name: 'Chrome DevTools', role: 'UI & Network Debug', context: 'DOM inspection, console errors & API payload checks' }
      ]
    },
    {
      id: 'ai-qa',
      icon: <Sparkles className="w-5 h-5" />,
      title: 'AI-Assisted QA Tooling',
      tagline: 'Faster scripting, test design & failure triage',
      accentText: 'text-purple-600 dark:text-purple-400',
      accentBg: 'bg-purple-600',
      accentBorder: 'hover:border-purple-500/40 dark:hover:border-purple-400/50',
      tools: [
        { name: 'GitHub Copilot', role: 'AI Pair Scripting', context: 'Accelerating Playwright & TypeScript test authoring' },
        { name: 'Sauce Labs Failure Analysis', role: 'AI Root-Cause Triage', context: 'Pinpointing flaky selectors & cross-browser failures' },
        { name: 'AI Test & Boundary Design', role: 'Jira Test Planning', context: 'Generating edge-case & boundary datasets for stories' },
        { name: 'Prompt Engineering for QA', role: 'Workflow Prompts', context: 'Structured prompts for log analysis & test coverage' }
      ]
    },
    {
      id: 'ides',
      icon: <Monitor className="w-5 h-5" />,
      title: 'IDEs & App Builders',
      tagline: 'Primary editors & database workbenches',
      accentText: 'text-emerald-600 dark:text-emerald-400',
      accentBg: 'bg-emerald-600',
      accentBorder: 'hover:border-emerald-500/40 dark:hover:border-emerald-400/50',
      tools: [
        { name: 'VS Code', role: 'Primary Editor', context: 'TypeScript, Playwright, React & Tailwind development' },
        { name: 'IntelliJ IDEA', role: 'Java IDE', context: 'Appium Java suites, Spring Boot & Maven projects' },
        { name: 'Eclipse IDE', role: 'Java EE IDE', context: 'Enterprise Java & Jakarta EE application builds' },
        { name: 'MySQL Workbench', role: 'Database Client', context: 'Schema design, query optimization & data checks' },
        { name: 'FlutterFlow', role: 'Visual App Builder', context: 'Responsive cross-platform e-commerce UI components' }
      ]
    },
    {
      id: 'build',
      icon: <Terminal className="w-5 h-5" />,
      title: 'Build, Lint & API Tools',
      tagline: 'Runtime, code quality & API verification',
      accentText: 'text-amber-600 dark:text-amber-400',
      accentBg: 'bg-amber-600',
      accentBorder: 'hover:border-amber-500/40 dark:hover:border-amber-400/50',
      tools: [
        { name: 'Node.js', role: 'JS/TS Runtime', context: 'Running Playwright suites, Vite & tooling scripts' },
        { name: 'ESLint', role: 'Static Analysis', context: 'Enforcing clean, consistent TypeScript test code' },
        { name: 'Maven', role: 'Java Build Tool', context: 'Dependency & lifecycle management for Java/Appium' },
        { name: 'Postman', role: 'API Testing', context: 'REST endpoint validation & payload verification' }
      ]
    },
    {
      id: 'collab',
      icon: <GitBranch className="w-5 h-5" />,
      title: 'Version Control & Collab',
      tagline: 'Source control, defect tracking & team sync',
      accentText: 'text-rose-600 dark:text-rose-400',
      accentBg: 'bg-rose-600',
      accentBorder: 'hover:border-rose-500/40 dark:hover:border-rose-400/50',
      tools: [
        { name: 'Git', role: 'Version Control', context: 'Branching, PR reviews & automation script history' },
        { name: 'GitHub', role: 'Code Hosting', context: 'Open/personal repositories & workflow collaboration' },
        { name: 'BitBucket', role: 'Enterprise Git', context: 'Team pull requests & enterprise test repositories' },
        { name: 'Jira', role: 'Defect & Sprint Tracking', context: 'Logging defects, boundary data & sprint validation' },
        { name: 'Slack & MS Teams', role: 'Team Communication', context: 'Coordinating with developers, SDETs & Scrum Masters' }
      ]
    }
  ];

  const [selectedGroupId, setSelectedGroupId] = useState<string>(toolGroups[0].id);
  const activeGroup = toolGroups.find((g) => g.id === selectedGroupId) ?? toolGroups[0];

  const pipelineStages = [
    {
      step: '01',
      icon: <Compass className="w-5 h-5" />,
      title: 'Plan & Design',
      tools: 'Jira • TestRail • AI Boundary Design',
      summary: 'Turn user stories into structured test cases, edge scenarios, and sprint test plans.'
    },
    {
      step: '02',
      icon: <Code2 className="w-5 h-5" />,
      title: 'Author & Lint',
      tools: 'VS Code • IntelliJ • Copilot • ESLint',
      summary: 'Build maintainable POM page objects and modular Appium/Playwright scripts.'
    },
    {
      step: '03',
      icon: <Activity className="w-5 h-5" />,
      title: 'Execute & Triage',
      tools: 'Sauce Labs • JMeter • AI Log Analysis',
      summary: 'Run cross-browser & multi-device suites, inspect logs, and isolate defects fast.'
    },
    {
      step: '04',
      icon: <Rocket className="w-5 h-5" />,
      title: 'Review & Ship',
      tools: 'Git • BitBucket • Slack • Teams',
      summary: 'Validate defect fixes across release cycles and sync test sign-offs with teams.'
    }
  ];

  return (
    <section id="tools" className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-14">
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200 border border-gray-200 dark:border-gray-700 mb-4">
            Daily Engineering Workbench
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Tools &amp; Technologies
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Select a category in the workbench to see how each tool fits into my testing and development workflow
          </p>
        </div>

        {/* Interactive Split Workbench */}
        <div className="bg-gray-50 dark:bg-gray-800/70 rounded-3xl border border-gray-200 dark:border-gray-700/80 p-4 md:p-6 shadow-xl">
          <div className="grid lg:grid-cols-12 gap-6">
            {/* Left Sidebar Selector */}
            <div className="lg:col-span-4 flex flex-col gap-2.5">
              {toolGroups.map((group) => {
                const isSelected = group.id === activeGroup.id;
                return (
                  <button
                    key={group.id}
                    type="button"
                    onClick={() => setSelectedGroupId(group.id)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all duration-200 flex items-center justify-between gap-3 ${
                      isSelected
                        ? 'bg-white dark:bg-gray-900 border-blue-500/60 dark:border-blue-400/50 shadow-md'
                        : 'bg-transparent border-transparent hover:bg-white/70 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300'
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors ${
                          isSelected
                            ? `${group.accentBg} text-white shadow-sm`
                            : 'bg-gray-200/80 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
                        }`}
                      >
                        {group.icon}
                      </div>
                      <div className="min-w-0">
                        <div className={`font-bold text-sm md:text-base truncate ${isSelected ? 'text-gray-900 dark:text-white' : 'text-gray-800 dark:text-gray-200'}`}>
                          {group.title}
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-400 truncate">
                          {group.tagline}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-gray-200/80 dark:bg-gray-700 text-gray-700 dark:text-gray-300">
                        {group.tools.length}
                      </span>
                      <ChevronRight
                        className={`w-4 h-4 transition-transform ${
                          isSelected ? 'text-blue-600 dark:text-blue-400 translate-x-0.5' : 'text-gray-400'
                        }`}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Detail Panel */}
            <div className="lg:col-span-8 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200/80 dark:border-gray-700 p-6 md:p-8 flex flex-col">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-5 mb-6 border-b border-gray-100 dark:border-gray-800">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl ${activeGroup.accentBg} text-white flex items-center justify-center`}>
                    {activeGroup.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                      {activeGroup.title}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {activeGroup.tagline}
                    </p>
                  </div>
                </div>
                <span className={`text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-gray-100 dark:bg-gray-800 ${activeGroup.accentText} self-start sm:self-center`}>
                  {activeGroup.tools.length} Tools
                </span>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {activeGroup.tools.map((tool) => (
                  <div
                    key={tool.name}
                    className={`p-4 rounded-xl bg-gray-50 dark:bg-gray-800/70 border border-gray-200/70 dark:border-gray-700/80 ${activeGroup.accentBorder} transition-all duration-200`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <h4 className="font-bold text-gray-900 dark:text-white">
                        {tool.name}
                      </h4>
                      <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-md bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 ${activeGroup.accentText}`}>
                        {tool.role}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                      {tool.context}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 4-Stage QA & Delivery Pipeline */}
        <div className="mt-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                How These Tools Connect in Practice
              </h3>
              <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 mt-1">
                From test planning to automated execution and release validation
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {pipelineStages.map((stage, idx) => (
              <div
                key={stage.step}
                className="relative bg-gray-50 dark:bg-gray-800/80 rounded-2xl p-6 border border-gray-200/80 dark:border-gray-700 flex flex-col"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono font-bold tracking-widest text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 px-2.5 py-1 rounded-md">
                    STEP {stage.step}
                  </span>
                  <div className="w-9 h-9 rounded-lg bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-700 dark:text-gray-200">
                    {stage.icon}
                  </div>
                </div>

                <h4 className="font-bold text-lg text-gray-900 dark:text-white mb-1">
                  {stage.title}
                </h4>
                <p className="text-xs font-semibold text-purple-600 dark:text-purple-400 mb-3">
                  {stage.tools}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                  {stage.summary}
                </p>

                {idx < pipelineStages.length - 1 && (
                  <div className="hidden lg:flex items-center justify-center absolute -right-3.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-gray-400 z-10 shadow-sm">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Tools;