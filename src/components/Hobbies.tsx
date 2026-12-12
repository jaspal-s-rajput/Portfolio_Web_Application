import React, { useState, useRef } from 'react';
import {
  TrophyIcon,
  BookOpen,
  Code,
  Crown,
  Palette,
  MountainIcon,
  Compass,
  MapPin,
  Flag,
  Route,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause
} from 'lucide-react';
import Art from "../media/art.png";
import Sports from "../media/sport.jpg";

const Hobbies: React.FC = () => {
  const visualSpotlights = [
    {
      icon: <Palette className="w-5 h-5" />,
      title: "Sketching Nature & Cultural Portraits",
      description:
        "Drawing portraits inspired by nature and diverse cultures. Focused on capturing the essence of tradition, landscapes, and heritage through detailed artwork.",
      image: Art,
      tag: "Nature & Cultural Art",
      accent: "from-orange-500 to-red-500"
    },
    {
      icon: <TrophyIcon className="w-5 h-5" />,
      title: "Competitive Sports",
      description:
        "Engaged in competitive sports including handball, volleyball, kabaddi, and badminton. Passionate about teamwork, strategy, and building resilience.",
      image: Sports,
      tag: "Outdoor Team Sports",
      accent: "from-indigo-500 to-purple-500"
    }
  ];

  const interestCards = [
    {
      icon: <Code className="w-5 h-5" />,
      title: "Problem Solving on LeetCode",
      tag: "DSA & Algorithms",
      description:
        "Solving algorithmic challenges on LeetCode to sharpen data structures, problem-solving, and debugging skills.",
      accent: "bg-blue-600"
    },
    {
      icon: <Crown className="w-5 h-5" />,
      title: "Chess",
      tag: "Strategy & Tactics",
      description:
        "Passionate chess player with a strong competitive background, having participated in regional and national-level tournaments.",
      accent: "bg-purple-600"
    },
    {
      icon: <BookOpen className="w-5 h-5" />,
      title: "Book Reading",
      tag: "Personal Growth",
      description:
        "Reading personal development and productivity books such as Atomic Habits and The Power of Now to build focus and continuous growth.",
      accent: "bg-emerald-600"
    },
    {
      icon: <MountainIcon className="w-5 h-5" />,
      title: "Travel & Adventure",
      tag: "Trekking & Exploration",
      description:
        "Exploring new cultures and places while seeking adventure through weekend trekking, hiking, and discovering scenic trails.",
      accent: "bg-amber-500"
    }
  ];

  type JourneyStage = 'Foundations' | 'Engineering' | 'Industry';

  interface JourneyStop {
    stopNumber: string;
    year: string;
    stage: JourneyStage;
    phase: string;
    title: string;
    brief: string;
    detail: string;
    tags: string[];
    current?: boolean;
  }

  const journeyMilestones: JourneyStop[] = [
    {
      stopNumber: "01",
      year: "2020",
      stage: "Foundations",
      phase: "Exploration",
      title: "Started Exploring Web Development Fundamentals",
      brief: "HTML structure, CSS layouts & responsive web basics",
      detail: "Discovered how websites work under the hood—experimenting with HTML structure, CSS layouts, and responsive design basics.",
      tags: ["HTML5", "CSS3", "Web Fundamentals"]
    },
    {
      stopNumber: "02",
      year: "2021",
      stage: "Foundations",
      phase: "Core Programming",
      title: "Began Programming in Java",
      brief: "Object-oriented design, data structures & problem solving",
      detail: "Built strong programming fundamentals in object-oriented design, problem solving, and data structures using Java.",
      tags: ["Java", "OOP", "Problem Solving"]
    },
    {
      stopNumber: "03",
      year: "2022",
      stage: "Engineering",
      phase: "Backend Foundations",
      title: "Learned Java EE Technologies & Backend Patterns",
      brief: "Server-side Java, database connectivity & multi-tier design",
      detail: "Dived into server-side Java, database connectivity, and structured application architecture for multi-tier web systems.",
      tags: ["Java EE", "Jakarta EE", "MySQL"]
    },
    {
      stopNumber: "04",
      year: "2023",
      stage: "Engineering",
      phase: "Application Building",
      title: "Started Building Java-Based Web Applications",
      brief: "Tournament & community web platforms on Tomcat + MySQL",
      detail: "Applied backend and database concepts to real projects like tournament and community management platforms.",
      tags: ["Tomcat", "MySQL", "Full-Stack Web"]
    },
    {
      stopNumber: "05",
      year: "2024",
      stage: "Engineering",
      phase: "Academic Engineering",
      title: "Built Academic Full-Stack Projects During B.Tech. in CSE",
      brief: "End-to-end Spring Boot, Hibernate & React.js systems",
      detail: "Engineered end-to-end systems during B.Tech. in Computer Science & Engineering, pairing React frontends with Spring Boot APIs.",
      tags: ["Spring Boot", "Hibernate", "React.js"]
    },
    {
      stopNumber: "06",
      year: "2025",
      stage: "Industry",
      phase: "Industry Internship",
      title: "Frontend Developer Intern at Byshrium Enterprise Pvt. Ltd.",
      brief: "Responsive FlutterFlow e-commerce UI & backend API integration",
      detail: "Developed responsive UI components using FlutterFlow for an automotive e-commerce platform and integrated frontend modules with backend APIs.",
      tags: ["FlutterFlow", "Firebase", "REST APIs"]
    },
    {
      stopNumber: "07",
      year: "2025–26",
      stage: "Industry",
      phase: "Backend Internship",
      title: "Java Developer Intern at Infosys Springboard",
      brief: "Civic issue Java & MySQL REST APIs in Agile sprint cycles",
      detail: "Built Java & MySQL backend modules and REST APIs for a civic issue management system while working in Agile sprint and code-review cycles.",
      tags: ["Java", "Spring Framework", "MySQL", "REST APIs"]
    },
    {
      stopNumber: "08",
      year: "2026",
      stage: "Industry",
      phase: "Current Role",
      title: "Joined Lise Infotech Pvt. Ltd. as QA Automation Engineer",
      brief: "Playwright + TypeScript UI suites, Appium + Java mobile QA & AI workflows",
      detail: "Building and maintaining Playwright + TypeScript web UI suites and ground-up Appium + Java mobile automation with AI-assisted QA workflows.",
      tags: ["Playwright", "TypeScript", "Appium", "Sauce Labs"],
      current: true
    }
  ];

  const [stageFilter, setStageFilter] = useState<'All' | JourneyStage>('All');
  const [selectedStopIdx, setSelectedStopIdx] = useState<number>(journeyMilestones.length - 1);
  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(false);
  const roadScrollRef = useRef<HTMLDivElement | null>(null);

  const displayedStops =
    stageFilter === 'All'
      ? journeyMilestones
      : journeyMilestones.filter((stop) => stop.stage === stageFilter);

  const safeSelectedIdx = Math.min(selectedStopIdx, Math.max(0, displayedStops.length - 1));
  const activeStop = displayedStops[safeSelectedIdx] ?? journeyMilestones[0];

  // Dynamic winding SVG road geometry (scales automatically as new entries are added)
  const STEP_WIDTH = 230;
  const START_X = 125;
  const TOP_Y = 66;
  const BOTTOM_Y = 178;
  const totalStopsWithFuture = displayedStops.length + 1;
  const roadWidth = Math.max(920, START_X * 2 + (totalStopsWithFuture - 1) * STEP_WIDTH);

  const stopCoords = Array.from({ length: totalStopsWithFuture }, (_, i) => ({
    x: START_X + i * STEP_WIDTH,
    y: i % 2 === 0 ? TOP_Y : BOTTOM_Y
  }));

  const buildRoadPath = (coords: Array<{ x: number; y: number }>, endWithTail: boolean) => {
    if (coords.length === 0) return '';
    let d = `M 20 ${coords[0].y} L ${coords[0].x + 42} ${coords[0].y}`;
    for (let i = 0; i < coords.length - 1; i++) {
      const curr = coords[i];
      const next = coords[i + 1];
      const startCurveX = curr.x + 42;
      const endCurveX = next.x - 42;
      const midX = (startCurveX + endCurveX) / 2;
      d += ` C ${midX} ${curr.y}, ${midX} ${next.y}, ${endCurveX} ${next.y} L ${next.x + 42} ${next.y}`;
    }
    if (endWithTail) {
      const last = coords[coords.length - 1];
      d += ` L ${roadWidth - 20} ${last.y}`;
    }
    return d;
  };

  const roadPath = buildRoadPath(stopCoords, true);
  const activeRoadPath = buildRoadPath(stopCoords.slice(0, safeSelectedIdx + 1), false);

  const scrollRoadToStop = (idx: number) => {
    setSelectedStopIdx(idx);
    const container = roadScrollRef.current;
    if (!container || !stopCoords[idx]) return;
    const targetX = stopCoords[idx].x - container.clientWidth / 2;
    container.scrollTo({ left: Math.max(0, targetX), behavior: 'smooth' });
  };

  const scrollRoadBy = (delta: number) => {
    const container = roadScrollRef.current;
    if (!container) return;
    container.scrollBy({ left: delta, behavior: 'smooth' });
  };

  const handleToggleTour = () => {
    if (isAutoPlaying) {
      setIsAutoPlaying(false);
      return;
    }
    if (displayedStops.length <= 1) return;
    // Start smoothly from the first stop if currently at the end
    const startIdx = safeSelectedIdx >= displayedStops.length - 1 ? 0 : safeSelectedIdx + 1;
    scrollRoadToStop(startIdx);
    setIsAutoPlaying(true);
  };

  React.useEffect(() => {
    const container = roadScrollRef.current;
    if (!container) return;
    const lastIdx = Math.max(0, displayedStops.length - 1);
    setSelectedStopIdx(lastIdx);
    const targetX = (stopCoords[lastIdx]?.x ?? 0) - container.clientWidth / 2;
    container.scrollTo({ left: Math.max(0, targetX), behavior: 'smooth' });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stageFilter]);

  React.useEffect(() => {
    if (!isAutoPlaying || displayedStops.length <= 1) return;
    const timer = window.setInterval(() => {
      setSelectedStopIdx((prev) => {
        const next = (prev + 1) % displayedStops.length;
        const container = roadScrollRef.current;
        if (container && stopCoords[next]) {
          container.scrollTo({
            left: Math.max(0, stopCoords[next].x - container.clientWidth / 2),
            behavior: 'smooth'
          });
        }
        return next;
      });
    }, 1700);
    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAutoPlaying, displayedStops.length]);

  return (
    <section id="hobbies" className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-14">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300 mb-4">
            <Compass className="w-4 h-4" />
            Life Beyond Code
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Hobbies &amp; Interests
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Creative pursuits, competitive games, and outdoor activities that keep me sharp and inspired
          </p>
        </div>

        {/* 2 Visual Photo Spotlight Cards */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {visualSpotlights.map((item) => (
            <div
              key={item.title}
              className="group bg-gray-50 dark:bg-gray-800/80 rounded-3xl overflow-hidden border border-gray-200/80 dark:border-gray-700/80 shadow-md hover:shadow-xl transition-all duration-300 grid sm:grid-cols-12"
            >
              <div className="sm:col-span-5 relative h-56 sm:h-full overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 text-xs font-semibold bg-black/60 backdrop-blur-sm text-white px-3 py-1 rounded-full">
                  {item.tag}
                </span>
              </div>
              <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-center">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-r ${item.accent} text-white flex items-center justify-center mb-4`}>
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2.5">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* 4 Icon-First Interest Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {interestCards.map((item) => (
            <div
              key={item.title}
              className="bg-gray-50 dark:bg-gray-800/80 rounded-2xl p-6 border border-gray-200/80 dark:border-gray-700/80 hover:shadow-lg transition-all duration-200 hover:-translate-y-1 flex flex-col"
            >
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className={`w-10 h-10 rounded-xl ${item.accent} text-white flex items-center justify-center`}>
                  {item.icon}
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300">
                  {item.tag}
                </span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Compact Single-Container Winding Roadmap: Creative & Technical Journey */}
        <div className="bg-gray-50 dark:bg-gray-800/70 rounded-3xl p-5 sm:p-6 border border-gray-200/80 dark:border-gray-700/80 mb-12 shadow-md">
          {/* Header & Controls */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-4 mb-4 border-b border-gray-200/80 dark:border-gray-700/80">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white flex items-center justify-center flex-shrink-0">
                <Route className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                  Creative &amp; Technical Journey
                </h3>
                <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                  Scroll or glide through the winding roadmap • click any pin for full details
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {(['All', 'Foundations', 'Engineering', 'Industry'] as const).map((stage) => (
                <button
                  key={stage}
                  type="button"
                  onClick={() => setStageFilter(stage)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    stageFilter === stage
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-sm'
                      : 'bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
                >
                  {stage}
                </button>
              ))}

              <button
                type="button"
                onClick={handleToggleTour}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                  isAutoPlaying
                    ? 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700'
                    : 'bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:border-blue-400'
                }`}
              >
                {isAutoPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                <span>{isAutoPlaying ? 'Touring…' : 'Tour'}</span>
              </button>

              <div className="flex items-center gap-1 ml-1">
                <button
                  type="button"
                  onClick={() => scrollRoadBy(-280)}
                  aria-label="Scroll roadmap left"
                  className="p-1.5 rounded-lg bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 hover:border-blue-400"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollRoadBy(280)}
                  aria-label="Scroll roadmap right"
                  className="p-1.5 rounded-lg bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 hover:border-blue-400"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Single-Container Split: Winding Road (Left) + Watchable Side Details (Right) */}
          <div className="grid lg:grid-cols-12 gap-4 items-stretch">
            {/* Horizontal Winding SVG Road Viewport (hidden scrollbar) */}
            <div className="lg:col-span-8 min-w-0 relative rounded-2xl bg-gradient-to-br from-slate-100 via-blue-50/40 to-purple-50/40 dark:from-gray-900 dark:via-slate-900 dark:to-gray-900 border border-gray-200/80 dark:border-gray-700 overflow-hidden">
              {/* Soft Decorative Map Blobs */}
              <div className="pointer-events-none absolute -top-10 -left-10 w-44 h-44 rounded-full bg-blue-400/10 dark:bg-blue-500/10 blur-2xl" />
              <div className="pointer-events-none absolute -bottom-10 right-10 w-52 h-52 rounded-full bg-amber-400/10 dark:bg-purple-500/10 blur-2xl" />

              {/* Subtle Edge Fade Hints */}
              <div className="pointer-events-none absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-slate-100/80 dark:from-gray-900/80 to-transparent z-10" />
              <div className="pointer-events-none absolute inset-y-0 right-0 w-6 bg-gradient-to-l from-slate-100/80 dark:from-gray-900/80 to-transparent z-10" />

              <div
                ref={roadScrollRef}
                className="overflow-x-auto no-scrollbar scroll-smooth"
              >
                <div
                  className="relative"
                  style={{ width: `${roadWidth}px`, height: '252px' }}
                >
                  {/* Winding SVG Asphalt Road */}
                  <svg
                    width={roadWidth}
                    height={252}
                    viewBox={`0 0 ${roadWidth} 252`}
                    className="absolute inset-0 pointer-events-none"
                  >
                    <defs>
                      <linearGradient id="roadProgressGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#3b82f6" />
                        <stop offset="100%" stopColor="#8b5cf6" />
                      </linearGradient>
                    </defs>

                    {/* Drop Shadow */}
                    <path
                      d={roadPath}
                      fill="none"
                      stroke="rgba(15, 23, 42, 0.16)"
                      strokeWidth="22"
                      strokeLinecap="round"
                      transform="translate(0, 6)"
                    />
                    {/* Road Outer Shoulder */}
                    <path
                      d={roadPath}
                      fill="none"
                      stroke="#334155"
                      strokeWidth="18"
                      strokeLinecap="round"
                    />
                    {/* Asphalt Surface */}
                    <path
                      d={roadPath}
                      fill="none"
                      stroke="#1e293b"
                      strokeWidth="14"
                      strokeLinecap="round"
                    />
                    {/* Lit Progress Path up to Active Stop */}
                    {activeRoadPath && (
                      <path
                        d={activeRoadPath}
                        fill="none"
                        stroke="url(#roadProgressGrad)"
                        strokeWidth="6"
                        strokeLinecap="round"
                        className="transition-all duration-300"
                      />
                    )}
                    {/* Animated Dashed Center Lane */}
                    <path
                      d={roadPath}
                      fill="none"
                      stroke="#f8fafc"
                      strokeWidth="2"
                      strokeDasharray="8 8"
                      strokeLinecap="round"
                      className="animate-road-dash"
                    />
                  </svg>

                  {/* Milestone Pins & Compact Labels Alternating Above / Below Road */}
                  {displayedStops.map((stop, idx) => {
                    const coord = stopCoords[idx];
                    const isTopBend = idx % 2 === 0;
                    const isSelected = idx === safeSelectedIdx;
                    const isPassed = idx <= safeSelectedIdx;

                    return (
                      <div
                        key={stop.stopNumber}
                        className="absolute"
                        style={{ left: `${coord.x}px`, top: `${coord.y}px` }}
                      >
                        {/* Subtle Active Ripple Beacon */}
                        {isSelected && (
                          <span className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-blue-500/30 animate-ping" />
                        )}

                        {/* Pin Marker on Road */}
                        <button
                          type="button"
                          onClick={() => {
                            setIsAutoPlaying(false);
                            scrollRoadToStop(idx);
                          }}
                          aria-label={`Select ${stop.year}: ${stop.title}`}
                          className={`-translate-x-1/2 -translate-y-full relative group focus:outline-none transition-transform duration-300 ${
                            isSelected ? 'scale-110 z-20' : 'hover:scale-105 z-10'
                          }`}
                        >
                          <div
                            className={`w-9 h-9 rounded-full flex items-center justify-center shadow-lg border-2 border-white dark:border-gray-900 transition-all duration-300 ${
                              isSelected
                                ? 'bg-gradient-to-br from-blue-600 to-purple-600 text-white ring-4 ring-blue-500/30'
                                : stop.current
                                  ? 'bg-gradient-to-br from-rose-500 to-red-600 text-white'
                                  : isPassed
                                    ? 'bg-blue-500 text-white'
                                    : 'bg-rose-500 text-white'
                            }`}
                          >
                            {idx === 0 ? (
                              <Flag className="w-4 h-4" />
                            ) : (
                              <MapPin className="w-4 h-4" />
                            )}
                          </div>
                          <span className="block w-2 h-2 bg-gray-900/25 dark:bg-black/50 rounded-full mx-auto mt-0.5 blur-[1px]" />
                        </button>

                        {/* Compact Card Placed Opposite the Bend */}
                        <button
                          type="button"
                          onClick={() => {
                            setIsAutoPlaying(false);
                            scrollRoadToStop(idx);
                          }}
                          style={{
                            top: isTopBend ? '22px' : '-138px'
                          }}
                          className={`-translate-x-1/2 absolute w-[198px] text-left rounded-xl p-2.5 border transition-all duration-300 ${
                            isSelected
                              ? 'bg-white dark:bg-gray-800 border-blue-500 dark:border-blue-400 shadow-lg ring-2 ring-blue-500/20 scale-[1.03]'
                              : 'bg-white/95 dark:bg-gray-800/90 border-gray-200/90 dark:border-gray-700 shadow-sm hover:border-blue-300 opacity-85 hover:opacity-100'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1.5 mb-1">
                            <span
                              className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                                isSelected || stop.current
                                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                                  : 'bg-blue-50 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300'
                              }`}
                            >
                              {stop.year}
                            </span>
                            <span className="text-[10px] font-semibold text-gray-500 dark:text-gray-400 truncate">
                              {stop.phase}
                            </span>
                          </div>
                          <div className="text-xs font-bold text-gray-900 dark:text-white line-clamp-1">
                            {stop.title}
                          </div>
                          <p className="text-[11px] text-gray-600 dark:text-gray-300 line-clamp-2 mt-0.5 leading-snug">
                            {stop.brief}
                          </p>
                        </button>
                      </div>
                    );
                  })}

                  {/* Future Stop Pin at End of Road */}
                  {stopCoords[displayedStops.length] && (
                    <div
                      className="absolute"
                      style={{
                        left: `${stopCoords[displayedStops.length].x}px`,
                        top: `${stopCoords[displayedStops.length].y}px`
                      }}
                    >
                      <div className="-translate-x-1/2 -translate-y-full w-8 h-8 rounded-full bg-white dark:bg-gray-800 border-2 border-dashed border-blue-400 text-blue-600 dark:text-blue-400 flex items-center justify-center text-xs font-bold shadow-sm">
                        +
                      </div>
                      <div
                        style={{
                          top: displayedStops.length % 2 === 0 ? '22px' : '-108px'
                        }}
                        className="-translate-x-1/2 absolute w-[176px] rounded-xl p-2.5 border border-dashed border-gray-300 dark:border-gray-600 bg-white/75 dark:bg-gray-800/60 text-left"
                      >
                        <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400">
                          NEXT CHAPTER
                        </span>
                        <p className="text-[11px] text-gray-600 dark:text-gray-300 mt-0.5 leading-snug">
                          Room for upcoming roles, AI QA &amp; future milestones
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Watchable Side Details Panel (fixed compact height matching the road) */}
            {activeStop && (
              <div className="lg:col-span-4 min-w-0 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-700 p-5 flex flex-col justify-between h-[252px] overflow-hidden shadow-sm">
                <div key={activeStop.stopNumber} className="animate-subtle-slide overflow-y-auto no-scrollbar pr-1">
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                      {activeStop.year}
                    </span>
                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300">
                      Stop {activeStop.stopNumber} • {activeStop.stage}
                    </span>
                  </div>

                  <div className="text-xs font-semibold text-blue-600 dark:text-blue-400 mb-1">
                    {activeStop.phase}
                  </div>
                  <h4 className="text-base font-bold text-gray-900 dark:text-white leading-snug mb-2">
                    {activeStop.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-3">
                    {activeStop.detail}
                  </p>
                </div>

                <div className="pt-3 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between gap-2 flex-shrink-0">
                  <div className="flex flex-wrap gap-1 min-w-0">
                    {activeStop.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded text-[11px] font-medium bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200/70 dark:border-gray-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-1 flex-shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setIsAutoPlaying(false);
                        scrollRoadToStop(Math.max(0, safeSelectedIdx - 1));
                      }}
                      disabled={safeSelectedIdx === 0}
                      aria-label="Previous stop"
                      className="p-1.5 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 disabled:opacity-40 hover:bg-blue-50 dark:hover:bg-blue-900/30"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setIsAutoPlaying(false);
                        scrollRoadToStop(Math.min(displayedStops.length - 1, safeSelectedIdx + 1));
                      }}
                      disabled={safeSelectedIdx >= displayedStops.length - 1}
                      aria-label="Next stop"
                      className="p-1.5 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 disabled:opacity-40 hover:bg-blue-50 dark:hover:bg-blue-900/30"
                    >
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Quick Year Jump Dots */}
          <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5">
            {displayedStops.map((stop, idx) => (
              <button
                key={stop.stopNumber}
                type="button"
                onClick={() => {
                  setIsAutoPlaying(false);
                  scrollRoadToStop(idx);
                }}
                className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all ${
                  idx === safeSelectedIdx
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-sm'
                    : 'bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-700 hover:border-blue-400'
                }`}
              >
                {stop.year}
              </button>
            ))}
          </div>
        </div>

        {/* Beyond the Screen Highlights */}
        <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-3xl p-8 text-white">
          <h3 className="text-xl font-bold text-center mb-6">Beyond the Screen</h3>
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-5">
              <div className="text-2xl mb-2">🎵</div>
              <p className="text-sm text-blue-50">Enjoy classical, cultural, and acoustic music</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-5">
              <div className="text-2xl mb-2">📸</div>
              <p className="text-sm text-blue-50">Love trekking and capturing mountain sunrises</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-5">
              <div className="text-2xl mb-2">🤾🏻‍♂️</div>
              <p className="text-sm text-blue-50">Always ready for outdoor team sports</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hobbies;