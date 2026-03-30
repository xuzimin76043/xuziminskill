"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Search, ArrowRight, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { SkillCard } from "@/components/skill-card";
import { CategoryCard } from "@/components/category-card";
import { skills, categories, featuredSkills, stats } from "@/lib/mock-data";

const popularTags = ["生产力", "开发工具", "数据分析", "AI", "自动化"];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden pt-[72px]">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#6366F1]/20 via-[#0A0A0F] to-[#8B5CF6]/20 animate-gradient" />
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20" />
        
        {/* Floating Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/4 left-1/4 w-64 h-64 bg-[#6366F1]/10 rounded-full blur-3xl"
          />
          <motion.div
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#8B5CF6]/10 rounded-full blur-3xl"
          />
        </div>

        {/* Content */}
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge className="mb-6 bg-[#6366F1]/15 text-[#6366F1] border-[#6366F1]/30 hover:bg-[#6366F1]/25">
              <Zap className="w-3 h-3 mr-1" />
              现已支持 OpenClaw
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-6"
          >
            <span className="text-[#FAFAFA]">发现、分享、安装</span>
            <br />
            <span className="gradient-text">强大的 AI Skills</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg sm:text-xl text-[#A1A1AA] mb-10 max-w-2xl mx-auto"
          >
            为 OpenClaw 和 AI 代理打造的技能市场
            <br className="hidden sm:block" />
            探索社区创作的强大工具，提升你的工作效率
          </motion.p>

          {/* Search Box */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8"
          >
            <div className="relative w-full sm:w-[400px]">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#71717A]" />
              <Input
                type="text"
                placeholder="搜索 Skills..."
                className="w-full h-14 pl-12 pr-4 bg-[#12121A]/80 border-white/10 rounded-full text-[#FAFAFA] placeholder:text-[#71717A] focus:border-[#6366F1] focus:ring-[#6366F1]/20 text-base"
              />
            </div>
            <Link href="/search">
              <Button
                size="lg"
                className="h-14 px-8 bg-[#6366F1] hover:bg-[#6366F1]/90 text-white rounded-full font-semibold animate-pulse-glow"
              >
                浏览全部
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </motion.div>

          {/* Popular Tags */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-wrap items-center justify-center gap-2"
          >
            <span className="text-sm text-[#71717A]">热门标签:</span>
            {popularTags.map((tag) => (
              <Link key={tag} href={`/search?tag=${tag}`}>
                <Badge
                  variant="secondary"
                  className="bg-white/5 text-[#A1A1AA] border-white/10 hover:bg-white/10 hover:text-[#FAFAFA] cursor-pointer transition-colors"
                >
                  #{tag}
                </Badge>
              </Link>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Skills Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold text-[#FAFAFA] mb-2">精选推荐</h2>
              <p className="text-[#A1A1AA]">社区最受欢迎的 Skills</p>
            </div>
            <Link href="/search">
              <Button variant="ghost" className="text-[#6366F1] hover:text-[#6366F1]/80 hover:bg-[#6366F1]/10">
                查看全部
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredSkills.map((skill) => (
              <SkillCard key={skill.id} {...skill} />
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#12121A]/50">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#FAFAFA] mb-2">按分类浏览</h2>
            <p className="text-[#A1A1AA]">找到你需要的 Skill 类型</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category) => (
              <CategoryCard key={category.id} {...category} />
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { value: stats.totalSkills, suffix: "+", label: "Skills" },
              { value: Math.floor(stats.totalInstalls / 1000), suffix: "K+", label: "安装次数" },
              { value: Math.floor(stats.activeUsers / 1000), suffix: "K+", label: "活跃用户" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-5xl sm:text-6xl font-bold gradient-text mb-2">
                  {stat.value}{stat.suffix}
                </div>
                <div className="text-[#A1A1AA] text-lg">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-[#FAFAFA] mb-4">
              准备好分享你的 Skill 了吗?
            </h2>
            <p className="text-lg text-[#A1A1AA] mb-8">
              加入社区，让你的创意帮助更多人
            </p>
            <Link href="/submit">
              <Button
                size="lg"
                className="h-14 px-10 bg-[#6366F1] hover:bg-[#6366F1]/90 text-white rounded-full font-semibold text-lg animate-pulse-glow"
              >
                发布你的 Skill
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#6366F1] to-[#8B5CF6] flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold gradient-text">Skill Market</span>
            </div>
            <div className="flex items-center gap-6">
              <Link href="/" className="text-[#71717A] hover:text-[#FAFAFA] transition-colors">
                首页
              </Link>
              <Link href="/categories" className="text-[#71717A] hover:text-[#FAFAFA] transition-colors">
                分类
              </Link>
              <Link href="/submit" className="text-[#71717A] hover:text-[#FAFAFA] transition-colors">
                发布
              </Link>
            </div>
            <div className="text-[#71717A] text-sm">
              © 2026 Skill Market
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}