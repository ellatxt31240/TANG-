/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { 
  Mail, 
  Phone, 
  Award, 
  Briefcase, 
  GraduationCap, 
  ChevronRight,
  ExternalLink,
  Code,
  Layout,
  Video
} from "lucide-react";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

const SectionHeading = ({ children, icon: Icon }: { children: React.ReactNode, icon: any }) => (
  <motion.div 
    {...fadeIn}
    className="flex items-center gap-3 mb-8 pb-2 border-b border-stone-200"
  >
    <Icon className="w-6 h-6 text-brand-primary" />
    <h2 className="text-2xl font-serif text-stone-800">{children}</h2>
  </motion.div>
);

export default function App() {
  const [photos, setPhotos] = React.useState([
    "https://s41.ax1x.com/2026/05/04/peHie7d.jpg",
    "https://s41.ax1x.com/2026/05/04/peHFPEj.jpg",
    "https://s41.ax1x.com/2026/05/04/peHiyB4.jpg"
  ]);

  const rotateStack = () => {
    setPhotos((prev) => {
      const [first, ...rest] = prev;
      return [...rest, first];
    });
  };

  return (
    <div className="min-h-screen">
      {/* Navigation - Minimalist */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-stone-100 px-6 py-4">
        <div className="max-w-5xl mx-auto flex justify-between items-center">
          <span className="text-xl font-serif font-bold tracking-tight text-brand-primary">汤新桐 / Tang Xintong</span>
          <div className="flex gap-6 text-sm font-medium text-stone-500">
            <a href="#about" className="hover:text-brand-primary transition-colors">关于</a>
            <a href="#experience" className="hover:text-brand-primary transition-colors">经历</a>
            <a href="#projects" className="hover:text-brand-primary transition-colors">项目</a>
            <a href="#skills" className="hover:text-brand-primary transition-colors">技能</a>
          </div>
        </div>
      </nav>

      <main className="pt-32 pb-20 px-6 max-w-5xl mx-auto space-y-32">
        
        {/* Hero Section */}
        <section id="about" className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-8 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl md:text-7xl font-serif leading-tight">
                专注内容运营<br />
                <span className="text-brand-primary italic">数据分析</span>传播
              </h1>
            </motion.div>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-lg text-stone-600 leading-relaxed max-w-2xl"
            >
              我是汤新桐，目前就读于北师香港浸会大学（BNBU）媒体与传播学专业。我热衷于挖掘数据背后的故事，并通过跨平台、国际化的叙事技巧将专业内容转化为能够触达大众的精彩表达。基于对传播机制的理解，我渴望在公关与战略传播方向进一步深耕，将严谨的实证分析转化为精准的品牌沟通策略。
            </motion.p>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-4 pt-4"
            >
              <div className="flex items-center gap-2 text-stone-500 bg-stone-100 px-4 py-2 rounded-full text-sm">
                <Mail className="w-4 h-4" />
                ttang.ella@foxmail.com
              </div>
              <div className="flex items-center gap-2 text-stone-500 bg-stone-100 px-4 py-2 rounded-full text-sm">
                <Phone className="w-4 h-4" />
                19802036458
              </div>
            </motion.div>
          </div>
          <div className="md:col-span-4 flex justify-center h-[360px] relative items-center">
            <div className="relative w-full max-w-[240px] aspect-[3/4] cursor-pointer" onClick={rotateStack}>
              {photos.map((src, index) => (
                <motion.div
                  key={src}
                  initial={false}
                  animate={{
                    scale: 1 - index * 0.05,
                    y: index * 12,
                    zIndex: photos.length - index,
                    opacity: index === 0 ? 1 : 0.6,
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  className="absolute inset-0 rounded-2xl overflow-hidden shadow-xl border-4 border-white bg-stone-200 transition-all duration-500"
                >
                  <img 
                    src={src} 
                    alt={`Life ${index}`} 
                    className="object-cover w-full h-full"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      // 如果图片加载失败，显示一个占位背景
                      (e.target as HTMLImageElement).src = "https://via.placeholder.com/400x600?text=Invalid+Link";
                    }}
                  />
                </motion.div>
              ))}
              <div className="absolute -bottom-10 left-0 right-0 text-center text-xs text-stone-400 font-mono italic">
                点击照片可以切换下一张 →
              </div>
            </div>
          </div>
        </section>

        {/* Education */}
        <section className="space-y-8">
          <SectionHeading icon={GraduationCap}>教育背景</SectionHeading>
          <motion.div {...fadeIn} className="bg-white p-8 rounded-3xl border border-stone-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h3 className="text-xl font-bold text-stone-800">北师香港浸会大学 (BNU-HKBU UIC)</h3>
                <p className="text-stone-500 mt-1">媒体与传播学 · 2023.09 - 2027.06 (在读)</p>
              </div>
              <div className="text-right">
                <span className="text-sm font-medium text-brand-primary bg-brand-soft px-3 py-1 rounded-full">
                  本科
                </span>
              </div>
            </div>
            <div className="mt-6">
              <p className="text-stone-600 leading-relaxed">
                <span className="font-medium text-stone-800">主修课程：</span>
                传播学理论、专题报道基础、纪录片制作、健康传播学、组织传播学
              </p>
            </div>
          </motion.div>
        </section>

        {/* Experience */}
        <section id="experience" className="space-y-12">
          <SectionHeading icon={Briefcase}>实习经历</SectionHeading>
          <div className="space-y-12">
            {[
              {
                company: "南方国际传播中心",
                role: "编辑部（IP Guangdong 频道）实习生",
                date: "2026.01 - 2026.04",
                points: [
                  "负责公众号选题策划与排版，承担中英文文案撰写与翻译工作。",
                  "制作海外传播短视频，TikTok 累计播放量突破 67K+，显著提升账号互动。",
                  "在对外传播语境下优化表达逻辑，确保内容符合国际传播规律。"
                ]
              },
              {
                company: "广东电网有限责任公司新闻中心",
                role: "网络部实习生",
                date: "2024.07 - 2024.08",
                points: [
                  "独立负责公众号推文全流程，撰写用电负荷创新高专题，浏览量过万。",
                  "剪辑制作主题短视频，作为官方视频号图文内容的重要视频补充。",
                  "输出多个内容创意，其中 1 个创意被成功采纳并执行。"
                ]
              }
            ].map((exp, index) => (
              <motion.div 
                key={index} 
                {...fadeIn}
                className="relative pl-8 before:absolute before:left-0 before:top-2 before:bottom-0 before:w-px before:bg-stone-200"
              >
                <div className="absolute left-[-4px] top-2 w-2 h-2 rounded-full bg-brand-primary" />
                <div className="flex flex-col md:flex-row justify-between mb-4">
                  <h3 className="text-xl font-bold text-stone-800">{exp.company}</h3>
                  <span className="text-sm text-stone-400 font-mono italic">{exp.date}</span>
                </div>
                <p className="text-brand-primary font-medium mb-4">{exp.role}</p>
                <ul className="space-y-3">
                  {exp.points.map((p, i) => (
                    <li key={i} className="flex gap-2 text-stone-600 leading-relaxed">
                      <ChevronRight className="w-4 h-4 mt-1.5 shrink-0 text-stone-300" />
                      {p}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="space-y-8">
          <SectionHeading icon={Award}>项目经历</SectionHeading>
          <motion.div 
            {...fadeIn}
            className="group relative bg-[#1c1917] text-white p-8 md:p-12 rounded-[2.5rem] overflow-hidden"
          >
            <div className="relative z-10 space-y-6">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-xs font-mono uppercase tracking-[0.2em] text-brand-primary/80">National Competition</span>
                  <h3 className="text-3xl font-serif mt-2">第十届中国数据新闻大赛</h3>
                </div>
                <Award className="w-12 h-12 text-brand-primary opacity-50" />
              </div>
              <p className="text-stone-400 max-w-2xl leading-relaxed">
                针对城乡文化资源不平衡现象，通过手提采集、清洗 20+ 重点城市统计数据，完成可视化作品。我独立完成了前端 HTML 代码编写与 AI 优化页面布局，将团队设计稿转化为交互式网页。
              </p>
              <div className="flex flex-wrap gap-4 pt-4 items-center">
                <span className="flex items-center gap-2 text-sm bg-white/10 px-4 py-2 rounded-full">
                  <Layout className="w-4 h-4" /> 可视化设计
                </span>
                <span className="flex items-center gap-2 text-sm bg-white/10 px-4 py-2 rounded-full">
                  <Code className="w-4 h-4" /> 前端开发
                </span>
                <span className="flex items-center gap-2 text-sm border border-brand-primary text-brand-primary px-4 py-2 rounded-full">
                  国家级一等奖
                </span>
                <a 
                  href="https://www.smartsowo.com/smartsowoapi/sw-api-uploaded/note/textarea-imgs/20251106213831.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm bg-brand-primary hover:opacity-90 text-white px-6 py-2 rounded-full transition-all"
                >
                  查看项目 <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
            <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-brand-primary/10 to-transparent pointer-events-none" />
          </motion.div>
        </section>

        {/* Skills */}
        <section id="skills" className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <motion.div {...fadeIn}>
            <SectionHeading icon={Layout}>技能 & 专长</SectionHeading>
            <div className="space-y-6">
              <div>
                <h4 className="text-sm font-mono text-stone-400 mb-4 tracking-widest">软件技能</h4>
                <div className="grid grid-cols-2 gap-y-4">
                  <div className="flex items-center gap-3">
                    <Video className="w-4 h-4 text-brand-primary" />
                    <span className="text-stone-700">PR / 达芬奇</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Video className="w-4 h-4 text-brand-primary" />
                    <span className="text-stone-700">剪映专业版</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Layout className="w-4 h-4 text-brand-primary" />
                    <span className="text-stone-700">Canva / 秀米</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Code className="w-4 h-4 text-brand-primary" />
                    <span className="text-stone-700">HTML / CSS 基础</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div {...fadeIn}>
            <SectionHeading icon={ExternalLink}>语言能力</SectionHeading>
            <div className="space-y-6">
              <div className="space-y-4">
                <div className="flex justify-between items-center border-b border-stone-100 pb-2">
                  <span className="text-stone-700">IELTS (雅思)</span>
                  <span className="font-serif font-bold text-stone-900 text-xl">7.5</span>
                </div>
                <div className="flex justify-between items-center border-b border-stone-100 pb-2">
                  <span className="text-stone-700">English CET-6</span>
                  <span className="text-stone-400 uppercase text-xs tracking-tighter">Certified</span>
                </div>
                <div className="flex justify-between items-center border-b border-stone-100 pb-2">
                  <span className="text-stone-700">English CET-4</span>
                  <span className="text-stone-400 uppercase text-xs tracking-tighter">Certified</span>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

      </main>

      <footer className="bg-stone-100 border-t border-stone-200 py-12 px-6 text-center">
        <div className="max-w-5xl mx-auto text-stone-500 text-sm">
          <p className="font-serif font-bold text-stone-800 text-lg">汤新桐 / Tang Xintong</p>
          <p className="mt-1">© 2026 Personal Portfolio. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
