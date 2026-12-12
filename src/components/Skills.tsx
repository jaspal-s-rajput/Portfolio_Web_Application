import React from 'react';
import { Code, Database, Globe, Smartphone, Shield, Coffee, BugPlayIcon, Sparkles } from 'lucide-react';

const Skills: React.FC = () => {
  const skillCategories = [
    {
      icon: <BugPlayIcon className="w-8 h-8" />,
      title: "Automation & Testing",
      color: "from-indigo-500 to-indigo-600",
      skills: [
        { name: "Playwright & Playwright Test", level: 88 },
        { name: "Page Object Model (POM)", level: 88 },
        { name: "Appium & Appium Inspector", level: 80 },
        { name: "Selenium WebDriver", level: 75 },
        { name: "Sauce Labs (Cross-Browser)", level: 80 },
      ]
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "AI-Assisted QA & Tooling",
      color: "from-violet-500 to-purple-600",
      skills: [
        { name: "GitHub Copilot", level: 85 },
        { name: "Sauce Labs Failure Analysis", level: 82 },
        { name: "AI-Assisted Test & Boundary Design (Jira)", level: 84 },
        { name: "Prompt Engineering for QA", level: 85 },
      ]
    },
    {
      icon: <Code className="w-8 h-8" />,
      title: "Programming & Backend",
      color: "from-blue-500 to-blue-600",
      skills: [
        { name: "TypeScript", level: 82 },
        { name: "Java", level: 88 },
        { name: "JavaScript", level: 78 },
        { name: "SQL", level: 75 },
      ]
    },
    {
      icon: <Coffee className="w-8 h-8" />,
      title: "Java EE & Frameworks",
      color: "from-green-500 to-green-600",
      skills: [
        { name: "Spring Framework / Spring Boot", level: 80 },
        { name: "Hibernate", level: 75 },
        { name: "Maven", level: 80 },
        { name: "RESTful APIs", level: 80 },
      ]
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Web & Cross-Platform",
      color: "from-purple-500 to-purple-600",
      skills: [
        { name: "React.js", level: 80 },
        { name: "HTML5 & CSS3", level: 85 },
        { name: "Tailwind CSS", level: 78 },
        { name: "FlutterFlow", level: 75 },
      ]
    },
    {
      icon: <Database className="w-8 h-8" />,
      title: "Databases & Build Tools",
      color: "from-teal-500 to-teal-600",
      skills: [
        { name: "MySQL", level: 85 },
        { name: "Node.js", level: 75 },
        { name: "ESLint", level: 78 },
        { name: "JMeter", level: 70 },
      ]
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "QA Process & Version Control",
      color: "from-orange-500 to-orange-600",
      skills: [
        { name: "Git / GitHub / BitBucket", level: 82 },
        { name: "Jira & Defect Lifecycle", level: 88 },
        { name: "TestRail", level: 85 },
      ]
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "Mobile & E2E Validation",
      color: "from-pink-500 to-pink-600",
      skills: [
        { name: "Mobile UI Automation (Appium + Java)", level: 80 },
        { name: "Functional, Regression & E2E Testing", level: 90 },
        { name: "Sanity & Smoke Suites", level: 88 },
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

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div key={index} className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className={`inline-flex p-4 rounded-xl bg-gradient-to-r ${category.color} text-white mb-6`}>
                {category.icon}
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
                {category.title}
              </h3>

              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-700 dark:text-gray-300 font-medium">
                        {skill.name}
                      </span>
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full bg-gradient-to-r ${category.color} transition-all duration-1000 ease-out`}
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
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