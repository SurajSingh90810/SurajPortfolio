import React, { useState, useEffect, useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  AnimatePresence,
  useInView,
} from "framer-motion";
import { useNavigate } from "react-router-dom";
import { VscVscode } from "react-icons/vsc";

// --- ASSETS (Keep your existing imports) ---
import school1 from "../src/assets/school1.png";
import mtg1 from "../src/assets/mtg 1.jpg";
import gtu from "../src/assets/gtu.png";
import infychain from "../src/assets/infychain.png";
import pwCert from "../src/assets/pw.jpeg";
import isanCert from "../src/assets/isan.png";
import redWhiteCert from "../src/assets/redwhite.jpeg";
import beetonz from "../src/assets/beetonz.png";
import suraj from "../src/assets/suraj_singh.png";
import gold2 from "../src/assets/gold2.jpg";
import embede1 from "../src/assets/embede1.png";

// --- ICONS ---
import {
  ExternalLink,
  Code2,
  Database,
  Cpu,
  Server,
  Hash,
  Zap,
  CheckCircle2,
  ArrowRight,
  Terminal,
  Wrench,
  Send,
  MapPin,
  ArrowUp,
  MessageSquare,
  Mail,
  Maximize2,
  Briefcase,
  LayoutGrid,
  Globe,
  Award,
  Users,
  User,
  Phone,
  Coffee,
  MessageCircle,
} from "lucide-react";

import {
  SiReact,
  SiTypescript,
  SiJavascript,
  SiPython,
  SiRust,
  SiDocker,
  SiNextdotjs,
  SiTailwindcss,
  SiMongodb,
  SiPostgresql,
  SiGit,
  SiNodedotjs,
  SiFramer,
  SiExpress,
  SiRedux,
  SiHtml5,
  SiCss3,
  SiLinkedin,
  SiX,
  SiGraphql,
  SiFirebase,
  SiMysql,
  SiPostman,
  SiFigma,
  SiVercel,
  SiGithub,
  SiPhp,
  SiNetlify,
  SiPhpmyadmin,
  SiBootstrap,
  SiAndroidstudio,
  SiShopify,
  SiWordpress,
  SiSupabase,
  SiSolidity,
  SiWhatsapp,
} from "react-icons/si";

// --- DATA: EXPANDED PROJECTS (10+) ---
const allProjects = [
  {
    id: "matrix-gold",
    title: "Matrix Gold",
    category: "Web3",
    desc: "A decentralized 2x3 matrix platform acting as Lead Backend & Web3 Architect. Features smart contract integration on BSC.",
    tech: ["Node.js", "Web3.js", "MongoDB", "React"],
    thumbnail: mtg1,
    route: "/matrix-gold",
  },
  {
    id: "gold-rush",
    title: "Gold Rush Game",
    category: "Web3",
    desc: "Blockchain-based P2E game allowing users to mine assets. Integrated ERC-20 tokens and real-time gameplay logic.",
    tech: ["Node.js", "Express", "MongoDB", "Web3"],
    thumbnail: gold2,
    route: "/gold-rush",
  },
  {
    id: "embede",
    title: "EMCDC Platform",
    category: "MERN",
    desc: "High-performance dApp managing multi-tiered compensation plans and crypto-asset staking with real-time analytics.",
    tech: ["MERN Stack", "Web3.js", "Tailwind CSS"],
    thumbnail: embede1,
    route: "/embede",
  },
];

// --- HELPER COMPONENTS ---

const Logo3D = () => {
  const rays = [...Array(16)];
  return (
    <div className="relative flex items-center gap-5 cursor-pointer select-none group">
      <style>
        {`@import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@700&display=swap');`}
      </style>
      <motion.div
        className="relative w-12 h-12 md:w-16 md:h-16 flex items-center justify-center"
        initial={{ rotate: 0 }}
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      >
        <div className="absolute inset-0 bg-yellow-500/20 blur-xl rounded-full" />
        <svg
          viewBox="0 0 200 200"
          className="w-full h-full drop-shadow-[0_4px_6px_rgba(0,0,0,0.6)]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <filter id="goldTexture" x="0%" y="0%" width="100%" height="100%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.15"
                numOctaves="3"
                result="noise"
              />
              <feDiffuseLighting
                in="noise"
                lightingColor="#fff"
                surfaceScale="2"
                result="diffLight"
              >
                <feDistantLight azimuth="45" elevation="60" />
              </feDiffuseLighting>
              <feComposite
                operator="in"
                in="diffLight"
                in2="SourceGraphic"
                result="textured"
              />
              <feComposite
                operator="arithmetic"
                k1="1"
                k2="0"
                k3="0"
                k4="0"
                in="textured"
                in2="SourceGraphic"
                result="final"
              />
            </filter>
            <linearGradient id="rayGradient" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#b8860b" />
              <stop offset="50%" stopColor="#ffd700" />
              <stop offset="100%" stopColor="#ffec8b" />
            </linearGradient>
            <radialGradient
              id="sunCenterGrad"
              cx="50%"
              cy="50%"
              r="50%"
              fx="30%"
              fy="30%"
            >
              <stop offset="0%" stopColor="#fffacd" />
              <stop offset="40%" stopColor="#ffd700" />
              <stop offset="100%" stopColor="#b8860b" />
            </radialGradient>
          </defs>
          <g filter="url(#goldTexture)">
            <g transform="translate(100, 100)">
              {rays.map((_, i) => {
                const rotation = i * (360 / 16);
                const isOdd = i % 2 !== 0;
                const rayPath = isOdd
                  ? "M-4,0 Q-8,-30 0,-95 Q8,-30 4,0"
                  : "M-5,0 Q-8,-25 0,-70 Q8,-25 5,0";
                return (
                  <path
                    key={i}
                    d={rayPath}
                    fill="url(#rayGradient)"
                    stroke="#8B4513"
                    strokeWidth="0.5"
                    transform={`rotate(${rotation})`}
                  />
                );
              })}
            </g>
            <circle
              cx="100"
              cy="100"
              r="38"
              fill="url(#sunCenterGrad)"
              stroke="#b8860b"
              strokeWidth="2"
            />
            <circle
              cx="100"
              cy="100"
              r="40"
              fill="none"
              stroke="#daa520"
              strokeWidth="3"
            />
          </g>
        </svg>
      </motion.div>

      <div className="flex flex-col justify-center">
        <h1
          className="text-2xl md:text-3xl font-bold tracking-normal leading-none relative pt-1"
          style={{ fontFamily: "'Dancing Script', cursive" }}
        >
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-600 via-yellow-300 to-yellow-600 bg-300% animate-gradient drop-shadow-sm">
            Suraj Singh
          </span>
        </h1>
      </div>
    </div>
  );
};

