import React from 'react';
import { GraduationCap, MapPin, Calendar, ShieldCheck, BookOpen } from 'lucide-react';

const About: React.FC = () => {
  const highlights = [
    {
      label: 'Degree',
      value: 'B.Tech in Computer Science & Engineering',
      icon: <GraduationCap className="w-5 h-5 text-blue-600 dark:text-blue-400" />
    },
    {
      label: 'Location',
      value: 'Indore, Madhya Pradesh, India',
      icon: <MapPin className="w-5 h-5 text-purple-600 dark:text-purple-400" />
    },
    {
      label: 'Graduated',
      value: '2025 • SVVV Indore',
      icon: <Calendar className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
    },
    {
      label: 'Focus Area',
      value: 'QA Automation & Quality Engineering',
      icon: <ShieldCheck className="w-5 h-5 text-amber-600 dark:text-amber-400" />
    }
  ];

  const education = [
    {
      level: 'Bachelor of Technology',
      field: 'Computer Science & Engineering',
      institution: 'Shri Vaishnav Vidyapeeth Vishwavidyalaya, Indore',
      period: '2021 – 2025',
      score: 'CGPA: 7.15',
      current: true
    },
    {
      level: 'Higher Secondary Certificate (Class XII)',
      field: 'Science Stream (PCM)',
      institution: 'CBSE : Modern International School',
      period: '2021',
      score: undefined,
      current: false
    },
    {
      level: 'Secondary School Certificate (Class X)',
      field: 'All Subjects',
      institution: 'CBSE : Kendriya Vidyalaya Sangathan',
      period: '2019',
      score: undefined,
      current: false
    }
  ];

  const metrics = [
    { value: '1+', label: 'Year of Experience', accent: 'border-t-blue-600 text-blue-600 dark:text-blue-400' },
    { value: '10+', label: 'Projects Built', accent: 'border-t-purple-600 text-purple-600 dark:text-purple-400' },
    { value: '20+', label: 'Tools & Tech', accent: 'border-t-emerald-600 text-emerald-600 dark:text-emerald-400' },
    { value: '3', label: 'Industry Roles', accent: 'border-t-amber-500 text-amber-600 dark:text-amber-400' }
  ];

  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300 mb-4">
            Background &amp; Education
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            About Me
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Combining quality engineering ownership with solid full-stack software fundamentals
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Left Narrative & Metadata Grid */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-gray-50 dark:bg-gray-800/70 rounded-3xl p-8 border border-gray-200/70 dark:border-gray-700/80 space-y-5">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                Quality-First Engineering Mindset
              </h3>

              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                I am a <span className="font-semibold text-gray-900 dark:text-white">QA Automation Engineer</span> with hands-on experience building and maintaining web UI and mobile automation using Playwright, TypeScript, Appium, and Java. I am comfortable taking ownership of automation setup and developing reliable test coverage from the ground up.
              </p>

              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                My day-to-day workflow spans Page Object Model (POM) test architecture, Playwright Test, Selenium WebDriver, cross-browser validation via Sauce Labs, structured test tracking in TestRail, defect investigation in Jira, and AI-assisted QA tooling such as GitHub Copilot and failure/log analysis.
              </p>

              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                Alongside QA automation, I bring backend and frontend development experience in Java, Spring Framework, Hibernate, MySQL, React, and FlutterFlow—shaped through Java REST API engineering at Infosys Springboard and cross-platform e-commerce UI work at Byshrium Enterprise.
              </p>
            </div>

            {/* 2x2 Quick Info Cards */}
            <div className="grid sm:grid-cols-2 gap-4">
              {highlights.map((item) => (
                <div
                  key={item.label}
                  className="flex items-start gap-3.5 p-4 rounded-2xl bg-gray-50 dark:bg-gray-800/70 border border-gray-200/70 dark:border-gray-700/80"
                >
                  <div className="w-10 h-10 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 flex items-center justify-center flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                      {item.label}
                    </div>
                    <div className="text-sm font-semibold text-gray-900 dark:text-white mt-0.5">
                      {item.value}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Education Timeline & Metrics */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-gray-50 dark:bg-gray-800/70 rounded-3xl p-8 border border-gray-200/70 dark:border-gray-700/80">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white flex items-center justify-center">
                  <BookOpen className="w-5 h-5" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 dark:text-white">Education</h4>
              </div>

              <div className="relative pl-6 border-l-2 border-blue-200 dark:border-gray-700 space-y-6">
                {education.map((edu) => (
                  <div key={edu.level} className="relative">
                    <span
                      className={`absolute -left-[31px] top-1.5 w-3.5 h-3.5 rounded-full border-2 border-white dark:border-gray-900 ${
                        edu.current ? 'bg-blue-600' : 'bg-gray-400 dark:bg-gray-600'
                      }`}
                    />
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                      <h5 className="font-bold text-gray-900 dark:text-white">
                        {edu.level}
                      </h5>
                      <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300">
                        {edu.period}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      {edu.field}
                    </p>
                    <p className="text-sm font-medium text-blue-600 dark:text-blue-400 mt-0.5">
                      {edu.institution}
                    </p>
                    {edu.score && (
                      <span className="inline-block mt-2 text-xs font-semibold px-2.5 py-1 rounded-md bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300">
                        {edu.score}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* 4-Card Metrics Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-4">
              {metrics.map((metric) => (
                <div
                  key={metric.label}
                  className={`bg-white dark:bg-gray-800 rounded-2xl p-5 border border-gray-200/80 dark:border-gray-700 border-t-4 ${metric.accent} shadow-sm text-center`}
                >
                  <div className="text-3xl font-bold mb-1">{metric.value}</div>
                  <div className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-300">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;