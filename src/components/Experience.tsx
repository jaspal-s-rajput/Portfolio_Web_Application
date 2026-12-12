import React from 'react';
import { MapPin, Calendar, Briefcase, CheckCircle2 } from 'lucide-react';
import Byshrium from "../media/byshLogo.png";
import LiseInfotechLogo from "../media/liseInfotech.png";

const Experience: React.FC = () => {
  const experiences = [
    {
      title: "QA Automation Engineer",
      company: "Lise Infotech Pvt. Ltd.",
      location: "Indore, Madhya Pradesh, India",
      duration: "Apr 2026 - Present",
      type: "Full-Time",
      logo: LiseInfotechLogo,
      achievements: [
        "Build and maintain automated tests for web applications using Playwright and TypeScript, leveraging AI-assisted test generation to accelerate scripting",
        "Develop UI automation following the Page Object Model (POM) approach, creating reusable page components and maintainable test cases",
        "Execute automated test cases across environments and run cross-browser validation via Sauce Labs to ensure application stability",
        "Perform manual functional, regression, and end-to-end testing across multiple projects, managing tests in TestRail",
        "Work on mobile application automation using Appium and Java, setting up the automation structure and test cases from the ground up",
        "Investigate application issues using AI-assisted log analysis, report defects in Jira, and validate fixes across release cycles",
        "Work with TypeScript, Java, Playwright, Appium, Selenium WebDriver, Sauce Labs, Git, Jira, TestRail, Maven, and JMeter"
      ],
      technologies: ["TypeScript", "Java", "Playwright", "Appium", "Selenium WebDriver", "Sauce Labs", "Git", "Jira", "TestRail", "Maven", "JMeter"],
      current: true
    },
    {
      title: "Java Developer Intern",
      company: "Infosys Springboard",
      location: "Bengaluru, Karnataka, India",
      duration: "Nov 2025 - Jan 2026",
      type: "Internship",
      logo: undefined,
      monogram: "IS",
      achievements: [
        "Developed backend modules for a civic issue management system using Java and MySQL",
        "Designed and implemented REST APIs for complaint submission, tracking, and status updates",
        "Structured database schema for storage and retrieval of complaint data",
        "Participated in Agile development activities including sprint planning and code reviews"
      ],
      technologies: ["Java", "Spring Framework", "MySQL", "REST APIs", "GitHub"],
      current: false
    },
    {
      title: "Frontend Developer Intern",
      company: "Byshrium Enterprise Pvt. Ltd.",
      location: "Indore, Madhya Pradesh, India",
      duration: "Feb 2025 - May 2025",
      type: "Internship",
      logo: Byshrium,
      achievements: [
        "Developed responsive UI components using FlutterFlow for an e-commerce platform",
        "Designed user-focused interfaces and integrated frontend components with backend APIs for dynamic data rendering"
      ],
      technologies: ["FlutterFlow", "Firebase", "REST APIs", "Canva"],
      current: false
    },
  ];

  return (
    <section id="experience" className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-14">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300 mb-4">
            <Briefcase className="w-4 h-4" />
            Career Journey
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Professional Experience
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            My journey through internships and professional roles, building real-world experience in software development
          </p>
        </div>

        {/* Role Cards Timeline */}
        <div className="max-w-5xl mx-auto space-y-8">
          {experiences.map((experience, index) => (
            <div
              key={index}
              className={`relative rounded-3xl overflow-hidden border transition-all duration-300 hover:shadow-xl ${
                experience.current
                  ? 'bg-gradient-to-br from-blue-50/60 via-white to-purple-50/50 dark:from-gray-800 dark:via-gray-800/95 dark:to-gray-900 border-blue-200 dark:border-blue-800/60 shadow-lg'
                  : 'bg-gray-50 dark:bg-gray-800/70 border-gray-200/80 dark:border-gray-700/80 shadow-md'
              }`}
            >
              {/* Top Accent Bar for Current Role */}
              {experience.current && (
                <div className="h-1.5 w-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600" />
              )}

              <div className="p-6 sm:p-8 grid lg:grid-cols-12 gap-8">
                {/* Left Role & Meta Column */}
                <div className="lg:col-span-4 flex flex-col justify-between lg:border-r lg:border-gray-200/80 lg:dark:border-gray-700/80 lg:pr-6">
                  <div>
                    <div className="flex items-center gap-4 mb-5">
                      <div className="w-14 h-14 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 p-1.5 shadow-sm flex items-center justify-center flex-shrink-0">
                        {experience.logo ? (
                          <img
                            src={experience.logo}
                            alt={experience.company}
                            className="w-full h-full rounded-xl object-cover"
                          />
                        ) : (
                          <span className="w-full h-full rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 text-white font-bold text-base flex items-center justify-center">
                            {'monogram' in experience ? experience.monogram : experience.company.slice(0, 2).toUpperCase()}
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap gap-2">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            experience.type === 'Internship'
                              ? 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300'
                              : 'bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300'
                          }`}
                        >
                          {experience.type}
                        </span>
                        {experience.current && (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                            Current
                          </span>
                        )}
                      </div>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-1.5">
                      {experience.title}
                    </h3>
                    <div className="text-base font-semibold text-blue-600 dark:text-blue-400 mb-5">
                      {experience.company}
                    </div>
                  </div>

                  <div className="space-y-2.5 text-sm text-gray-600 dark:text-gray-300 pt-4 border-t border-gray-200/70 dark:border-gray-700/70">
                    <div className="flex items-center gap-2.5">
                      <Calendar className="w-4 h-4 text-blue-600 dark:text-blue-400 flex-shrink-0" />
                      <span className="font-medium">{experience.duration}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <MapPin className="w-4 h-4 text-purple-600 dark:text-purple-400 flex-shrink-0" />
                      <span>{experience.location}</span>
                    </div>
                  </div>
                </div>

                {/* Right Achievements & Stack Column */}
                <div className="lg:col-span-8 flex flex-col justify-between">
                  <div className="mb-6">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-4">
                      Key Achievements:
                    </h4>
                    <ul className="space-y-3">
                      {experience.achievements.map((achievement, achievementIndex) => (
                        <li key={achievementIndex} className="flex items-start gap-3">
                          <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400 mt-1 flex-shrink-0" />
                          <span className="text-gray-700 dark:text-gray-300 leading-relaxed text-sm sm:text-base">
                            {achievement}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-5 border-t border-gray-200/70 dark:border-gray-700/70">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-3">
                      Technologies Used:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {experience.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-3 py-1.5 bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-700 text-gray-700 dark:text-gray-300 rounded-lg text-xs sm:text-sm font-medium shadow-sm"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Experience Summary */}
        <div className="max-w-5xl mx-auto mt-12">
          <div className="bg-gray-50 dark:bg-gray-800/70 rounded-3xl p-8 border border-gray-200/80 dark:border-gray-700/80">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white text-center mb-6">
              Experience Summary
            </h3>
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-200/70 dark:border-gray-700 border-t-4 border-t-blue-600 shadow-sm">
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-1">1+</div>
                <div className="text-sm font-medium text-gray-600 dark:text-gray-300">Year of Experience</div>
              </div>
              <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-200/70 dark:border-gray-700 border-t-4 border-t-purple-600 shadow-sm">
                <div className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-1">10+</div>
                <div className="text-sm font-medium text-gray-600 dark:text-gray-300">Projects Completed</div>
              </div>
              <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-200/70 dark:border-gray-700 border-t-4 border-t-teal-600 shadow-sm">
                <div className="text-3xl font-bold text-teal-600 dark:text-teal-400 mb-1">3</div>
                <div className="text-sm font-medium text-gray-600 dark:text-gray-300">Companies Worked With</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;