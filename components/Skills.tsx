import React from 'react';
import SectionWrapper from './SectionWrapper';
import { SKILLS } from '../constants';
import { motion } from 'framer-motion';
import { Database, Layout, Server, Smartphone, PenTool, Terminal, Cloud, Shield } from 'lucide-react';

const Skills: React.FC = () => {
  const categories = ['Frontend', 'Backend', 'Design', 'Tools'];

  return (
    <SectionWrapper className="py-32">
      {/* 1. Intro */}
      <div className="mb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-green-500"></span>
          <span className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">Expertise</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-6xl md:text-8xl lg:text-9xl font-bold text-slate-900 dark:text-white mb-8 font-display"
        >
          Technical <span className="text-slate-300 dark:text-white/20">Arsenal.</span>
        </motion.h1>
        <p className="text-xl md:text-2xl text-slate-600 dark:text-gray-400 max-w-2xl leading-relaxed">
          A constantly evolving toolkit designed to tackle modern web challenges. I prioritize tools that offer type safety, performance, and developer experience.
        </p>
      </div>

      {/* 2. Main Skill Bars */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-32">
        {categories.map((category, catIndex) => (
          <motion.div
            key={category}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: catIndex * 0.1 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-[#151515] rounded-[2.5rem] p-8 md:p-10 shadow-xl dark:shadow-none border border-slate-100 dark:border-white/5"
          >
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-8 flex items-center gap-3">
              <span className="w-2 h-8 bg-gradient-to-b from-primary to-accent rounded-full"></span>
              {category}
            </h3>
            <div className="space-y-8">
              {SKILLS.filter(s => s.category === category).map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between items-end mb-3">
                    <span className="text-slate-900 dark:text-white font-medium text-lg">{skill.name}</span>
                    <span className="text-slate-400 dark:text-gray-600 text-xs font-mono font-bold">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-slate-100 dark:bg-white/5 h-2 rounded-full overflow-hidden">
                    <motion.div
                      className="bg-slate-900 dark:bg-white h-full rounded-full"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* 3. Tech Ecosystem Grid */}
      <div className="mb-32">
        <h3 className="text-4xl font-bold text-slate-900 dark:text-white mb-12 font-display text-center">The Ecosystem</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: Layout, title: "Next.js 14", desc: "App Router & SSR" },
            { icon: Server, title: "Node.js", desc: "Scalable APIs" },
            { icon: Database, title: "PostgreSQL", desc: "Relational Data" },
            { icon: Cloud, title: "AWS", desc: "Cloud Infrastructure" },
            { icon: Smartphone, title: "React Native", desc: "Cross Platform" },
            { icon: Shield, title: "TypeScript", desc: "Type Safety" },
            { icon: PenTool, title: "Figma", desc: "UI Design" },
            { icon: Terminal, title: "Zsh / Bash", desc: "Automation" }
          ].map((item, i) => (
            <div key={i} className="p-6 rounded-[2rem] bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/5 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors flex flex-col items-center text-center">
              <div className="p-4 bg-white dark:bg-black rounded-full shadow-sm mb-4 text-primary">
                <item.icon size={24} />
              </div>
              <h4 className="font-bold text-slate-900 dark:text-white mb-1">{item.title}</h4>
              <p className="text-xs text-slate-500 dark:text-gray-500">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Workflow Section */}
      <div className="bg-slate-900 dark:bg-[#151515] rounded-[2.5rem] p-12 text-white overflow-hidden relative border border-slate-800 dark:border-white/10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10">
          <div>
            <h3 className="text-3xl font-bold mb-6">My Workflow</h3>
            <p className="text-gray-400 leading-relaxed mb-8">
              I follow a rigorous development process to ensure quality and consistency. From initial discovery to final deployment, every step is optimized for speed and reliability.
            </p>
            <div className="space-y-8">
              <div className="flex gap-6">
                <span className="text-4xl font-bold text-white/20">01</span>
                <div>
                  <h4 className="text-xl font-bold mb-2">Discovery & Design</h4>
                  <p className="text-gray-400 text-sm">Understanding requirements, wireframing in Figma, and defining the data architecture.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <span className="text-4xl font-bold text-white/20">02</span>
                <div>
                  <h4 className="text-xl font-bold mb-2">Development</h4>
                  <p className="text-gray-400 text-sm">Component-driven development using React/Next.js with strict TypeScript standards.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <span className="text-4xl font-bold text-white/20">03</span>
                <div>
                  <h4 className="text-xl font-bold mb-2">Testing & CI/CD</h4>
                  <p className="text-gray-400 text-sm">Automated testing with Jest/Playwright and deployment pipelines via GitHub Actions.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-center">
            <div className="relative w-full max-w-sm aspect-square bg-gradient-to-tr from-primary to-accent rounded-full opacity-20 blur-[80px]"></div>
            <div className="absolute grid grid-cols-2 gap-4">
              <div className="p-4 bg-black/50 backdrop-blur-md rounded-xl border border-white/10 text-center">
                <span className="font-mono text-xs text-primary">git push</span>
              </div>
              <div className="p-4 bg-black/50 backdrop-blur-md rounded-xl border border-white/10 text-center translate-y-8">
                <span className="font-mono text-xs text-green-400">build success</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Skills;