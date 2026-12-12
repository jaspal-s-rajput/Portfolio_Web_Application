import React, { useState, useEffect } from 'react';
import { ArrowUp, Heart, Github, Linkedin, Mail, Download, ArrowUpRight } from 'lucide-react';
import { SiLeetcode, SiX } from "react-icons/si";

const Footer: React.FC = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: 'Home', href: '#hero' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Tools', href: '#tools' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Achievements', href: '#achievements' },
    { label: 'Hobbies', href: '#hobbies' },
    { label: 'Contact', href: '#contact' }
  ];

  const resources = [
    { label: 'Download Resume', href: '/resume.pdf', download: 'Jaspal_Singh_Rajput_Resume.pdf' },
    { label: 'Daily Workbench', href: '#tools' },
    { label: 'Featured Projects', href: '#projects' },
    { label: 'Certifications', href: '#achievements' }
  ];

  const socialLinks = [
    { label: 'LeetCode', href: 'https://leetcode.com/u/jaspalsrajput/', icon: <SiLeetcode className="w-4 h-4" /> },
    { label: 'GitHub', href: 'https://github.com/jaspal-s-rajput', icon: <Github className="w-4 h-4" /> },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/jaspal-singh-rajput-a63321214', icon: <Linkedin className="w-4 h-4" /> },
    { label: 'X', href: 'https://x.com/jaspal_s_rajput', icon: <SiX className="w-4 h-4" /> },
    { label: 'Email', href: 'mailto:jaspalsinghrajput128@gmail.com', icon: <Mail className="w-4 h-4" /> }
  ];

  return (
    <footer className="bg-gray-950 text-white border-t border-gray-800/80">
      <div className="container mx-auto px-6 py-14">
        {/* Top Editorial CTA Banner */}
        <div className="rounded-3xl bg-gradient-to-r from-gray-900 via-slate-900 to-gray-900 border border-gray-800 p-7 sm:p-9 mb-14 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="max-w-xl">
            <span className="text-xs font-semibold uppercase tracking-widest text-blue-400">
              Let's Connect
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-white mt-1.5 mb-2">
              Let&apos;s build reliable, well-tested software
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              Interested in Playwright or Appium automation architecture, AI-assisted QA workflows, or collaborating on engineering projects?
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg"
            >
              <span>Send a Message</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href="/resume.pdf"
              download="Jaspal_Singh_Rajput_Resume.pdf"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gray-800 hover:bg-gray-700 border border-gray-700 text-gray-100 font-semibold transition-all"
            >
              <Download className="w-4 h-4" />
              <span>Download Resume</span>
            </a>
          </div>
        </div>

        {/* Main Footer Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 text-white font-bold text-sm flex items-center justify-center">
                JR
              </span>
              <div>
                <div className="text-lg font-bold text-white">Jaspal Singh Rajput</div>
                <div className="text-xs text-gray-400">QA Automation Engineer • Indore, India</div>
              </div>
            </div>

            <p className="text-sm text-gray-400 leading-relaxed max-w-md mb-6">
              Specializing in Playwright, TypeScript, Appium, and Java test automation with a strong foundation in full-stack software engineering.
            </p>

            <div className="flex flex-wrap gap-2.5">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={social.label}
                  title={social.label}
                  className="w-10 h-10 rounded-xl bg-gray-900 border border-gray-800 hover:border-blue-500/60 hover:text-blue-400 flex items-center justify-center text-gray-400 transition-colors"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Compact 2-Column Navigation */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-4">
              Navigation
            </h3>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-gray-300 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-4">
              Resources
            </h3>
            <ul className="space-y-2.5">
              {resources.map((resource) => (
                <li key={resource.label}>
                  <a
                    href={resource.href}
                    download={resource.download}
                    className="text-sm text-gray-300 hover:text-white transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>{resource.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-gray-800/80">
        <div className="container mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-gray-400">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span>&copy; {currentYear} Jaspal Singh Rajput. All rights reserved.</span>
            <span className="hidden sm:inline">•</span>
            <span className="inline-flex items-center gap-1">
              <span>Made with</span>
              <Heart className="w-3.5 h-3.5 text-red-500" />
              <span>in India</span>
            </span>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-gray-300 hover:text-white font-medium transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Floating Scroll to Top Button (shown after scrolling) */}
      {showScrollTop && (
        <button
          type="button"
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 w-11 h-11 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full shadow-lg hover:shadow-xl transform transition-all duration-200 hover:scale-110 flex items-center justify-center z-40"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </footer>
  );
};

export default Footer;