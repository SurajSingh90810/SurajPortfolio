import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle2,
  Shield,
  Cpu,
  Zap,
  ImageIcon,
} from "lucide-react";

import { matrixGoldProject } from "../src/JsonData/MatrixGoldData";

const MatrixGoldDetail = () => {
  const project = matrixGoldProject;

  if (!project) return null;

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
          className="flex items-center gap-2 text-green-400 hover:text-white transition-colors group"
        >
          <div className="p-2 rounded-full bg-white/5 group-hover:bg-white/10 transition-colors">
            <ArrowLeft className="w-4 h-4 md:w-5 md:h-5 group-hover:-translate-x-1 transition-transform" />
          </div>
          <span className="font-mono text-xs md:text-sm font-bold tracking-wide">
            BACK TO PROJECTS
          </span>
        </Link>
        <h2 className="text-xs md:text-sm font-bold text-slate-500 hidden sm:block uppercase tracking-widest border border-slate-800 px-3 py-1 rounded-full">
          Project Case Study
        </h2>
      </div>

      <div className="max-w-5xl mx-auto px-4 md:px-6 mt-4 md:mt-8">
        {/* --- HERO SECTION --- */}
        <div className="mb-12 md:mb-16">
          <div className="inline-block px-3 py-1 mb-4 rounded bg-green-500/10 border border-green-500/20 text-green-400 text-[10px] md:text-xs font-mono font-bold uppercase tracking-wider">
            {project.role}
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
            {project.project_title}
          </h1>

          <p className="text-base md:text-xl text-slate-400 leading-relaxed max-w-3xl border-l-4 border-green-500 pl-4 md:pl-6 mb-8 md:mb-10">
            {project.project_overview}
          </p>

          {/* Hero Image */}
          {project.thumbnail && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="w-full h-auto aspect-video md:h-[500px] rounded-2xl md:rounded-3xl overflow-hidden border border-white/10 relative group shadow-2xl"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60 z-10 pointer-events-none" />
              <img
                src={project.thumbnail}
                alt="Project Main Thumbnail"
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute bottom-4 left-4 md:bottom-6 md:left-6 z-20 flex items-center gap-2 text-white/80 text-xs md:text-sm font-mono bg-slate-950/50 backdrop-blur px-3 py-1 rounded-full border border-white/10">
                <ImageIcon className="w-3 h-3 md:w-4 md:h-4" />
                Project Preview
              </div>
            </motion.div>
          )}
        </div>

        {/* --- KEY ACHIEVEMENTS GRID --- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 mb-16 md:mb-20">
          {project.key_achievements?.map((achievement, idx) => (
            <div
              key={idx}
              className="p-5 md:p-6 rounded-2xl bg-slate-900 border border-white/10 hover:border-green-500/30 transition-colors flex flex-col items-start"
            >
              <Zap className="w-6 h-6 md:w-8 md:h-8 text-yellow-400 mb-3 md:mb-4" />
              <p className="text-sm md:text-base text-slate-300 font-medium leading-snug">
                {achievement}
              </p>
            </div>
          ))}
        </div>

        {/* --- CASE STUDIES SECTION --- */}
        <div className="space-y-16 md:space-y-24">
          {project.case_studies?.map((study, index) => (
            <motion.div
              key={study.id || index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              {/* Decorative Connector Line (Desktop Only) */}
              {index !== project.case_studies.length - 1 && (
                <div className="absolute left-8 top-full h-24 w-0.5 bg-gradient-to-b from-green-500/30 to-transparent hidden lg:block"></div>
              )}

              <div className="flex items-center gap-4 mb-6 md:mb-8">
                <div className="w-12 h-12 md:w-16 md:h-16 shrink-0 rounded-xl md:rounded-2xl bg-slate-800 flex items-center justify-center border border-white/10 text-xl md:text-2xl font-bold text-green-400 shadow-[0_0_20px_rgba(34,197,94,0.2)]">
                  0{index + 1}
                </div>
                <h3 className="text-xl md:text-3xl font-bold text-white leading-tight">
                  {study.title}
                </h3>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
                <div className="space-y-6 md:space-y-8">
                  {/* Challenge Box */}
                  <div className="bg-red-500/5 border border-red-500/20 p-5 md:p-6 rounded-2xl">
                    <h4 className="text-red-400 font-bold mb-2 flex items-center gap-2 text-sm md:text-base uppercase tracking-wide">
                      <Shield className="w-4 h-4 md:w-5 md:h-5" /> The Challenge
                    </h4>
                    <p className="text-sm md:text-base text-slate-300 leading-relaxed">
                      {study.challenge}
                    </p>
                  </div>

                  {/* Solution Box */}
                  <div className="bg-green-500/5 border border-green-500/20 p-5 md:p-6 rounded-2xl">
                    <h4 className="text-green-400 font-bold mb-4 flex items-center gap-2 text-sm md:text-base uppercase tracking-wide">
                      <CheckCircle2 className="w-4 h-4 md:w-5 md:h-5" /> The
                      Solution
                    </h4>

                    {Array.isArray(study.solution) ? (
                      <ul className="space-y-3">
                        {study.solution.map((sol, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-3 text-slate-300 text-sm md:text-base"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-green-500 mt-2 shrink-0" />
                            {sol}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <div className="space-y-4">
                        {study.problem_solving?.map((ps, i) => (
                          <div key={i} className="mb-4 last:mb-0">
                            <strong className="text-white block mb-1 text-sm md:text-base">
                              {ps.method}
                            </strong>
                            <p className="text-slate-400 text-xs md:text-sm leading-relaxed">
                              {ps.description}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Tech Stack Tags */}
                  <div className="flex flex-wrap gap-2">
                    {study.technical_stack?.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-slate-800 rounded-full text-[10px] md:text-xs font-mono text-blue-300 border border-blue-500/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* --- VISUAL ASSETS AREA --- */}
                <div className="space-y-6">
                  {study.visual_assets?.map((img, i) => (
                    <div
                      key={i}
                      className="rounded-2xl overflow-hidden border border-white/10 bg-slate-900 group relative shadow-lg"
                    >
                      <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent transition-colors duration-300 z-10 pointer-events-none" />
                      <img
                        src={img}
                        alt={`Case Study Asset ${i}`}
                        className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700"
                        onError={(e) => {
                          e.target.src =
                            "https://via.placeholder.com/600x400?text=Image+Not+Found";
                        }}
                      />
                      <div className="absolute bottom-3 right-3 md:bottom-4 md:right-4 z-20 bg-slate-950/80 px-2 py-1 md:px-3 rounded-lg text-[10px] md:text-xs text-white backdrop-blur border border-white/10">
                        Figure {index + 1}.{i + 1}
                      </div>
                    </div>
                  ))}

                  {/* Fallback if no images */}
                  {(!study.visual_assets ||
                    study.visual_assets.length === 0) && (
                    <div className="h-48 md:h-64 rounded-2xl border border-white/5 bg-slate-900/50 flex flex-col items-center justify-center text-slate-600">
                      <ImageIcon className="w-8 h-8 md:w-10 md:h-10 mb-2 opacity-50" />
                      <span className="text-xs md:text-sm">
                        No visual assets available
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* --- PROBLEM SOLVING HIGHLIGHTS --- */}
        <div className="mt-20 md:mt-32 mb-16 md:mb-20">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-8 md:mb-10 flex items-center gap-3">
            <Cpu className="w-6 h-6 md:w-8 md:h-8 text-purple-400" /> Technical
            Deep Dives
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {project.problem_solving_highlights?.map((highlight, index) => (
              <div
                key={index}
                className="bg-slate-900/50 p-6 md:p-8 rounded-2xl md:rounded-3xl border border-white/5 relative overflow-hidden group hover:border-purple-500/30 transition-colors"
              >
                <div className="absolute top-0 right-0 w-24 h-24 md:w-32 md:h-32 bg-purple-500/10 rounded-full blur-[40px] md:blur-[50px]" />

                <h4 className="text-lg md:text-xl font-bold text-white mb-4 pr-4">
                  {highlight.problem}
                </h4>

                <div className="space-y-4 text-xs md:text-sm">
                  <div>
                    <span className="text-red-400 font-mono text-[10px] md:text-xs uppercase font-bold tracking-wider block mb-1">
                      Situation
                    </span>
                    <p className="text-slate-400">{highlight.situation}</p>
                  </div>
                  <div>
                    <span className="text-blue-400 font-mono text-[10px] md:text-xs uppercase font-bold tracking-wider block mb-1">
                      Action
                    </span>
                    <p className="text-slate-400">{highlight.action}</p>
                  </div>
                  <div>
                    <span className="text-green-400 font-mono text-[10px] md:text-xs uppercase font-bold tracking-wider block mb-1">
                      Result
                    </span>
                    <p className="text-slate-300">{highlight.result}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default MatrixGoldDetail;
