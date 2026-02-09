import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, Zap, Shield, CheckCircle2, Lock } from "lucide-react";
import { emcdcCaseStudy } from "./JsonData/EmbedeData";

const EmbedeDetail = () => {
  const { projectDetails, sections } = emcdcCaseStudy;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 50 }}
      className="min-h-screen bg-slate-950 text-slate-100 relative z-50 pt-20 pb-20 font-sans"
    >
      {/* --- STICKY HEADER --- */}
      <div className="fixed top-0 left-0 w-full bg-slate-950/90 backdrop-blur-xl border-b border-white/10 z-[60] py-3 md:py-4 px-4 md:px-6 flex items-center justify-between shadow-lg">
        <Link
          to="/"
          className="flex items-center gap-2 text-purple-400 hover:text-white transition-colors group"
        >
          <div className="p-2 rounded-full bg-white/5 group-hover:bg-white/10 transition-colors">
            <ArrowLeft className="w-4 h-4 md:w-5 md:h-5 group-hover:-translate-x-1 transition-transform" />
          </div>
          <span className="font-mono text-xs md:text-sm font-bold tracking-wide">
            BACK TO PROJECTS
          </span>
        </Link>
        <h2 className="text-xs md:text-sm font-bold text-slate-500 hidden sm:block uppercase tracking-widest border border-slate-800 px-3 py-1 rounded-full">
          {projectDetails.projectType}
        </h2>
      </div>

      <div className="max-w-5xl mx-auto px-4 md:px-6 mt-4 md:mt-8">
        {/* --- HERO SECTION --- */}
        <div className="mb-16 md:mb-24">
          <div className="flex flex-wrap gap-3 mb-6">
            <span className="px-3 py-1 rounded bg-purple-500/10 border border-purple-500/20 text-purple-400 text-[10px] md:text-xs font-mono font-bold uppercase tracking-wider">
              {projectDetails.role}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
            {projectDetails.title}
          </h1>

          <div className="flex flex-wrap gap-2 mb-10">
            {projectDetails.coreTechnologies.map((tech, index) => (
              <span
                key={index}
                className="px-3 py-1.5 bg-slate-900 border border-white/10 rounded-full text-[10px] md:text-xs text-slate-300 font-mono hover:border-purple-500/50 transition-colors cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Hero Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="w-full h-auto rounded-2xl md:rounded-3xl overflow-hidden border border-white/10 relative group shadow-2xl"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60 z-10 pointer-events-none" />
            <img
              src={projectDetails.heroImage}
              alt="Dashboard"
              className="w-full h-full object-cover min-h-[250px] md:min-h-[400px]"
            />
          </motion.div>
        </div>

        {/* --- DYNAMIC SECTIONS --- */}
        {/* Adjusted spacing for mobile vs desktop */}
        <div className="space-y-20 md:space-y-32">
          {sections.map((section, index) => (
            <div key={section.id} className="relative">
              {/* Section Header */}
              <div className="flex items-start md:items-center gap-4 mb-8 md:mb-10">
                <div className="w-12 h-12 md:w-16 md:h-16 shrink-0 rounded-xl md:rounded-2xl bg-slate-800 flex items-center justify-center border border-white/10 text-lg md:text-2xl font-bold text-purple-400 shadow-[0_0_20px_rgba(168,85,247,0.2)]">
                  0{index + 1}
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-white mt-2 md:mt-0 leading-tight">
                  {section.title}
                </h2>
              </div>

              {/* Content Description */}
              {section.content && (
                <p className="text-base md:text-xl text-slate-400 leading-relaxed max-w-3xl border-l-4 border-purple-500 pl-4 md:pl-6 mb-8 md:mb-12">
                  {section.content}
                </p>
              )}

              {/* Strategies Grid */}
              {section.strategies && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-12">
                  {section.strategies.map((item, idx) => (
                    <div
                      key={idx}
                      className="bg-slate-900 p-5 md:p-6 rounded-2xl border border-white/10 hover:border-purple-500/30 transition-colors hover:bg-slate-900/80"
                    >
                      <h4 className="text-base md:text-lg font-bold text-white mb-2 flex items-center gap-2">
                        <Zap className="w-4 h-4 text-purple-400 shrink-0" />{" "}
                        {item.name}
                      </h4>
                      <p className="text-slate-400 text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Features Grid */}
              {section.features && (
                <div className="space-y-8 md:space-y-12">
                  {section.features.map((feature, idx) => (
                    <div
                      key={idx}
                      className="bg-slate-900/50 rounded-2xl md:rounded-3xl border border-white/5 p-5 md:p-8"
                    >
                      <h3 className="text-xl md:text-2xl font-bold text-white mb-6">
                        {feature.name}
                      </h3>

                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
                        <div className="space-y-4 md:space-y-6 order-2 lg:order-1">
                          {/* Challenge */}
                          <div className="bg-red-500/5 border border-red-500/10 p-4 md:p-5 rounded-xl">
                            <h4 className="text-red-400 font-bold text-xs md:text-sm uppercase tracking-wider mb-2 flex items-center gap-2">
                              <Shield className="w-4 h-4" /> The Challenge
                            </h4>
                            <p className="text-slate-300 text-sm leading-relaxed">
                              {feature.requirement}
                            </p>
                          </div>

                          {/* Solution */}
                          <div className="bg-green-500/5 border border-green-500/10 p-4 md:p-5 rounded-xl">
                            <h4 className="text-green-400 font-bold text-xs md:text-sm uppercase tracking-wider mb-2 flex items-center gap-2">
                              <CheckCircle2 className="w-4 h-4" /> The Solution
                            </h4>
                            <p className="text-slate-300 text-sm leading-relaxed">
                              {feature.solution}
                            </p>
                          </div>
                        </div>

                        {/* Image */}
                        {feature.images?.[0] && (
                          <div className="rounded-xl overflow-hidden border border-white/10 shadow-lg order-1 lg:order-2">
                            <img
                              src={feature.images[0]}
                              alt="Feature"
                              className="w-full h-auto object-cover max-h-[300px] lg:max-h-full"
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Design Elements Section */}
              {section.designElements && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-12">
                  {section.designElements.map((el, idx) => (
                    <div
                      key={idx}
                      className="bg-slate-900 p-5 md:p-6 rounded-2xl border border-white/10 hover:border-blue-500/30 transition-colors"
                    >
                      <h4 className="text-base md:text-lg font-bold text-white mb-2 flex items-center gap-2">
                        <Zap className="w-4 h-4 text-blue-400 shrink-0" />{" "}
                        {el.component}
                      </h4>
                      <p className="text-slate-400 text-sm leading-relaxed">
                        {el.description}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Protocols Section */}
              {section.protocols && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-12">
                  {section.protocols.map((proto, idx) => (
                    <div
                      key={idx}
                      className="bg-slate-900 p-5 md:p-6 rounded-2xl border border-white/10 border-l-4 border-l-red-500/50 hover:border-red-500/30 transition-colors"
                    >
                      <h4 className="text-base md:text-lg font-bold text-white mb-2 flex items-center gap-2">
                        <Lock className="w-4 h-4 text-red-400 shrink-0" />{" "}
                        {proto.name}
                      </h4>
                      <p className="text-slate-400 text-sm leading-relaxed">
                        {proto.description}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Gallery Grid */}
              {section.images &&
                section.images.length > 0 &&
                !section.features && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mt-8 md:mt-12">
                    {section.images.map((img, i) => (
                      <div
                        key={i}
                        className="rounded-2xl overflow-hidden border border-white/10 group aspect-video"
                      >
                        <img
                          src={img}
                          alt="Gallery"
                          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    ))}
                  </div>
                )}
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default EmbedeDetail;
