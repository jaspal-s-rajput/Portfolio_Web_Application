import React from 'react';
import { Monitor, BugPlayIcon, Sparkles, GitBranch, Terminal, User2 } from 'lucide-react';

const Tools: React.FC = () => {
  const toolCategories = [
    {
      icon: <BugPlayIcon className="w-6 h-6" />,
      title: "Automation & Testing",
      color: "bg-gradient-to-r from-green-500 to-green-600",
      tools: ["Playwright", "Appium", "Appium Inspector", "Selenium WebDriver", "Sauce Labs", "JMeter", "TestRail", "DevTools"]
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: "AI-Assisted QA Tooling",
      color: "bg-gradient-to-r from-violet-500 to-purple-600",
      tools: ["GitHub Copilot", "Sauce Labs Failure Analysis", "AI Test Case Design (Jira)", "Prompt Engineering for QA"]
    },
    {
      icon: <Monitor className="w-6 h-6" />,
      title: "Development IDEs",
      color: "bg-gradient-to-r from-blue-500 to-blue-600",
      tools: ["VS Code", "IntelliJ IDEA", "Eclipse IDE", "MySQL Workbench", "FlutterFlow"]
    },
    {
      icon: <Terminal className="w-6 h-6" />,
      title: "Build & Runtime Tools",
      color: "bg-gradient-to-r from-orange-500 to-orange-600",
      tools: ["Node.js", "ESLint", "Maven", "Postman", "Webpack", "Babel"]
    },
    {
      icon: <GitBranch className="w-6 h-6" />,
      title: "Version Control",
      color: "bg-gradient-to-r from-purple-500 to-purple-600",
      tools: ["Git", "GitHub", "BitBucket"]
    },
    {
      icon: <User2 className="w-6 h-6" />,
      title: "Collaboration & Tracking",
      color: "bg-gradient-to-r from-pink-500 to-pink-600",
      tools: ["Jira", "TestRail", "Slack", "Microsoft Teams"]
    }
  ];

  return (
    <section id="tools" className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Tools & Technologies
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Professional development tools and platforms I use to build, test, and deploy applications
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {toolCategories.map((category, index) => (
            <div key={index} className="group">
              <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 group-hover:-translate-y-2">
                <div className={`w-12 h-12 ${category.color} rounded-xl flex items-center justify-center text-white mb-6`}>
                  {category.icon}
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
                  {category.title}
                </h3>

                <div className="flex flex-wrap gap-3">
                  {category.tools.map((tool, toolIndex) => (
                    <span
                      key={toolIndex}
                      className="px-4 py-2 bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg text-sm font-medium shadow-sm hover:shadow-md transition-all duration-200 hover:scale-105 cursor-default"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Software Proficiency */}
        <div className="mt-20">
          <h3 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">
            Software Proficiency
          </h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: "Microsoft Office Suite", level: 85, color: "from-blue-500 to-blue-600" },
              { name: "Windows OS", level: 70, color: "from-purple-500 to-purple-600" },
              { name: "Linux/Unix Systems", level: 45, color: "from-teal-500 to-teal-600" },
              { name: "Database Management", level: 75, color: "from-orange-500 to-orange-600" }
            ].map((software, index) => (
              <div key={index} className="text-center">
                <div className="relative w-24 h-24 mx-auto mb-4">
                  <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 100 100">
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      stroke="currentColor"
                      strokeWidth="8"
                      fill="transparent"
                      className="text-gray-200 dark:text-gray-700"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      stroke={`url(#gradient-${index})`}
                      strokeWidth="8"
                      fill="transparent"
                      strokeDasharray={`${2.51 * software.level} 251`}
                      strokeLinecap="round"
                      className="transition-all duration-1000 ease-out"
                    />
                    <defs>
                      <linearGradient id={`gradient-${index}`} x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#3B82F6" />
                        <stop offset="100%" stopColor="#8B5CF6" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-lg font-bold text-gray-900 dark:text-white">
                      {software.level}%
                    </span>
                  </div>
                </div>
                <h4 className="font-semibold text-gray-900 dark:text-white">
                  {software.name}
                </h4>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Tools;