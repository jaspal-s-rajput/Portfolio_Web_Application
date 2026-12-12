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

        {/* Core QA & Engineering Focus */}
        <div className="mt-20">
          <h3 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">
            Core QA & Engineering Focus
          </h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Web UI Automation",
                subtitle: "Playwright • TypeScript • POM",
                detail: "Reusable page objects, smoke & regression suites, and cross-browser runs on Sauce Labs."
              },
              {
                title: "Mobile Automation",
                subtitle: "Appium • Java • Inspector",
                detail: "Modular mobile automation setup from scratch validating core flows across device configs."
              },
              {
                title: "AI-Assisted QA",
                subtitle: "Copilot • Log Analysis",
                detail: "Accelerated test scripting, boundary data design in Jira, and faster failure triage."
              },
              {
                title: "Agile Quality Process",
                subtitle: "TestRail • Jira • SDLC/STLC",
                detail: "Structured test management, defect lifecycle tracking, and release cycle validation."
              }
            ].map((focus, index) => (
              <div key={index} className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-6 text-center shadow-sm hover:shadow-lg transition-all duration-300">
                <h4 className="font-bold text-lg text-gray-900 dark:text-white mb-1">
                  {focus.title}
                </h4>
                <p className="text-sm font-semibold text-blue-600 dark:text-blue-400 mb-3">
                  {focus.subtitle}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                  {focus.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Tools;