const GlitchText = ({ text, className = "" }) => {
  return (
    <span
      className={`inline-flex whitespace-nowrap cursor-default ${className}`}
    >
      {text.split("").map((char, i) => (
        <motion.span
          key={i}
          whileHover={{
            x: [0, -2, 2, -2, 2, 0],
            y: [0, 1, -1, 1, -1, 0],
            color: ["#ffffff", "#a3e635", "#facc15", "#ffffff"],
            scale: 1.1,
          }}
          transition={{
            duration: 0.4,
            ease: "easeInOut",
            repeat: Infinity,
            repeatType: "reverse",
          }}
          className="inline-block"
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </span>
  );
};

const TiltCard = ({ children, className }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = ({ currentTarget, clientX, clientY }) => {
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left - width / 2);
    mouseY.set(clientY - top - height / 2);
  };

  const rotationX = useTransform(mouseY, [-200, 200], [5, -5]);
  const rotationY = useTransform(mouseX, [-200, 200], [-5, 5]);

  return (
    <motion.div
      className={`relative overflow-hidden ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        mouseX.set(0);
        mouseY.set(0);
      }}
      style={{
        transformStyle: "preserve-3d",
        rotateX: useSpring(rotationX, { stiffness: 100, damping: 20 }),
        rotateY: useSpring(rotationY, { stiffness: 100, damping: 20 }),
      }}
    >
      {children}
    </motion.div>
  );
};

const HeroBackground = () => {
  const [particles, setParticles] = useState([]);
  const floatingIcons = [
    { Icon: SiReact, color: "#61DAFB", delay: 0, x: 10, y: 20, size: 45 },
    { Icon: SiTypescript, color: "#3178C6", delay: 2, x: 85, y: 15, size: 40 },
    { Icon: SiJavascript, color: "#F7DF1E", delay: 4, x: 20, y: 80, size: 42 },
    { Icon: SiPython, color: "#3776AB", delay: 1, x: 70, y: 70, size: 44 },
    { Icon: SiNextdotjs, color: "#FFFFFF", delay: 3, x: 40, y: 40, size: 40 },
    {
      Icon: SiTailwindcss,
      color: "#06B6D4",
      delay: 5,
      x: 90,
      y: 30,
      size: 38,
    },
    { Icon: SiDocker, color: "#2496ED", delay: 0.5, x: 15, y: 60, size: 46 },
    { Icon: SiRust, color: "#DEA584", delay: 2.5, x: 60, y: 85, size: 35 },
    {
      Icon: SiPostgresql,
      color: "#4169E1",
      delay: 1.5,
      x: 80,
      y: 55,
      size: 40,
    },
    { Icon: SiGit, color: "#F05032", delay: 3.5, x: 30, y: 25, size: 36 },
  ];

  useEffect(() => {
    const generateParticles = () => {
      const newParticles = Array.from({ length: 25 }).map((_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        content: [
          "const",
          "let",
          "fn",
          "() =>",
          "{}",
          "</>",
          "&&",
          "||",
          "import",
          "return",
        ][Math.floor(Math.random() * 10)],
        duration: Math.random() * 15 + 10,
        delay: Math.random() * 5,
        scale: Math.random() * 0.5 + 0.5,
      }));
      setParticles(newParticles);
    };
    generateParticles();
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none bg-slate-950 z-0">
      <motion.div
        className="absolute inset-[-50%] opacity-20"
        style={{
          background:
            "conic-gradient(from 0deg at 50% 50%, #020617 0deg, #0ea5e9 60deg, #020617 120deg, #4f46e5 180deg, #020617 240deg, #0ea5e9 300deg, #020617 360deg)",
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      />
      <div className="absolute inset-0 backdrop-blur-[80px]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0ea5e915_1px,transparent_1px),linear-gradient(to_bottom,#0ea5e915_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_60%,transparent_100%)]"></div>
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute font-mono font-bold text-sm select-none"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            color: Math.random() > 0.5 ? "#22d3ee" : "#3b82f6",
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: [0, 0.4, 0], y: -100, rotate: [0, 10, -10, 0] }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "linear",
          }}
        >
          {p.content}
        </motion.div>
      ))}
      <div className="absolute inset-0 overflow-hidden">
        {floatingIcons.map((item, i) => (
          <motion.div
            key={`icon-${i}`}
            className="absolute flex items-center justify-center"
            style={{ left: `${item.x}%`, top: `${item.y}%` }}
            animate={{
              y: [0, -30, 0],
              x: [0, 15, 0],
              rotate: [0, 5, -5, 0],
              opacity: [0.1, 0.3, 0.1],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: Math.random() * 5 + 8,
              repeat: Infinity,
              ease: "easeInOut",
              delay: item.delay,
            }}
          >
            <item.Icon
              size={item.size}
              style={{
                color: item.color,
                filter: `drop-shadow(0 0 10px ${item.color}40)`,
              }}
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const SectionTitle = ({ title, subtitle }) => (
  <div className="text-center mb-16 px-4">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="inline-flex items-center gap-2 bg-green-500/10 text-green-400 px-4 py-1.5 rounded-full text-sm font-medium mb-4 border border-green-500/20"
    >
      <Zap className="w-4 h-4" /> {subtitle}
    </motion.div>
    <motion.h2
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      viewport={{ once: true }}
      className="text-3xl md:text-5xl font-bold text-white tracking-tight"
    >
      {title}
    </motion.h2>
  </div>
);

const NeonInput = ({
  label,
  type = "text",
  placeholder,
  isTextArea = false,
  icon: Icon,
}) => {
  return (
    <div className="relative group mb-6">
      <div className="absolute top-3 left-0 text-slate-500 group-hover:text-green-400 transition-colors duration-300">
        {Icon && <Icon size={18} />}
      </div>
      {isTextArea ? (
        <textarea
          rows="4"
          className="peer block w-full border-0 bg-transparent py-2.5 pl-8 text-slate-200 placeholder:text-slate-600 focus:ring-0 sm:text-sm sm:leading-6 resize-none transition-all"
          placeholder={placeholder}
        />
      ) : (
        <input
          type={type}
          className="peer block w-full border-0 bg-transparent py-2.5 pl-8 text-slate-200 placeholder:text-slate-600 focus:ring-0 sm:text-sm sm:leading-6 transition-all"
          placeholder={placeholder}
        />
      )}
      <div className="absolute bottom-0 left-0 h-[1px] w-full bg-slate-700" />
      <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-green-400 to-yellow-400 transition-all duration-500 ease-out group-hover:w-full peer-focus:w-full" />
    </div>
  );
};

const NavLink = ({ href, label, onClick }) => {
  return (
    <a
      href={href}
      onClick={onClick}
      className="relative group flex items-center justify-center px-4 py-2 overflow-hidden"
    >
      <span className="absolute inset-0 w-full h-full bg-green-500/10 transform -skew-x-12 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-sm" />
      <span className="absolute top-0 left-0 w-full h-[1px] bg-green-400/50 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 delay-100" />
      <span className="absolute bottom-0 right-0 w-full h-[1px] bg-green-400/50 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 delay-100" />
      <span className="relative z-10 flex items-center gap-1">
        <span className="text-green-400 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 font-mono font-bold text-xs">
          &lt;
        </span>
        <span className="text-sm font-semibold text-slate-400 group-hover:text-white transition-colors duration-300 tracking-wide">
          {label}
        </span>
        <span className="text-green-400 opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 font-mono font-bold text-xs">
          /&gt;
        </span>
      </span>
    </a>
  );
};

const Portfolio = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;
      setIsScrolled(currentScroll > 50);
      setShowBackToTop(currentScroll > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const experience = [
    {
      company: "Infychain Tech Solution Pvt. Ltd.",
      role: "Full Stack Developer",
      period: "Sep 2024 - Present",
      desc: "Architecting scalable blockchain-integrated MLM platforms. Responsible for end-to-end development, secure Web3 wallet integration, and complex backend logic for real-time commission tracking.",
      type: "Full-time",
      logo: infychain,
    },
    {
      company: "Beetonz Infotech",
      role: "Android Developer",
      period: "Jan 2024 - Jul 2024",
      desc: "Developed high-performance native Android applications using Kotlin/Java. Implemented MVVM architecture, integrated RESTful APIs, and optimized UI/UX components.",
      type: "Full-time",
      logo: beetonz,
    },
  ];

  const education = [
    {
      id: 1,
      level: "Bachelor of Engineering",
      stream: "Computer Science and Engineering",
      school: "S.N. Patel Institute of Technology & Research Centre",
      board: "GTU",
      score: "8.40 CGPA",
      year: "2021-2025",
      logo: gtu,
    },
    {
      id: 2,
      level: "Class 12 (HSC)",
      stream: "Science Stream",
      school: "Mrs. Shirin (Zubeda) Dr. Moosaji Lockhat Academy",
      board: "G.S.H.S.E.B",
      score: "70%",
      year: "2021",
      logo: school1,
    },
    {
      id: 3,
      level: "Class 10 (SSC)",
      stream: "General",
      school: "Dr. A.M. Moolla High School",
      board: "G.S.H.S.E.B",
      score: "78%",
      year: "2019",
      logo: school1,
    },
  ];

  const certifications = [
    {
      name: "Back-End Development",
      provider: "Red & White Multimedia",
      date: "Sep 2025",
      desc: "Demonstrating proficiency in server-side technologies.",
      image: redWhiteCert,
      verificationLink:
        "https://admin.skillindiadigital.gov.in/documentverificationbyQR?content=P0NhbmRpZGF0ZSBOYW1lID0gU1VSQUogS1VNQVIgU0lOR0gmJkNhbmRpZGF0ZSBJZCA9IENBTl8zNjU4NzE1NCYmVFAgSWQgPSBUUDE1MDQ3MyYmVEMgTmFtZSA9IEhITiBFRFVDQVRJT04gLSBSVzMmJkJhdGNoSWQgPSAzMjY3ODU5JiZEb2N1bWVudCBJRCA9IFJMUUlUM0FFSkhWNldKREwmJlRDIEFkZHJlc3MgPSAzMDQtMzExJiZST1lBTCBBUkNBREUmJk9QUC4gREVFUEtBTUFMIE1VTFRJUExFWCYmVkFSQUNISEEgUk9BRCYmU0FSVEhBTkEgSkFLQVROQUtBJiZTVVJBVC0zOTUwMDYmJkdVSkFSQVQgKElORElBKS4tMzk1MDA2LiYmRG9jdW1lbnQgPSBjZXJ0aWZpY2F0ZSYmSXNzdWFuY2UgRGF0ZSA9IDEwLzA5LzIwMjU%3D",
    },
    {
      name: "Full Stack Development",
      provider: "Physics Wallah",
      date: "Jan 2025",
      desc: "Completed the Full Stack Development May'24 program.",
      image: pwCert,
      verificationLink:
        "https://pwskills.com/learn/certificate/1f448c8f-19e3-42d1-8b44-4dbb1db7f5ae/",
    },
    {
      name: "Web Development Internship",
      provider: "iSAN Data Systems",
      date: "Aug 2023",
      desc: "Successfully completed internship.",
      image: isanCert,
      verificationLink: isanCert,
    },
  ];

  const skills = [
    {
      category: "Frontend",
      icon: <Code2 className="w-6 h-6" />,
      items: [
        { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
        { name: "CSS3", icon: SiCss3, color: "#1572B6" },
        { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
        { name: "React", icon: SiReact, color: "#61DAFB" },
        { name: "Next.js", icon: SiNextdotjs, color: "#FFFFFF" },
        { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
        { name: "Tailwind", icon: SiTailwindcss, color: "#06B6D4" },
        { name: "Bootstrap", icon: SiBootstrap, color: "#7952B3" },
        { name: "Redux", icon: SiRedux, color: "#764ABC" },
      ],
    },
    {
      category: "Backend",
      icon: <Server className="w-6 h-6" />,
      items: [
        { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
        { name: "Express", icon: SiExpress, color: "#FFFFFF" },
        { name: "Python", icon: SiPython, color: "#3776AB" },
        { name: "GraphQL", icon: SiGraphql, color: "#E10098" },
      ],
    },
    {
      category: "Database",
      icon: <Database className="w-6 h-6" />,
      items: [
        { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
        { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
        { name: "MySQL", icon: SiMysql, color: "#4479A1" },
        { name: "Firebase", icon: SiFirebase, color: "#FFCA28" },
      ],
    },
    {
      category: "Tools",
      icon: <Wrench className="w-6 h-6" />,
      items: [
        { name: "Git", icon: SiGit, color: "#F05032" },
        { name: "Postman", icon: SiPostman, color: "#FF6C37" },
        { name: "Figma", icon: SiFigma, color: "#F24E1E" },
        { name: "Vs Code", icon: VscVscode, color: "#008cff" },
      ],
    },
  ];

  const menuItems = [
    "About",
    "Skills",
    "Experience",
    "Projects",
    "Education",
    "Certifications",
    "Contact",
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-green-500/30 overflow-x-hidden relative">
      <HeroBackground />

      {/* --- NAVBAR --- */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed w-full z-50 top-0 left-0 transition-all duration-500 ${
          isScrolled
            ? "bg-slate-950/80 backdrop-blur-xl border-b border-green-500/10 shadow-[0_4px_30px_-10px_rgba(0,0,0,0.5)] py-2"
            : "bg-transparent border-b border-transparent py-4"
        }`}
      >
        <div
          className={`absolute bottom-0 left-0 h-[1px] bg-gradient-to-r from-transparent via-green-400 to-transparent w-full transition-opacity duration-500 ${
            isScrolled ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="absolute top-0 left-0 h-full w-20 bg-green-300 blur-[5px] animate-[shimmer_3s_infinite_linear]" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="shrink-0 flex items-center relative z-20">
              <Logo3D />
            </div>
            <div className="hidden lg:flex items-center space-x-1 bg-slate-900/40 p-1 rounded-full border border-white/5 backdrop-blur-sm">
              {menuItems.map((item) => (
                <NavLink
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  label={item}
                />
              ))}
            </div>
            <div className="flex items-center gap-4 lg:hidden relative z-50">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="relative p-2 text-green-400 hover:text-white transition-colors focus:outline-none"
              >
                <div className="space-y-1.5 w-6">
                  <span
                    className={`block w-full h-0.5 bg-current transition-transform ${
                      isMenuOpen ? "rotate-45 translate-y-2" : ""
                    }`}
                  ></span>
                  <span
                    className={`block w-full h-0.5 bg-current transition-opacity ${
                      isMenuOpen ? "opacity-0" : ""
                    }`}
                  ></span>
                  <span
                    className={`block w-full h-0.5 bg-current transition-transform ${
                      isMenuOpen ? "-rotate-45 -translate-y-2" : ""
                    }`}
                  ></span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-green-400 via-yellow-400 to-green-400 origin-left z-[60]"
        style={{ scaleX }}
      />

      {/* --- MOBILE MENU --- */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "100vh" }}
            exit={{ opacity: 0, height: 0 }}
            // Changed: Fixed inset-0 covers entire screen, z-40 sits behind navbar (z-50), pt-24 pushes content down
            className="fixed inset-0 z-40 bg-slate-950/98 backdrop-blur-2xl border-b border-green-500/20 overflow-hidden shadow-2xl pt-24"
          >
            <div className="px-6 py-8 space-y-4 relative z-10 flex flex-col h-full overflow-y-auto">
              {menuItems.map((item, i) => (
                <motion.a
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-6 py-4 rounded-xl border border-white/5 hover:border-green-500/30 hover:bg-green-500/10 text-slate-400 hover:text-green-400 font-medium transition-all flex items-center justify-between group"
                >
                  <span className="tracking-wide text-lg">{item}</span>
                  <ArrowRight className="w-5 h-5 text-green-500 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- HERO SECTION --- */}
      <section
        id="hero"
        className="relative min-h-screen flex items-center justify-center pt-24 lg:pt-20 overflow-hidden z-10"
      >
        <div className="max-w-7xl mx-auto px-4 flex flex-col lg:grid lg:grid-cols-2 gap-12 items-center relative w-full text-center lg:text-left">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative z-20 order-1"
          >
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="text-3xl md:text-5xl lg:text-6xl font-extrabold mb-6 tracking-tight leading-tight"
            >
              <div className="block mb-1 text-slate-200">
                <GlitchText text="Building" />
              </div>
              <div className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-yellow-400 to-amber-500 animate-gradient bg-300% drop-shadow-sm">
                <GlitchText text="Digital" className="mr-3" />
                <GlitchText text="Realities" />
              </div>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-sm md:text-lg text-slate-400 mb-8 leading-relaxed max-w-lg mx-auto lg:mx-0 pl-0 lg:pl-5 border-l-0 lg:border-l-2 border-green-500/30"
            >
              Building the future of the web with scalable backend logic and
              immersive frontend interfaces. I transform complex problems into
              beautiful, scalable, and{" "}
              <span className="text-green-400 font-semibold">
                high-performance
              </span>{" "}
              web applications.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-wrap gap-4 mb-10 justify-center lg:justify-start"
            >
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group relative px-6 py-3 bg-white text-slate-900 rounded-full font-bold text-sm md:text-base overflow-hidden shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all hover:shadow-[0_0_30px_rgba(34,197,94,0.4)]"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Download Resume{" "}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </motion.a>
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 rounded-full border border-white/10 hover:bg-white/5 text-white text-sm md:text-base font-medium transition-colors flex items-center gap-2"
              >
                View Work <ExternalLink className="w-4 h-4 opacity-50" />
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right Column - Hexagonal Cyber-Core UI */}
          <div className="flex order-2 items-center justify-center relative h-[350px] md:h-[500px] lg:h-[600px] w-full scale-[0.6] md:scale-[0.85] lg:scale-100 origin-center lg:origin-right mt-0 lg:mt-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut", delay: 0.5 }}
              className="relative w-[500px] h-[500px] flex items-center justify-center perspective-1000"
            >
              {/* 1. Ambient Background Glow */}
              <div className="absolute inset-0 bg-gradient-to-tr from-green-500/20 via-cyan-500/10 to-yellow-500/10 blur-[70px] z-0" />

              {/* 2. Rotating Triangle Background (Star Effect) */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute w-[400px] h-[400px] border border-slate-700/50 opacity-40 z-0"
                style={{ clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)" }} // Triangle Up
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute w-[400px] h-[400px] border border-slate-700/50 opacity-40 z-0"
                style={{ clipPath: "polygon(50% 100%, 0% 0%, 100% 0%)" }} // Triangle Down
              />

              {/* 3. Outer Rotating Dashed Hexagon */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                className="absolute w-[420px] h-[420px] z-10"
              >
                <div
                  className="absolute inset-0 border-2 border-dashed border-cyan-500/30"
                  style={{
                    clipPath:
                      "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
                  }}
                />
              </motion.div>

              {/* 4. Middle Glowing Hexagon Ring */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute w-[380px] h-[380px] z-20"
              >
                {/* Double border effect using box-shadow inset on a clipped div */}
                <div
                  className="absolute inset-0 bg-gradient-to-tr from-green-500/10 to-transparent"
                  style={{
                    clipPath:
                      "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
                  }}
                />
                <div
                  className="absolute inset-0 border border-green-400/40"
                  style={{
                    clipPath:
                      "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
                  }}
                />
              </motion.div>

              {/* 5. Inner Tech Accents (Orbiting Dots) */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                className="absolute w-[440px] h-[440px] z-20 pointer-events-none"
              >
                <div className="absolute top-1/2 left-0 w-3 h-3 bg-yellow-400 rounded-full shadow-[0_0_10px_rgba(250,204,21,0.8)]" />
              </motion.div>

              {/* 6. The Central Hexagon Image */}
              <div className="relative w-[320px] h-[320px] z-30 group">
                {/* Hexagon Mask Container */}
                <div
                  className="relative w-full h-full overflow-hidden bg-slate-900 border-[4px] border-slate-800/50"
                  style={{
                    clipPath:
                      "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
                  }}
                >
                  {/* Background Grid inside Image */}
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,128,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,128,0.05)_1px,transparent_1px)] bg-[size:20px_20px]" />

                  <motion.img
                    initial={{ scale: 1.1, filter: "grayscale(100%)" }}
                    animate={{ scale: 1, filter: "grayscale(0%)" }}
                    transition={{ duration: 1.5 }}
                    src={suraj}
                    alt="Suraj"
                    className="w-full h-[390px] object-cover opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
                  />

                  {/* Hover Shine Effect */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/10 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out pointer-events-none" />
                </div>

                {/* Decorative Corner Brackets */}
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-20 h-1 bg-green-500/50 rounded-full shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-20 h-1 bg-green-500/50 rounded-full shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- REDESIGNED PROFESSIONAL ABOUT SECTION --- */}
      <section id="about" className="py-24 relative z-10 overflow-hidden">
        {/* Decorative Background Blurs */}
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-72 h-72 bg-green-500/5 rounded-full blur-[80px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <SectionTitle title="About Me" subtitle="The Developer" />

          <div className="flex flex-col gap-12">
            {/* Top Row: Narrative & Profile Stats */}
            <div className="grid lg:grid-cols-[1.5fr_1fr] gap-8 items-start">
              {/* Left: Professional Bio */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-10 text-center lg:text-left"
              >
                <div className="flex items-center gap-4 mb-6 justify-center lg:justify-start">
                  <div className="p-3 bg-green-500/10 rounded-xl text-green-400">
                    <User size={28} />
                  </div>
                  <h3 className="text-2xl font-bold text-white">Who I Am</h3>
                </div>

                <div className="space-y-6 text-slate-300 leading-relaxed text-base md:text-lg">
                  <p>
                    I am a{" "}
                    <span className="text-green-400 font-semibold">
                      Full Stack Developer
                    </span>{" "}
                    with a passion for building scalable, Web applications.
                    Based in <span className="text-white">Surat, India</span>, I
                    bridge the gap between complex backend logic and intuitive
                    frontend design.
                  </p>
                  <p>
                    My approach is simple:{" "}
                    <strong>
                      Clean Code, Scalable Architecture, and User-Centric
                      Design.
                    </strong>{" "}
                    Whether it's developing full-stack applications using
                    MongoDB, Express, React, and Node.js or creating scalable
                    and secure backend services, I focus on building practical
                    solutions that solve real-world problems.
                  </p>
                </div>

                {/* Personal Details Grid */}
                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4 pt-8 border-t border-white/5">
                  <div className="flex flex-col md:flex-row items-center gap-3">
                    <Globe className="w-5 h-5 text-slate-500" />
                    <div>
                      <span className="block text-xs text-slate-500 uppercase tracking-wider">
                        Location
                      </span>
                      <span className="text-slate-200 font-medium text-sm md:text-base">
                        Kamrej, Surat, Gujarat
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col md:flex-row items-center gap-3">
                    <MessageSquare className="w-5 h-5 text-slate-500" />
                    <div>
                      <span className="block text-xs text-slate-500 uppercase tracking-wider">
                        Languages
                      </span>
                      <span className="text-slate-200 font-medium text-sm md:text-base">
                        English, Hindi, Gujarati
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col md:flex-row items-center gap-3">
                    <Briefcase className="w-5 h-5 text-slate-500" />
                    <div>
                      <span className="block text-xs text-slate-500 uppercase tracking-wider">
                        Experience
                      </span>
                      <span className="text-slate-200 font-medium text-sm md:text-base">
                        6+ months
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col md:flex-row items-center gap-3">
                    <Coffee className="w-5 h-5 text-slate-500" />
                    <div>
                      <span className="block text-xs text-slate-500 uppercase tracking-wider">
                        Work Style
                      </span>
                      <span className="text-slate-200 font-medium text-sm md:text-base">
                        On Site/Remote / Hybrid
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Right: The "Service" Cards */}
              <div className="space-y-4">
                {[
                  {
                    title: "Web3 Solutions",
                    desc: "Connecting with web 3 technology using blockchain technology.",
                    icon: <Cpu className="w-6 h-6 text-yellow-400" />,
                    color: "border-yellow-500/20 bg-yellow-500/5",
                  },
                  {
                    title: "Full Stack Web",
                    desc: "MERN Stack, Next.js, Scalable REST/GraphQL APIs",
                    icon: <LayoutGrid className="w-6 h-6 text-green-400" />,
                    color: "border-green-500/20 bg-green-500/5",
                  },
                  {
                    title: "App Development",
                    desc: "Building Apps using java and kotlin languages.",
                    icon: <Server className="w-6 h-6 text-blue-400" />,
                    color: "border-blue-500/20 bg-blue-500/5",
                  },
                ].map((service, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className={`p-6 rounded-2xl border ${service.color} hover:bg-slate-800 transition-colors duration-300 group`}
                  >
                    <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-4">
                      <div className="p-3 bg-slate-950 rounded-lg border border-white/5 group-hover:scale-110 transition-transform">
                        {service.icon}
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-white mb-1">
                          {service.title}
                        </h4>
                        <p className="text-slate-400 text-sm leading-snug">
                          {service.desc}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Bottom Row: Stats & Status Bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 md:grid-cols-3 gap-4"
            >
              {[
                {
                  label: "Projects Completed",
                  value: "15+",
                  icon: CheckCircle2,
                  active: true, // Highlights this card
                },
                {
                  label: "Technologies",
                  value: "15+",
                  icon: Code2,
                },
                {
                  label: "Live Deployments",
                  value: "15+",
                  icon: Globe,
                },
              ].map((stat, i) => (
                <div
                  key={i}
                  className={`p-4 rounded-2xl border ${
                    stat.active
                      ? "border-green-500/30 bg-green-500/5"
                      : "border-white/5 bg-slate-900/50"
                  } flex items-center justify-between`}
                >
                  <div>
                    <div className="text-[10px] md:text-xs text-slate-500 uppercase tracking-wider font-bold mb-1">
                      {stat.label}
                    </div>
                    <div
                      className={`text-lg md:text-xl font-bold ${
                        stat.active ? "text-green-400" : "text-white"
                      }`}
                    >
                      {stat.value}
                    </div>
                  </div>
                  <stat.icon
                    className={`w-6 h-6 hidden md:block ${
                      stat.active ? "text-green-500" : "text-slate-600"
                    }`}
                  />
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- EXPERIENCE SECTION --- */}
      <section id="experience" className="py-24 relative z-10">
        <div className="max-w-5xl mx-auto px-4">
          <SectionTitle title="Experience" subtitle="Career Protocol" />
          <div className="flex flex-col gap-12 relative">
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-green-500/50 to-transparent hidden md:block" />
            {experience.map((job, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                <div className="absolute left-1/2 top-10 -translate-x-1/2 w-4 h-4 bg-slate-900 border-2 border-green-500 rounded-full z-20 hidden md:block shadow-[0_0_15px_rgba(34,197,94,0.8)]">
                  <div className="w-1.5 h-1.5 bg-green-400 rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse" />
                </div>
                <div className="hidden md:flex w-1/2 items-start justify-center pt-8">
                  <div
                    className={`text-slate-500 font-mono text-sm py-1 px-3 border border-slate-700 rounded-full bg-slate-900/50 backdrop-blur-sm ${
                      index % 2 === 0 ? "mr-auto" : "ml-auto"
                    }`}
                  >
                    {job.period}
                  </div>
                </div>
                {/* Fixed width to full on mobile, 1/2 on desktop */}
                <div className="w-full md:w-1/2 relative group">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-green-500 to-blue-600 rounded-2xl opacity-20 group-hover:opacity-60 blur transition duration-500" />
                  <div className="relative bg-slate-900/90 backdrop-blur-xl border border-white/10 rounded-2xl p-6 md:p-8 overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-20">
                      <Briefcase className="w-24 h-24 text-green-500 -rotate-12 translate-x-8 -translate-y-8" />
                    </div>
                    <div className="relative z-10">
                      {/* Centered layout on mobile, side-by-side on desktop */}
                      <div className="flex flex-col md:flex-row items-center text-center md:text-left gap-4 md:gap-5 mb-6">
                        <div className="relative shrink-0">
                          <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center p-2 shadow-[0_0_20px_rgba(255,255,255,0.1)] group-hover:scale-105 transition-transform duration-300">
                            <img
                              src={job.logo}
                              alt={job.company}
                              className="w-full h-full object-contain"
                            />
                          </div>
                        </div>
                        <div>
                          <h3 className="text-xl md:text-2xl font-bold text-white leading-tight group-hover:text-green-400 transition-colors">
                            {job.role}
                          </h3>
                          <p className="text-slate-400 font-medium text-sm md:text-base">
                            {job.company}
                          </p>
                          <p className="md:hidden text-xs text-slate-500 font-mono mt-1">
                            {job.period}
                          </p>
                        </div>
                      </div>
                      <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent mb-6" />
                      <p className="text-slate-300 leading-relaxed text-sm md:text-base text-center md:text-left">
                        {job.desc}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- PROJECTS SECTION (FILTERABLE & EXPANDED) --- */}
      <section id="projects" className="py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-4">
          <SectionTitle title="Featured Projects" subtitle="Recent Work" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
            <AnimatePresence>
              {allProjects.map((project, index) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  key={project.id}
                  onClick={() => navigate(project.route)}
                  className="cursor-pointer h-full"
                >
                  <TiltCard className="h-full group rounded-3xl bg-slate-900/80 backdrop-blur-md border border-slate-800 overflow-hidden hover:border-green-500/50 hover:shadow-[0_0_30px_-10px_rgba(34,197,94,0.2)] transition-all duration-500 flex flex-col">
                    <div className="h-48 relative overflow-hidden shrink-0">
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent z-10 opacity-60" />
                      <img
                        src={project.thumbnail}
                        alt={project.title}
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                      />
                      <div className="absolute top-4 right-4 z-20 px-3 py-1 bg-slate-900/80 backdrop-blur-md rounded-full border border-white/10 text-xs font-mono text-green-400">
                        {project.category}
                      </div>
                    </div>
                    <div className="p-6 flex flex-col flex-grow relative text-center md:text-left">
                      <h3 className="text-xl font-bold text-white mb-3 group-hover:text-green-400 transition-colors line-clamp-1">
                        {project.title}
                      </h3>
                      <p className="text-slate-400 text-sm mb-6 line-clamp-3 leading-relaxed">
                        {project.desc}
                      </p>
                      <div className="w-full h-px bg-slate-800 mb-4 mt-auto" />
                      <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                        {project.tech.map((t, i) => (
                          <span
                            key={i}
                            className="text-[10px] font-mono uppercase tracking-wider px-2 py-1 rounded bg-slate-800 text-slate-300 border border-slate-700"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* --- EDUCATION SECTION --- */}
      <section id="education" className="py-24 relative z-10 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 relative">
          <SectionTitle title="Education" subtitle="Academic Milestones" />
          <div className="flex flex-col gap-8">
            {education.map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                className="relative group"
              >
                {index !== education.length - 1 && (
                  <div className="absolute left-8 top-20 bottom-[-32px] w-0.5 bg-gradient-to-b from-slate-700 to-transparent z-0 hidden md:block" />
                )}
                <div className="relative z-10 w-full bg-slate-900/40 backdrop-blur-md border border-slate-800 rounded-2xl overflow-hidden hover:border-green-500/50 transition-colors duration-500 group-hover:shadow-[0_0_30px_-10px_rgba(34,197,94,0.3)]">
                  <div className="flex flex-col md:flex-row md:items-center text-center md:text-left p-6 md:p-8 gap-6">
                    <div className="relative shrink-0 flex justify-center md:block">
                      <div className="w-16 h-16 bg-white rounded-xl border border-slate-700 flex items-center justify-center overflow-hidden p-2 shadow-inner">
                        <img
                          src={edu.logo}
                          alt={edu.school}
                          className="w-full h-full object-contain"
                        />
                      </div>
                    </div>
                    <div className="flex-grow space-y-2">
                      <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 text-xs font-mono mb-1">
                        <span className="px-2 py-1 rounded bg-slate-800 text-slate-400">
                          {edu.year}
                        </span>
                      </div>
                      <h3 className="text-xl md:text-2xl font-bold text-white">
                        {edu.level}
                      </h3>
                      <p className="text-sm md:text-base text-green-400 font-medium">
                        {edu.stream}
                      </p>
                      <p className="text-base md:text-lg text-slate-300 font-medium">
                        {edu.school}
                      </p>
                      <p className="text-sm text-slate-500 font-mono">
                        {edu.board}
                      </p>
                    </div>
                    <div className="shrink-0 mt-4 md:mt-0">
                      <div className="text-center md:text-right">
                        <div className="text-xs text-slate-500 uppercase">
                          Final Score
                        </div>
                        <span className="text-3xl font-black text-white group-hover:text-green-300 transition-colors">
                          {edu.score}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- CERTIFICATIONS SECTION --- */}
      <section
        id="certifications"
        className="py-24 relative z-10 overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-500/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-green-500/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <SectionTitle
            title="Certifications"
            subtitle="Professional Achievements"
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
              >
                <TiltCard className="h-full relative group">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-green-500 to-yellow-500 rounded-2xl blur opacity-20 group-hover:opacity-70 transition duration-500" />
                  <div className="relative h-full bg-slate-900 rounded-2xl border border-white/10 overflow-hidden flex flex-col">
                    <div className="relative h-48 overflow-hidden border-b border-white/5">
                      <a
                        href={cert.image}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block w-full h-full cursor-pointer"
                      >
                        <img
                          src={cert.image}
                          alt={cert.name}
                          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out"
                        />
                        <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-sm">
                          <div className="px-6 py-2 bg-white/10 border border-white/20 rounded-full text-white font-medium flex items-center gap-2">
                            <Maximize2 className="w-4 h-4" /> View Image{" "}
                          </div>
                        </div>
                      </a>
                    </div>
                    <div className="p-6 md:p-8 flex flex-col flex-grow bg-gradient-to-b from-slate-900 to-slate-900/50 text-center md:text-left">
                      <div className="mb-3 flex items-center justify-between">
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-bold uppercase truncate max-w-[150px]">
                          <CheckCircle2 className="w-3 h-3 flex-shrink-0" />{" "}
                          <span className="truncate">{cert.provider}</span>
                        </div>
                        <div className="text-slate-500 text-xs font-mono">
                          {cert.date}
                        </div>
                      </div>
                      <h3 className="text-xl font-bold text-white mb-4 line-clamp-2">
                        {cert.name}
                      </h3>
                      <p className="text-slate-400 text-sm leading-relaxed mb-4 line-clamp-3">
                        {cert.desc}
                      </p>
                      <a
                        href={cert.verificationLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-auto pt-4 flex items-center justify-center md:justify-start gap-2 group/link cursor-pointer w-full md:w-fit"
                      >
                        <span className="text-sm font-medium text-slate-300 group-hover/link:text-white transition-colors">
                          Show Credentials
                        </span>
                        <ExternalLink className="w-4 h-4 text-slate-500 group-hover/link:text-green-400 group-hover/link:translate-x-1 transition-all" />
                      </a>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- TECH STACK SECTION --- */}
      <section id="skills" className="py-24 relative z-10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <SectionTitle title="Tech Stack" subtitle="My Arsenal" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {skills.map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative group"
              >
                <div className="relative h-full bg-transparent border border-white/10 rounded-2xl p-6 md:p-8 flex flex-col hover:border-green-500/30 transition-colors duration-300">
                  <div className="flex items-center gap-3 mb-8 pb-4 border-b border-white/5 justify-center md:justify-start">
                    <div className="p-2.5 bg-white/5 rounded-lg text-green-400">
                      {category.icon}
                    </div>
                    <h3 className="text-xl font-bold text-slate-200">
                      {category.category}
                    </h3>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    {category.items.map((item, i) => (
                      <div
                        key={i}
                        className="flex flex-col items-center justify-center gap-3 p-4 bg-white/5 rounded-xl border border-white/5 hover:bg-white/10 transition-colors"
                      >
                        <item.icon
                          size={32}
                          style={{ color: item.color }}
                          className="w-6 h-6 md:w-8 md:h-8"
                        />
                        <span className="text-[10px] md:text-xs font-medium text-slate-400 text-center">
                          {item.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- CONTACT SECTION --- */}
      <section id="contact" className="relative py-32 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-green-500/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <SectionTitle title="Get In Touch" subtitle="Start a Conversation" />
          <div className="grid lg:grid-cols-[1fr_1.5fr] gap-12 lg:gap-24 items-start">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-10 text-center lg:text-left"
            >
              <div>
                <h3 className="text-4xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">
                  Let's build the <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-yellow-400">
                    next big thing.
                  </span>
                </h3>
                <p className="text-slate-400 text-lg leading-relaxed max-w-md mx-auto lg:mx-0">
                  I'm currently looking for new opportunities. Whether you have
                  a question or just want to say hi, I'll try my best to get
                  back to you!
                </p>
              </div>
              <div className="flex flex-col gap-4">
                {[
                  {
                    icon: <SiGithub className="w-6 h-6" />,
                    label: "Github",
                    handle: "Explore Code",
                    href: "https://github.com/SurajSingh90810",
                    borderColor: "group-hover:border-purple-500/50",
                    shadowColor: "group-hover:shadow-purple-500/20",
                    iconColor: "group-hover:text-purple-400",
                    iconGlow:
                      "group-hover:drop-shadow-[0_0_8px_rgba(168,85,247,0.5)]",
                    gradient:
                      "from-purple-500/10 via-purple-500/5 to-transparent",
                  },
                  {
                    icon: <ExternalLink className="w-6 h-6" />,
                    label: "LinkedIn",
                    handle: "Connect Professionally",
                    href: "https://www.linkedin.com/in/surajsingh-fullstack-developer/",
                    borderColor: "group-hover:border-blue-500/50",
                    shadowColor: "group-hover:shadow-blue-500/20",
                    iconColor: "group-hover:text-blue-400",
                    iconGlow:
                      "group-hover:drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]",
                    gradient: "from-blue-500/10 via-blue-500/5 to-transparent",
                  },
                  {
                    icon: <Terminal className="w-6 h-6" />,
                    label: "Email",
                    handle: "singhsuraj90810@gmail.com",
                    href: "mailto:suraj@example.com",
                    borderColor: "group-hover:border-green-500/50",
                    shadowColor: "group-hover:shadow-green-500/20",
                    iconColor: "group-hover:text-green-400",
                    iconGlow:
                      "group-hover:drop-shadow-[0_0_8px_rgba(34,197,94,0.5)]",
                    gradient:
                      "from-green-500/10 via-green-500/5 to-transparent",
                  },
                ].map((item, i) => (
                  <motion.a
                    key={i}
                    href={item.href}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className={`group relative flex items-center gap-5 p-4 rounded-2xl bg-slate-900/50 border border-white/5 transition-all duration-500 overflow-hidden ${item.borderColor} hover:shadow-[0_0_30px_-5px_rgba(0,0,0,0.5)] ${item.shadowColor}`}
                  >
                    <div
                      className={`absolute inset-0 bg-gradient-to-r ${item.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out`}
                    />
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                      <div className="absolute -inset-[100%] w-[300%] h-full bg-gradient-to-r from-transparent via-white/5 to-transparent -skew-x-12 translate-x-[-100%] group-hover:animate-[shimmer_1.5s_infinite]" />
                    </div>
                    <div
                      className={`relative z-10 w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-slate-300 transition-all duration-300 group-hover:scale-110 group-hover:bg-slate-950/50 border border-transparent group-hover:border-white/10 ${item.iconColor} ${item.iconGlow}`}
                    >
                      {item.icon}
                    </div>
                    <div className="relative z-10 overflow-hidden text-left">
                      <div className="text-xs font-bold text-slate-500 uppercase tracking-widest group-hover:text-white/70 transition-colors duration-300">
                        {item.label}
                      </div>
                      <div className="text-sm md:text-lg font-semibold text-white group-hover:text-white transition-colors duration-300 truncate max-w-[200px] md:max-w-none">
                        {item.handle}
                      </div>
                    </div>
                    <ArrowRight
                      className={`w-5 h-5 ml-auto opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 ${item.iconColor}`}
                    />
                  </motion.a>
                ))}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="absolute top-10 right-10 w-32 h-32 bg-yellow-500/20 rounded-full blur-[60px] pointer-events-none" />
              <div className="absolute -bottom-10 left-10 w-40 h-40 bg-green-500/20 rounded-full blur-[60px] pointer-events-none" />
              <div className="relative rounded-3xl overflow-hidden bg-slate-950/40 border border-white/10 backdrop-blur-2xl shadow-[0_0_40px_-10px_rgba(0,0,0,0.5)]">
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-green-500/50 to-transparent" />
                <div className="p-8 md:p-10 relative z-10">
                  <div className="mb-8 flex items-center justify-between">
                    <div>
                      <h4 className="text-xl font-bold text-white flex items-center gap-2">
                        <MessageSquare className="w-5 h-5 text-green-400" />{" "}
                        Send Message
                      </h4>
                      <p className="text-slate-500 text-sm mt-1">
                        I usually respond within 24 hours.
                      </p>
                    </div>
                  </div>
                  <form className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <NeonInput
                        label="NAME"
                        placeholder="Enter Your Name"
                        icon={SiGithub}
                      />
                      <NeonInput
                        label="EMAIL"
                        type="email"
                        placeholder="Enter your Email"
                        icon={Mail}
                      />
                    </div>
                    <NeonInput
                      label="SUBJECT"
                      placeholder="Project Inquiry"
                      icon={Hash}
                    />
                    <NeonInput
                      label="MESSAGE"
                      isTextArea
                      placeholder="Tell me about your project..."
                    />
                    <div className="pt-4">
                      <motion.button
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.99 }}
                        className="w-full relative group overflow-hidden rounded-xl p-[1px] focus:outline-none"
                      >
                        <span className="absolute inset-[-1000%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#10b981_0%,#f59e0b_50%,#10b981_100%)]" />
                        <span className="relative flex h-full w-full cursor-pointer items-center justify-center rounded-xl bg-slate-950 px-8 py-4 text-sm font-bold text-white backdrop-blur-3xl transition-colors group-hover:bg-slate-900 gap-2">
                          <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />{" "}
                          Send Message
                        </span>
                      </motion.button>
                    </div>
                  </form>
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <footer className="relative bg-slate-950 pt-20  overflow-hidden border-t border-white/5">
        {/* Background Glows */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-green-500/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 md:mr-6 relative z-10">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16 text-center lg:text-left">
            {/* Column 1: Brand Info (Adjusted to Span 3) */}
            <div className="lg:col-span-3 space-y-6 flex flex-col items-center lg:items-start">
              <div className="scale-90 origin-center lg:origin-left">
                <Logo3D />
              </div>
              <p className="text-slate-400 text-sm leading-relaxed pr-0 lg:pr-4">
                Crafting scalable Web applications and high-performance web
                interfaces. Let's build the future of the internet together.
              </p>
              <div className="flex gap-3">
                {[
                  {
                    Icon: SiGithub,
                    href: "https://github.com/SurajSingh90810",
                  },
                  {
                    Icon: SiLinkedin,
                    href: "https://www.linkedin.com/in/surajsingh-fullstack-developer",
                  },
                  {
                    Icon: SiWhatsapp,
                    // Format: https://wa.me/<CountryCode><PhoneNumber>
                    href: "https://wa.me/919773275306",
                  },
                ].map(({ Icon, href }, i) => (
                  <motion.a
                    key={i}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{
                      y: -3,
                      backgroundColor: "rgba(255,255,255,0.1)",
                    }}
                    className="w-9 h-9 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center text-slate-400 hover:text-green-400 transition-colors"
                  >
                    <Icon size={16} />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Column 2: Navigation (Span 2) */}
            <div className="lg:col-span-2 pl-0 lg:pl-4">
              <h4 className="text-white font-bold mb-6">Explore</h4>
              <ul className="space-y-3 flex flex-col items-center lg:items-start">
                {[
                  "About",
                  "Skills",
                  "Experience",
                  "Projects",
                  "Education",
                  "Certifications",
                  "Contact",
                ].map((item) => (
                  <li key={item}>
                    <a
                      href={`#${item.toLowerCase()}`}
                      className="text-slate-400 hover:text-green-400 transition-colors text-sm flex items-center gap-2 group"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-white/10 group-hover:bg-green-400 transition-colors" />
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Expertise (Span 3) */}
            <div className="lg:col-span-3">
              <h4 className="text-white font-bold mb-6">Expertise</h4>
              <ul className="space-y-3 flex flex-col items-center lg:items-start">
                {[
                  "MERN Stack Development",
                  " User-friendly Website Developement ",
                  "Deployment",
                  "UI/UX Implementation",
                  "Mobile App Development",
                ].map((item) => (
                  <li key={item}>
                    <span className="text-slate-400 hover:text-yellow-400 transition-colors text-sm flex items-center gap-2 cursor-default group">
                      <span className="w-1.5 h-1.5 rounded-full bg-white/10 group-hover:bg-yellow-400 transition-colors" />
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Contact & Newsletter (Expanded to Span 4) */}
            <div className="lg:col-span-4 flex flex-col gap-8 items-center lg:items-start">
              {/* Contact Info */}
              <div>
                <h4 className="text-white font-bold mb-6">Contact</h4>
                <ul className="space-y-4">
                  <li>
                    <a
                      href="mailto:singhsuraj90810@gmail.com"
                      className="group flex items-start gap-3"
                    >
                      <div className="p-2 rounded bg-green-500/10 text-green-400 group-hover:bg-green-500/20 transition-colors mt-0.5">
                        <Mail className="w-4 h-4" />
                      </div>
                      <div className="flex flex-col text-left">
                        <span className="text-xs text-slate-500 font-bold uppercase mb-0.5">
                          Email
                        </span>
                        <span className="text-slate-300 text-sm group-hover:text-white transition-colors">
                          singhsuraj90810@gmail.com
                        </span>
                      </div>
                    </a>
                  </li>
                  <li>
                    <a
                      href="tel:+919773275306"
                      className="group flex items-start gap-3"
                    >
                      <div className="p-2 rounded bg-blue-500/10 text-blue-400 group-hover:bg-blue-500/20 transition-colors mt-0.5">
                        <Phone className="w-4 h-4" />
                      </div>
                      <div className="flex flex-col text-left">
                        <span className="text-xs text-slate-500 font-bold uppercase mb-0.5">
                          Phone
                        </span>
                        <span className="text-slate-300 text-sm group-hover:text-white transition-colors">
                          +91 9773275306
                        </span>
                      </div>
                    </a>
                  </li>
                  <li>
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded bg-yellow-500/10 text-yellow-400 mt-0.5">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <div className="flex flex-col text-left">
                        <span className="text-xs text-slate-500 font-bold uppercase mb-0.5">
                          Location
                        </span>
                        <span className="text-slate-300 text-sm">
                          Surat, Gujarat, India
                        </span>
                      </div>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* --- BACK TO TOP --- */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-8 right-8 z-50 p-4 bg-slate-900 border border-green-500/30 text-green-400 rounded-full shadow-[0_0_20px_rgba(34,197,94,0.3)] hover:shadow-[0_0_30px_rgba(34,197,94,0.6)] hover:bg-green-500 hover:text-slate-900 transition-all duration-300 group"
          >
            <div className="absolute inset-0 rounded-full border border-green-500/50 animate-[ping_2s_cubic-bezier(0,0,0.2,1)_infinite] opacity-50" />
            <ArrowUp
              size={24}
              className="relative z-10 group-hover:-translate-y-1 transition-transform duration-300"
            />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Portfolio;
