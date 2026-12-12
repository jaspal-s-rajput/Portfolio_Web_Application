import React, { useState, useEffect } from 'react';
import {
  Trophy,
  Award,
  Star,
  Target,
  CrownIcon,
  Code,
  BadgeCheck,
  Maximize2,
  X,
  ExternalLink
} from 'lucide-react';
import SportsID from "../media/spId.png";
import SumIntern from "../media/summerIntern.png";
import StateHandball from "../media/stateHand.png";
import AgileCert from "../media/HpAgileCert.png";
import ArdentCert from "../media/ArdentCert.png";
import CivicPulse from "../media/CivicPulseBanner.png";

interface AchievementItem {
  id: string;
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  description: string;
  date: string;
  category: string;
  filterGroup: 'Internships' | 'Training & Certs' | 'Sports & Leadership';
  color: string;
  image: string;
}

const Achievements: React.FC = () => {
  const achievements: AchievementItem[] = [
    {
      id: 'byshrium',
      icon: <Trophy className="w-5 h-5" />,
      title: "Frontend Developer Internship",
      subtitle: "Byshrium Enterprise Pvt. Ltd.",
      description: "Developed responsive UI components using FlutterFlow for an automotive e-commerce platform and integrated frontend components with backend APIs for dynamic data rendering.",
      date: "Feb – May 2025",
      category: "Internship",
      filterGroup: "Internships",
      color: "from-amber-500 to-orange-500",
      image: SumIntern
    },
    {
      id: 'state-handball',
      icon: <CrownIcon className="w-5 h-5" />,
      title: "1st Position in State Handball Championship",
      subtitle: "Indore District",
      description: "Secured 1st position at 45th Junior Boys State Handball Championship 2023. Led team with coordination, strategy, & fostering strong team spirit & discipline.",
      date: "Feb 2023",
      category: "Sports",
      filterGroup: "Sports & Leadership",
      color: "from-orange-500 to-red-500",
      image: StateHandball
    },
    {
      id: 'ardent-training',
      icon: <Target className="w-5 h-5" />,
      title: "Industrial Training : Cloud Based FullStack",
      subtitle: "Ardent Computech Pvt. Ltd.",
      description: "Industrial training on 'Cloud-Based Full Stack Development', gaining hands-on experience with cloud deployment, and modern development workflows.",
      date: "Aug 2024",
      category: "Training",
      filterGroup: "Training & Certs",
      color: "from-teal-500 to-blue-500",
      image: ArdentCert
    },
    {
      id: 'hp-agile',
      icon: <Star className="w-5 h-5" />,
      title: "Certified in Agile Project Management",
      subtitle: "Issued by HP",
      description: "Analyzed the Agile project management tools like Scrum & Kanban, and applied agile ways of working to project management & product development across teams.",
      date: "May 2025",
      category: "Certification",
      filterGroup: "Training & Certs",
      color: "from-emerald-500 to-teal-500",
      image: AgileCert
    },
    {
      id: 'infosys-intern',
      icon: <Code className="w-5 h-5" />,
      title: "Java Backend Internship",
      subtitle: "Infosys Springboard",
      description: "Developed Java and MySQL backend modules and REST APIs for a civic issue management system during Agile sprint cycles.",
      date: "Jan 2026",
      category: "Internship",
      filterGroup: "Internships",
      color: "from-purple-500 to-pink-500",
      image: CivicPulse
    },
    {
      id: 'svvv-captain',
      icon: <Award className="w-5 h-5" />,
      title: "SVVV Handball Team Captain",
      subtitle: "From 2022 to 2024",
      description: "Led university handball team in various inter-college & regional tournaments. Responsible for team coordination, strategy, & fostering strong team spirit and discipline.",
      date: "Aug 2022",
      category: "Leadership",
      filterGroup: "Sports & Leadership",
      color: "from-blue-500 to-purple-500",
      image: SportsID
    }
  ];

  const certifications = [
    { name: "Software Engineering and Agile Development", issuer: "Infosys" },
    { name: "Java Foundation Certification", issuer: "Infosys" },
    { name: "NPTEL: Data Structures and Algorithms using Java", issuer: "IIT Kharagpur" },
    { name: "Industrial Training", issuer: "Ardent Computech" },
  ];

  const filterTabs: Array<'All' | AchievementItem['filterGroup']> = [
    'All',
    'Internships',
    'Training & Certs',
    'Sports & Leadership'
  ];

  const [activeFilter, setActiveFilter] = useState<'All' | AchievementItem['filterGroup']>('All');
  const [previewItem, setPreviewItem] = useState<AchievementItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const visibleAchievements =
    activeFilter === 'All'
      ? achievements
      : achievements.filter((item) => item.filterGroup === activeFilter);

  return (
    <section id="achievements" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto px-6">
        {/* Header & Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300 mb-4">
              <Trophy className="w-3.5 h-3.5" />
              Credentials &amp; Milestones
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Achievements &amp; Recognition
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Milestones, certifications, and leadership highlights across engineering and collegiate sports
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {filterTabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveFilter(tab)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                  activeFilter === tab
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md'
                    : 'bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Achievements Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7 mb-14">
          {visibleAchievements.map((achievement) => (
            <div
              key={achievement.id}
              className="group bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-md hover:shadow-xl border border-gray-200/70 dark:border-gray-700/80 transition-all duration-300 hover:-translate-y-1 flex flex-col"
            >
              {/* Image Header with Preview Button */}
              <div className="relative h-48 overflow-hidden bg-gray-900">
                <img
                  src={achievement.image}
                  alt={achievement.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />

                <span className="absolute top-3 left-3 text-xs font-semibold bg-black/55 backdrop-blur-sm text-white px-3 py-1 rounded-full">
                  {achievement.category}
                </span>

                <span className="absolute top-3 right-3 text-xs font-medium bg-white/20 backdrop-blur-sm text-white px-2.5 py-1 rounded-full">
                  {achievement.date}
                </span>

                <button
                  type="button"
                  onClick={() => setPreviewItem(achievement)}
                  aria-label={`Preview ${achievement.title}`}
                  className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/90 dark:bg-gray-900/90 text-gray-900 dark:text-white text-xs font-semibold opacity-95 hover:opacity-100 shadow-sm transition-all"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>View</span>
                </button>
              </div>

              {/* Body */}
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center gap-3 mb-3">
                  <div className={`w-10 h-10 bg-gradient-to-r ${achievement.color} rounded-xl flex items-center justify-center text-white flex-shrink-0 shadow-sm`}>
                    {achievement.icon}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white leading-snug">
                      {achievement.title}
                    </h3>
                    <p className="text-sm text-blue-600 dark:text-blue-400 font-semibold truncate">
                      {achievement.subtitle}
                    </p>
                  </div>
                </div>

                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mt-1">
                  {achievement.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Certifications Strip */}
        <div className="bg-white dark:bg-gray-900 rounded-3xl p-8 border border-gray-200/80 dark:border-gray-700/80 shadow-md mb-12">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-6">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                Professional Certifications
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Verified credentials from Infosys, IIT Kharagpur (NPTEL), and Ardent Computech
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="p-5 rounded-2xl bg-gray-50 dark:bg-gray-800/80 border border-gray-200/70 dark:border-gray-700 flex flex-col justify-between gap-3"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                  <BadgeCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-gray-900 dark:text-white leading-snug mb-1.5">
                    {cert.name}
                  </h4>
                  <p className="text-xs font-semibold text-purple-600 dark:text-purple-400">
                    {cert.issuer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Highlight Bar + LinkedIn CTA */}
        <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-3xl p-8 text-white shadow-xl">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-6 text-center sm:text-left">
              <div>
                <div className="text-3xl font-bold mb-1">6+</div>
                <div className="text-xs sm:text-sm text-blue-100">Key Milestones</div>
              </div>
              <div>
                <div className="text-3xl font-bold mb-1">5</div>
                <div className="text-xs sm:text-sm text-blue-100">Certifications &amp; Training</div>
              </div>
              <div>
                <div className="text-3xl font-bold mb-1">3</div>
                <div className="text-xs sm:text-sm text-blue-100">Industry Roles</div>
              </div>
              <div>
                <div className="text-3xl font-bold mb-1">7.15</div>
                <div className="text-xs sm:text-sm text-blue-100">Graduation CGPA</div>
              </div>
            </div>

            <div className="lg:col-span-4 flex justify-center lg:justify-end">
              <a
                href="https://www.linkedin.com/in/jaspal-singh-rajput-a63321214"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-gray-900 font-semibold hover:bg-blue-50 transition-all shadow-md"
              >
                <span>View on LinkedIn</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Certificate / Photo Lightbox Modal */}
      {previewItem && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setPreviewItem(null)}
        >
          <div
            className="bg-white dark:bg-gray-900 rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl border border-gray-200 dark:border-gray-700"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 flex items-center justify-between border-b border-gray-200 dark:border-gray-800">
              <div>
                <h3 className="font-bold text-gray-900 dark:text-white">{previewItem.title}</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {previewItem.subtitle} • {previewItem.date}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                aria-label="Close preview"
                className="w-9 h-9 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="bg-gray-100 dark:bg-gray-950 p-4 flex items-center justify-center max-h-[75vh]">
              <img
                src={previewItem.image}
                alt={previewItem.title}
                className="max-h-[65vh] w-auto object-contain rounded-xl"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Achievements;