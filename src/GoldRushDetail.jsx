import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Github,
  Layers,
  Server,
  Database,
  Shield,
  Code,
  ImageIcon,
  CheckCircle2,
} from "lucide-react";
import GoldRushData from "../src/JsonData/GoldRushData";

const GoldRushDetail = () => {
  const { project } = GoldRushData[0];
  const [selectedGalleryImg, setSelectedGalleryImg] = useState(
    project.gallery[0],
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 50 }}
      className="min-h-screen bg-slate-950 text-slate-100 relative z-50 pt-24 pb-20 font-sans"
    >
      {/* --- STICKY HEADER --- */}
      <div className="fixed top-0 left-0 w-full bg-slate-950/90 backdrop-blur-xl border-b border-white/10 z-[60] py-3 md:py-4 px-4 md:px-6 flex items-center justify-between shadow-lg">
        <Link
          to="/"
          className="flex items-center gap-2 text-red-400 hover:text-white transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 md:w-5 md:h-5 group-hover:-translate-x-1 transition-transform" />
          <span className="font-mono text-xs md:text-sm font-bold">BACK</span>
        </Link>
        <div className="flex gap-3 md:gap-4">
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-[10px] md:text-xs font-mono text-slate-400 hover:text-white transition-colors border border-white/10 px-3 py-1 rounded-full bg-white/5"
            >
              <Github className="w-3 h-3 md:w-4 md:h-4" />{" "}
              <span className="hidden xs:inline">SOURCE CODE</span>
            </a>
          )}
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 mt-4 md:mt-8">
        {/* --- HERO SECTION --- */}
        <div className="mb-12 text-center md:text-left">
          <div className="flex flex-wrap justify-center md:justify-start gap-3 mb-6">
            <span className="px-3 py-1 rounded bg-red-500/10 border border-red-500/20 text-red-400 text-[10px] md:text-xs font-mono font-bold uppercase tracking-wider">
              {project.category}
            </span>
            <span className="px-3 py-1 rounded bg-slate-800 border border-slate-700 text-slate-400 text-[10px] md:text-xs font-mono font-bold">
              {project.timeline}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
            {project.title}
          </h1>

          <p className="text-base md:text-xl text-slate-400 leading-relaxed max-w-3xl mx-auto md:mx-0 border-l-0 md:border-l-4 border-red-500 pl-0 md:pl-6 mb-10">
            {project.tagline}
          </p>

          {/* Hero Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="w-full h-auto aspect-video md:aspect-auto rounded-2xl md:rounded-3xl overflow-hidden border border-white/10 relative group shadow-2xl mb-12"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60 z-10" />
            <img
              src={project.thumbnail}
              alt="Project Main"
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Executive Summary Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-20 text-left">
            <div className="bg-slate-900/50 backdrop-blur-sm p-6 md:p-8 rounded-2xl md:rounded-3xl border border-white/10">
              <h3 className="text-lg md:text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Layers className="text-red-400 w-5 h-5" /> Executive Summary
              </h3>
              <p className="text-sm md:text-base text-slate-400 leading-relaxed mb-6">
                {project.overview.summary}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tech_stack.map((stack) =>
                  stack.technologies.map((t, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 bg-slate-800 text-slate-300 text-[10px] rounded border border-white/5 font-mono"
                    >
                      {t}
                    </span>
                  )),
                )}
              </div>
            </div>

            <div className="bg-slate-900/50 backdrop-blur-sm p-6 md:p-8 rounded-2xl md:rounded-3xl border border-white/10">
              <h3 className="text-lg md:text-xl font-bold text-white mb-4">
                Key Outcomes
              </h3>
              <ul className="space-y-3">
                {project.overview.key_metrics.map((metric, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-sm md:text-base text-slate-300"
                  >
                    <CheckCircle2 className="w-4 h-4 md:w-5 md:h-5 text-green-400 shrink-0 mt-0.5" />
                    {metric}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* --- CASE STUDIES (Challenges) --- */}
        <div className="space-y-16 md:space-y-24 mb-24">
          {project.challenges_and_solutions.map((item, index) => (
            <div key={item.id} className="relative">
              {/* Connector Line - Only on Desktop */}
              {index !== project.challenges_and_solutions.length - 1 && (
                <div className="absolute left-8 top-full h-24 w-0.5 bg-gradient-to-b from-red-500/30 to-transparent hidden lg:block"></div>
              )}

              <div className="flex items-center gap-4 mb-8">
                <div className="w-10 h-10 md:w-16 md:h-16 shrink-0 rounded-xl md:rounded-2xl bg-slate-800 flex items-center justify-center border border-white/10 text-lg md:text-2xl font-bold text-red-400 shadow-[0_0_20px_rgba(248,113,113,0.2)]">
                  0{index + 1}
                </div>
                <h3 className="text-xl md:text-3xl font-bold text-white leading-tight">
                  {item.title}
                </h3>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
                <div className="space-y-6 order-2 lg:order-1">
                  <div className="bg-red-500/5 border border-red-500/10 p-5 md:p-6 rounded-2xl">
                    <h4 className="text-red-400 font-bold mb-2 flex items-center gap-2 text-sm md:text-base">
                      <Shield className="w-4 h-4" /> The Challenge
                    </h4>
                    <p className="text-sm md:text-base text-slate-300 leading-relaxed">
                      {item.problem_description}
                    </p>
                  </div>

                  <div className="bg-green-500/5 border border-green-500/10 p-5 md:p-6 rounded-2xl">
                    <h4 className="text-green-400 font-bold mb-2 flex items-center gap-2 text-sm md:text-base">
                      <CheckCircle2 className="w-4 h-4" /> The Solution
                    </h4>
                    <p className="text-sm md:text-base text-slate-300 font-medium mb-3">
                      {item.solution_mechanism}
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-slate-400 pl-2 text-xs md:text-sm">
                      {item.technical_details.map((d, i) => (
                        <li key={i}>{d}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Image */}
                <div className="rounded-2xl overflow-hidden border border-white/10 bg-black shadow-lg order-1 lg:order-2">
                  <img
                    src={item.image}
                    alt="Challenge Visual"
                    className="w-full h-auto object-contain max-h-[300px] md:max-h-none"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* --- ARCHITECTURE GRID --- */}
        <div className="mb-24">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-10 flex items-center gap-3 justify-center md:justify-start">
            <Server className="w-6 h-6 md:w-8 md:h-8 text-red-400" /> System
            Architecture
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {project.architecture_highlights.map((highlight, idx) => (
              <div
                key={idx}
                className="bg-slate-900/50 p-6 rounded-2xl border border-white/10 hover:border-red-500/30 transition-all hover:-translate-y-1"
              >
                <Database className="w-6 h-6 text-red-400 mb-4" />
                <h4 className="text-white font-bold mb-2 text-base md:text-lg">
                  {highlight.title}
                </h4>
                <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
                  {highlight.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* --- CODE SNIPPETS --- */}
        <div className="mb-24">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-10 flex items-center gap-3 justify-center md:justify-start">
            <Code className="w-6 h-6 md:w-8 md:h-8 text-slate-400" /> Core Logic
          </h3>
          <div className="grid gap-6">
            {project.code_snippets.map((snippet, idx) => (
              <div
                key={idx}
                className="rounded-xl overflow-hidden border border-white/10 bg-[#0d1117]"
              >
                <div className="bg-slate-800/50 px-4 py-2 border-b border-white/5 flex justify-between">
                  <span className="text-[10px] md:text-xs font-mono text-slate-400">
                    {snippet.title}
                  </span>
                  <span className="text-[10px] md:text-xs text-slate-500 uppercase">
                    JS
                  </span>
                </div>
                <div className="p-4 overflow-x-auto scrollbar-thin scrollbar-thumb-slate-700">
                  <pre className="text-xs md:text-sm font-mono text-slate-300 leading-relaxed">
                    <code>{snippet.code}</code>
                  </pre>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* --- GALLERY --- */}
        <div className="mb-12">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-8 flex items-center gap-3 justify-center md:justify-start">
            <ImageIcon className="w-6 h-6 md:w-8 md:h-8 text-slate-400" />{" "}
            Project Gallery
          </h3>

          <div className="w-full aspect-[4/3] md:aspect-video bg-black border border-white/10 rounded-2xl overflow-hidden mb-4 shadow-inner">
            <img
              src={selectedGalleryImg}
              alt="Selected Gallery"
              className="w-full h-full object-contain p-2"
            />
          </div>

          <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-red-900/50">
            {project.gallery.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedGalleryImg(img)}
                className={`w-16 h-16 md:w-24 md:h-24 flex-shrink-0 rounded-lg md:rounded-xl overflow-hidden border-2 transition-all ${
                  selectedGalleryImg === img
                    ? "border-red-500 opacity-100 scale-95"
                    : "border-transparent opacity-40 hover:opacity-100"
                }`}
              >
                <img
                  src={img}
                  alt="Thumbnail"
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="text-center pt-12 border-t border-white/5">
          <p className="text-xs md:text-sm text-slate-500 italic px-4">
            "{project.outcome.impact}"
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default GoldRushDetail;
