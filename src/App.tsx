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
  Video, ChartColumn, Sparkles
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

function Tags({ items }: { items: string[] }) {
  return (
    <div className="mt-5 flex flex-wrap gap-2">
      {items.map(item => <span key={item} className="rounded-full bg-brand-soft px-3 py-1 text-sm text-brand-primary">{item}</span>)}
    </div>
  );
}

const papers = [
  {
    title: "AI 披露的可信度代价：广告诉求类型的调节作用",
    meta: "第 112 届美国传播学会（NCA）年会 · 会议论文录用｜第二作者",
    date: "2026.11 · 美国新奥尔良",
    question: "当消费者得知广告由 AI 生成时，他们是否仍然愿意相信广告所传递的信息？",
    method: "参与设计 2×2 组间实验，将 182 名参与者分为四组，比较有无 AI 标签、情感型与理性型广告诉求对消费者反应的影响。",
    result: "主导数据分析，使用 SPSS 与 PROCESS 进行多元方差分析、中介效应及调节中介效应检验。在情感型广告中，标注 AI 生成显著降低了受众对广告可信度的评价。在理性型广告中，这一效应未达到统计显著水平。研究为品牌评估不同广告场景下的 AI 披露效果提供了参考。",
    tags: ["SPSS", "PROCESS", "实验设计", "消费者洞察", "NCA 2026 录用"]
  },
  {
    title: "谁来定义话外之意？生成式 AI 介入下的人际沟通与意义解读",
    meta: "第一作者｜会议论文待投稿",
    date: "2026.12",
    question: "收到一条拿不准对方用意的消息时，人们为什么会先问 AI？",
    method: "通过 22 场半结构化深度访谈，结合主题分析法，研究用户何时求助于对话式 AI、如何在提示词中交代人际关系与对话背景，以及如何判断和采纳 AI 的解读。",
    result: "受访者会选择性地向 AI 描述情境，再结合自己对双方关系的了解判断回答是否可信。即使仍不确定对方的真实意图，一些用户也能从 AI 的回答中获得情绪支持，想好下一步如何回应。",
    tags: ["生成式 AI", "用户研究", "人机交互", "深度访谈", "定性分析"]
  }
];

export default function App() {
  const [photos, setPhotos] = React.useState(["1", "2", "3"]);
  const [failed, setFailed] = React.useState<string[]>([]);
  const visiblePhotos = photos.filter(id => !failed.includes(id));

  const rotateStack = () => {
    setPhotos((prev) => {
      const first = visiblePhotos[0];
      return first ? [...prev.filter(id => id !== first), first] : prev;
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
                保持好奇<br />
                <span className="text-brand-primary italic">让洞察发生</span>
              </h1>
            </motion.div>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-lg text-stone-600 leading-relaxed max-w-2xl"
            >
              我是汤新桐，目前就读于北师香港浸会大学（BNBU）媒体与传播学专业。我对人工智能与数字媒体的交汇充满热情，乐于探索新技术如何拓展内容创作、信息分析与沟通的可能性。
              <span className="block mt-4">从海外市场的用户行为到数字平台的传播机制，我习惯从数据中发现问题，在不同文化与消费语境中理解用户需求。我享受将复杂的信息转化为清晰的洞察，并通过创意与实践，让想法产生实际价值。</span>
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
            <button type="button" aria-label="切换个人照片" disabled={visiblePhotos.length < 2} className="relative w-full max-w-[240px] aspect-[3/4] cursor-pointer" onClick={rotateStack}>
              {!visiblePhotos.length && <span className="text-4xl text-brand-primary">汤新桐</span>}
              {visiblePhotos.map((src, index) => (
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
                    src={`./photos/${src}.webp`}
                    alt={`汤新桐的生活照 ${src}`}
                    className="object-cover w-full h-full"
                    onError={() => setFailed(ids => [...ids, src])}

                  />
                </motion.div>
              ))}
              <div className="absolute -bottom-10 left-0 right-0 text-center text-xs text-stone-400 font-mono italic">
                {visiblePhotos.length > 1 && "点击照片可以切换下一张 →"}
              </div>
            </button>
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
                company: "深圳传音控股股份有限公司",
                role: "海外社交媒体运营实习生（MovieBox）",
                date: "2026.06 - 2026.09",
                points: [
                  "负责 MovieBox 在东南亚、中东及非洲市场的短视频运营，结合平台推荐机制与用户偏好优化选题和剪辑，TikTok、Instagram 和 Facebook 跨平台预估播放量达 200 万次。",
                  "分析印度尼西亚、菲律宾及伊拉克用户的观影习惯与内容偏好，将不同市场的需求差异转化为本地化选题和分发策略。",
                  "参与 TikTok、Instagram、Facebook 及 YouTube 跨平台 UGC 活动策划与执行，优化创意素材分发和本地化运营流程，促进用户参与和社区留存。"
                ],
                tags: ["海外市场洞察", "用户行为分析", "内容本地化", "跨平台运营"]
              },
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
                {exp.tags && <Tags items={exp.tags} />}
              </motion.div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="space-y-8">
          <SectionHeading icon={Award}>项目经历</SectionHeading>
          {papers.map(paper => (
            <motion.article key={paper.title} {...fadeIn} className="mb-6 rounded-[2.5rem] border border-stone-200 bg-white p-7 md:p-12">
              <div className="flex flex-wrap justify-between gap-2 text-sm text-brand-primary">
                <strong>{paper.meta}</strong><span>{paper.date}</span>
              </div>
              <h3 className="mt-4 text-2xl md:text-3xl leading-snug font-bold">{paper.title}</h3>
              <p className="mt-6 text-lg font-medium">{paper.question}</p>
              <p className="mt-3 leading-relaxed text-stone-600">{paper.method}</p>
              <p className="mt-3 leading-relaxed text-stone-600">{paper.result}</p>
              <Tags items={paper.tags} />
            </motion.article>
          ))}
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
                围绕中国城市公共文化资源分配问题，采集、清洗并标准化 20 余座重点城市的公开统计数据，构建五维评价指标体系，揭示数字文化资源分配中的区域差异。独立完成前端 HTML 开发，并借助 AI 优化页面布局，将复杂数据转化为交互式可视化新闻作品。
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
              {[
                { icon: ChartColumn, label: "数据分析", tools: "SPSS、PROCESS、Power BI" },
                { icon: Sparkles, label: "AI 应用", tools: "AI 辅助内容创作、AI 辅助网页开发" },
                { icon: Video, label: "视觉与内容制作", tools: "Premiere Pro、DaVinci Resolve、剪映专业版、Canva、秀米" },
                { icon: Code, label: "前端开发", tools: "HTML、CSS 基础" }
              ].map(({ icon: Icon, label, tools }) => (
                <div key={label} className="flex gap-4">
                  <Icon className="mt-1 shrink-0 text-brand-primary" size={20} />
                  <div>
                    <h4 className="font-bold">{label}</h4>
                    <p className="mt-1 text-stone-600">{tools}</p>
                  </div>
                </div>
              ))}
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
