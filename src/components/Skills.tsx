import React from 'react';
import { Code, Database, Globe, Smartphone, Shield, Coffee, BugPlayIcon, Sparkles, CheckCircle2 } from 'lucide-react';

const Skills: React.FC = () => {
  const skillCategories = [
    {
      icon: <BugPlayIcon className="w-8 h-8" />,
      title: "Automation & Testing",
      color: "from-indigo-500 to-indigo-600",
      skills: [
        "Playwright & Playwright Test",
        "Page Object Model (POM)",
        "Appium & Appium Inspector",
        "Selenium WebDriver",
        "Sauce Labs (Cross-Browser)",
      ]
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "AI-Assisted QA & Tooling",
      color: "from-violet-500 to-purple-600",
      skills: [
        "GitHub Copilot",
        "Sauce Labs Failure Analysis",
        "AI-Assisted Test & Boundary Design (Jira)",
        "Prompt Engineering for QA",
      ]
    },
    {
      icon: <Code className="w-8 h-8" />,
      title: "Programming & Backend",
      color: "from-blue-500 to-blue-600",
      skills: [
        "TypeScript",
        "Java",
        "JavaScript",
        "SQL",
      ]
    },
    {
      icon: <Coffee className="w-8 h-8" />,
      title: "Java EE & Frameworks",
      color: "from-green-500 to-green-600",
      skills: [
        "Spring Framework / Spring Boot",
        "Hibernate",
        "Maven",
        "RESTful APIs",
      ]
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Web & Cross-Platform",
      color: "from-purple-500 to-purple-600",
      skills: [
        "React.js",
        "HTML5 & CSS3",
        "Tailwind CSS",
        "FlutterFlow",
      ]
    },
    {
      icon: <Database className="w-8 h-8" />,
      title: "Databases & Build Tools",
      color: "from-teal-500 to-teal-600",
      skills: [
        "MySQL",
        "Node.js",
        "ESLint",
        "JMeter",
      ]
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "QA Process & Version Control",
      color: "from-orange-500 to-orange-600",
      skills: [
        "Git / GitHub / BitBucket",
        "Jira & Defect Lifecycle",
        "TestRail",
      ]
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "Mobile & E2E Validation",
      color: "from-pink-500 to-pink-600",
      skills: [
        "Mobile UI Automation (Appium + Java)",
        "Functional, Regression & E2E Testing",
        "Sanity & Smoke Suites",
      ]
    },
  ];

  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Technical Skills
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            A comprehensive overview of my QA automation, AI-assisted testing, and full-stack software engineering capabilities
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, index) => (
            <div key={index} className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className={`inline-flex p-4 rounded-xl bg-gradient-to-r ${category.color} text-white mb-6`}>
                {category.icon}
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
                {category.title}
              </h3>

              <ul className="space-y-3">
                {category.skills.map((skill, skillIndex) => (
                  <li key={skillIndex} className="flex items-start space-x-2.5">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400 mt-1 flex-shrink-0" />
                    <span className="text-gray-700 dark:text-gray-300 font-medium text-sm">
                      {skill}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Additional Skills */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
            Testing & Engineering Competencies
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              "Functional Testing", "Regression Testing", "Sanity Testing", "Smoke Testing",
              "End-to-End Testing", "UI Testing", "Defect Lifecycle", "SDLC", "STLC",
              "Agile Release Workflows", "Data Structures", "Object-Oriented Development"
            ].map((skill, index) => (
              <span
                key={index}
                className="px-6 py-3 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-700 dark:to-gray-600 text-gray-700 dark:text-gray-300 rounded-full font-medium hover:from-blue-100 hover:to-purple-100 dark:hover:from-gray-600 dark:hover:to-gray-500 transition-all duration-200 cursor-default"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;