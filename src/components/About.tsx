import React from 'react';
import { GraduationCap, MapPin, Calendar, Heart } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Personal Info */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Get to know me!
            </h3>
            <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
              QA Automation Engineer with hands-on experience building and maintaining UI and mobile automation using Playwright, TypeScript, Appium, and Java. Comfortable taking ownership of automation setup and developing test coverage from the ground up.
            </p>
            <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
              Experienced with Page Object Model (POM), Playwright Test, Selenium WebDriver, cross-browser validation via Sauce Labs, TestRail test management, Jira defect investigation, and AI-assisted QA tooling including GitHub Copilot, Sauce Labs failure analysis, and AI-assisted test case design.
            </p>
            <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
              Backed by a strong backend and frontend foundation in Java, Spring Framework, Hibernate, MySQL, React, and FlutterFlow—with industry experience across enterprise QA automation, Java backend REST API development at Infosys Springboard, and cross-platform e-commerce UI at Byshrium Enterprise.
            </p>

            {/* Personal Details */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="flex items-center space-x-3">
                <GraduationCap className="w-5 h-5 text-blue-600" />
                <span className="text-gray-700 dark:text-gray-300">B.Tech • Computer Science & Engineering</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-blue-600" />
                <span className="text-gray-700 dark:text-gray-300">Indore, Madhya Pradesh, India</span>
              </div>
              <div className="flex items-center space-x-3">
                <Calendar className="w-5 h-5 text-blue-600" />
                <span className="text-gray-700 dark:text-gray-300">Graduation Year: 2025</span>
              </div>
              <div className="flex items-center space-x-3">
                <Heart className="w-5 h-5 text-blue-600" />
                <span className="text-gray-700 dark:text-gray-300">QA Automation & Quality Engineering</span>
              </div>
            </div>
          </div>

          {/* Education & Stats */}
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-700 p-8 rounded-2xl">
              <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Education</h4>
              <div className="space-y-4">
                <div>
                  <h5 className="font-semibold text-gray-900 dark:text-white">Bachelor of Technology</h5>
                  <p className="text-gray-600 dark:text-gray-300">Computer Science & Engineering</p>
                  <p className="text-sm text-blue-600 dark:text-blue-400 font-semibold">Shri Vaishnav Vidyapeeth Vishwavidyalaya, Indore • 2021–2025</p>
                  <p className="text-sm text-gray-600 dark:text-gray-300 font-medium">CGPA: 7.15</p>
                </div>
                <div>
                  <h5 className="font-semibold text-gray-900 dark:text-white">Higher Secondary Certificate</h5>
                  <p className="text-gray-600 dark:text-gray-300">Science Stream (PCM)</p>
                  <p className="text-sm text-blue-600 dark:text-blue-400 font-semibold">CBSE : Modern International School • 2021</p>
                </div>
                <div>
                  <h5 className="font-semibold text-gray-900 dark:text-white">Secondary School Certificate</h5>
                  <p className="text-gray-600 dark:text-gray-300">All Subjects (Class 10)</p>
                  <p className="text-sm text-blue-600 dark:text-blue-400 font-semibold">CBSE : Kendriya Vidyalaya Sangathan • 2019</p>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">1+</div>
                <div className="text-gray-600 dark:text-gray-300">Year of Experience</div>
              </div>
              <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg text-center">
                <div className="text-3xl font-bold text-purple-600 mb-2">10+</div>
                <div className="text-gray-600 dark:text-gray-300">Projects</div>
              </div>
              <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg text-center">
                <div className="text-3xl font-bold text-teal-600 mb-2">20+</div>
                <div className="text-gray-600 dark:text-gray-300">Technologies</div>
              </div>
              <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg text-center">
                <div className="text-3xl font-bold text-orange-600 mb-2">3</div>
                <div className="text-gray-600 dark:text-gray-300">Industry Roles</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;