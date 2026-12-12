import React from 'react';
import {
  ArrowDown,
  Download,
  Github,
  Linkedin,
  Mail,
  BugPlayIcon,
  Smartphone,
  Sparkles,
  ArrowRight,
  MapPin
} from 'lucide-react';
import { SiLeetcode, SiX } from "react-icons/si";

import profilePic from "../media/profilePic.png";

const Hero: React.FC = () => {
  const scrollToSection = (selector: string) => {
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
  };

  const socialLinks = [
    {
      label: 'LeetCode',
      href: 'https://leetcode.com/u/jaspalsrajput/',
      icon: <SiLeetcode className="w-5 h-5" />
    },
    {
      label: 'GitHub',
      href: 'https://github.com/jaspal-s-rajput',
      icon: <Github className="w-5 h-5" />
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/jaspal-singh-rajput-a63321214',
      icon: <Linkedin className="w-5 h-5" />
    },
    {
      label: 'X',
      href: 'https://x.com/jaspal_s_rajput',
      icon: <SiX className="w-4 h-4" />
    },
    {
      label: 'Email',
      href: 'mailto:jaspalsinghrajput128@gmail.com',
      icon: <Mail className="w-5 h-5" />
    }
  ];

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50/70 dark:from-gray-950 dark:via-gray-900 dark:to-gray-900 pt-24 pb-16"
    >
      {/* Subtle Ambient Background Accents */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-blue-500/10 dark:bg-blue-500/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-purple-500/10 dark:bg-purple-500/15 blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Content Column */}
          <div className="lg:col-span-7 text-center lg:text-left order-2 lg:order-1">
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/90 dark:bg-gray-800/90 border border-gray-200 dark:border-gray-700 shadow-sm mb-6">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-200">
                QA Automation Engineer @ Lise Infotech
              </span>
              <span className="hidden sm:inline text-gray-300 dark:text-gray-600">|</span>
              <span className="hidden sm:inline-flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                <MapPin className="w-3.5 h-3.5" />
                Indore, India
              </span>
            </div>

            {/* Name & Role */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 dark:text-white mb-4 leading-[1.1]">
              Hi, I'm{' '}
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Jaspal Singh Rajput
              </span>
            </h1>

            <p className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-700 dark:text-gray-200 mb-2">
              QA Automation Engineer &nbsp;•&nbsp; Playwright &nbsp;•&nbsp; TypeScript &nbsp;•&nbsp; Appium
            </p>
            <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400 mb-6">
              B.Tech Computer Science &amp; Engineering (2025) &nbsp;•&nbsp; Web UI, Mobile &amp; AI-Assisted QA
            </p>

            <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Building and maintaining resilient UI and mobile test automation from the ground up using{' '}
              <span className="font-semibold text-gray-900 dark:text-white">Playwright</span>,{' '}
              <span className="font-semibold text-gray-900 dark:text-white">TypeScript</span>,{' '}
              <span className="font-semibold text-gray-900 dark:text-white">Appium</span>, and{' '}
              <span className="font-semibold text-gray-900 dark:text-white">Java</span>—combining Page Object Model architecture, cross-browser validation on Sauce Labs, and AI-assisted failure triage.
            </p>

            {/* Primary Actions */}
            <div className="flex flex-col sm:flex-row gap-3.5 mb-8 justify-center lg:justify-start">
              <a
                href="/resume.pdf"
                download="Jaspal_Singh_Rajput_Resume.pdf"
                className="px-7 py-3.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transform transition-all duration-200 hover:-translate-y-0.5 shadow-lg flex items-center justify-center gap-2"
              >
                <Download className="w-5 h-5" />
                <span>Download Resume</span>
              </a>
              <button
                type="button"
                onClick={() => scrollToSection('#projects')}
                className="px-7 py-3.5 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-800 dark:text-gray-100 rounded-xl font-semibold hover:border-blue-500 dark:hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-200 flex items-center justify-center gap-2 shadow-sm"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Social Icon Row */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={social.label}
                  title={social.label}
                  className="w-11 h-11 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-400 dark:hover:border-blue-500 shadow-sm flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Right Portrait Showcase Column */}
          <div className="lg:col-span-5 flex justify-center order-1 lg:order-2">
            <div className="relative">
              {/* Outer Frame */}
              <div className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-3xl p-2 bg-gradient-to-br from-blue-500/30 via-indigo-500/20 to-purple-500/30 dark:from-blue-500/25 dark:to-purple-500/25 shadow-2xl">
                <div className="w-full h-full rounded-[20px] overflow-hidden bg-white dark:bg-gray-800 border-4 border-white dark:border-gray-800">
                  <img
                    src={profilePic}
                    alt="Jaspal Singh Rajput"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Floating Stack Badges */}
              <div className="hidden sm:flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border border-gray-200 dark:border-gray-700 shadow-lg absolute -top-4 -left-6">
                <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center">
                  <BugPlayIcon className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-gray-900 dark:text-white">Playwright &amp; POM</div>
                  <div className="text-[11px] text-gray-500 dark:text-gray-400">TypeScript E2E</div>
                </div>
              </div>

              <div className="hidden sm:flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border border-gray-200 dark:border-gray-700 shadow-lg absolute -bottom-4 -right-6">
                <div className="w-8 h-8 rounded-lg bg-purple-600 text-white flex items-center justify-center">
                  <Smartphone className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-gray-900 dark:text-white">Appium &amp; Java</div>
                  <div className="text-[11px] text-gray-500 dark:text-gray-400">Mobile Automation</div>
                </div>
              </div>

              <div className="hidden md:flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gray-900 dark:bg-gray-800 text-white border border-gray-700 shadow-lg absolute top-1/2 -right-4 lg:-right-6 -translate-y-1/2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span className="text-xs font-semibold">AI-Assisted QA</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-12 lg:mt-16 flex justify-center">
          <button
            type="button"
            onClick={() => scrollToSection('#about')}
            aria-label="Scroll to About section"
            className="w-10 h-10 rounded-full border border-gray-300 dark:border-gray-700 bg-white/80 dark:bg-gray-800/80 flex items-center justify-center text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 animate-bounce transition-colors"
          >
            <ArrowDown className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;