"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Star,
  Download,
  Copy,
  Check,
  Calendar,
  User,
  ArrowLeft,
  Heart,
  ExternalLink,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { skills } from "@/lib/mock-data";
import { useState } from "react";

export default function SkillDetailPage() {
  const params = useParams();
  const skillId = params.id as string;
  const skill = skills.find((s) => s.id === skillId);
  const [copied, setCopied] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  if (!skill) {
    return (
      <div className="min-h-screen pt-[72px] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-[#FAFAFA] mb-4">Skill 未找到</h1>
          <p className="text-[#A1A1AA] mb-6">该 Skill 不存在或已被删除</p>
          <Link href="/">
            <Button className="bg-[#6366F1] hover:bg-[#6366F1]/90">
              <ArrowLeft className="w-4 h-4 mr-2" />
              返回首页
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(skill.installCommand);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formatInstalls = (num: number) => {
    if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}k`;
    }
    return num.toString();
  };

  return (
    <div className="min-h-screen pt-[72px]">
      {/* Breadcrumb */}
      <div className="border-b border-white/[0.06]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center gap-2 text-sm">
            <Link href="/" className="text-[#71717A] hover:text-[#FAFAFA] transition-colors">
              首页
            </Link>
            <span className="text-[#52525B]">/</span>
            <Link href="/categories" className="text-[#71717A] hover:text-[#FAFAFA] transition-colors">
              {skill.category}
            </Link>
            <span className="text-[#52525B]">/</span>
            <span className="text-[#FAFAFA]">{skill.name}</span>
          </nav>
        </div>
      </div>

      {/* Header */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 border-b border-white/[0.06]">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col md:flex-row md:items-start gap-6"
          >
            {/* Icon */}
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#6366F1]/20 to-[#8B5CF6]/20 flex items-center justify-center flex-shrink-0">
              <span className="text-4xl">{skill.icon}</span>
            </div>

            {/* Info */}
            <div className="flex-1">
              <div className="flex flex-col md:flex-row md:items-center gap-4 mb-4">
                <h1 className="text-3xl font-bold text-[#FAFAFA]">{skill.name}</h1>
                <div className="flex items-center gap-2">
                  <Badge className="bg-[#6366F1]/15 text-[#6366F1] border-0">
                    {skill.category}
                  </Badge>
                  <Badge variant="secondary" className="bg-white/5 text-[#A1A1AA] border-0">
                    v{skill.version}
                  </Badge>
                </div>
              </div>

              <p className="text-lg text-[#A1A1AA] mb-4">{skill.description}</p>

              <div className="flex flex-wrap items-center gap-6 text-sm">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]" />
                  <span className="text-[#FAFAFA] font-medium">{skill.rating.toFixed(1)}</span>
                </div>
                <div className="flex items-center gap-1 text-[#71717A]">
                  <Download className="w-4 h-4" />
                  <span>{formatInstalls(skill.installs)} 安装</span>
                </div>
                <div className="flex items-center gap-1 text-[#71717A]">
                  <Calendar className="w-4 h-4" />
                  <span>更新于 {skill.lastUpdated}</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setIsFavorite(!isFavorite)}
                className={`border-white/10 ${
                  isFavorite ? "text-red-500 bg-red-500/10" : "text-[#A1A1AA]"
                } hover:bg-white/5`}
              >
                <Heart className={`w-5 h-5 ${isFavorite ? "fill-current" : ""}`} />
              </Button>
              <Button className="bg-[#6366F1] hover:bg-[#6366F1]/90 text-white">
                <Download className="w-4 h-4 mr-2" />
                安装
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Install Command */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-[#12121A] border border-white/[0.06] rounded-xl p-6"
            >
              <h2 className="text-lg font-semibold text-[#FAFAFA] mb-4">安装命令</h2>
              <div className="relative">
                <pre className="bg-[#0A0A0F] border border-white/[0.06] rounded-lg p-4 font-mono text-sm text-[#FAFAFA] overflow-x-auto">
                  <code>{skill.installCommand}</code>
                </pre>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={handleCopy}
                  className="absolute top-2 right-2 text-[#71717A] hover:text-[#FAFAFA] hover:bg-white/5"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-green-500" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </Button>
              </div>
            </motion.div>

            {/* Description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h2 className="text-lg font-semibold text-[#FAFAFA] mb-4">详细介绍</h2>
              <div className="prose prose-invert max-w-none">
                <p className="text-[#A1A1AA] leading-relaxed">{skill.longDescription}</p>
              </div>
            </motion.div>

            {/* Tags */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <h2 className="text-lg font-semibold text-[#FAFAFA] mb-4">标签</h2>
              <div className="flex flex-wrap gap-2">
                {skill.tags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="secondary"
                    className="bg-white/5 text-[#A1A1AA] border-0 hover:bg-white/10 cursor-pointer"
                  >
                    #{tag}
                  </Badge>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-6">
            {/* Author */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-[#12121A] border border-white/[0.06] rounded-xl p-6"
            >
              <h3 className="text-sm font-semibold text-[#71717A] uppercase tracking-wider mb-4">
                作者
              </h3>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#6366F1]/20 to-[#8B5CF6]/20 flex items-center justify-center">
                  <span className="text-2xl">{skill.author.avatar}</span>
                </div>
                <div>
                  <div className="font-medium text-[#FAFAFA]">{skill.author.name}</div>
                  <div className="text-sm text-[#71717A]">@{skill.author.username}</div>
                </div>
              </div>
              <Button
                variant="outline"
                className="w-full mt-4 border-white/10 text-[#A1A1AA] hover:text-[#FAFAFA] hover:bg-white/5"
              >
                <User className="w-4 h-4 mr-2" />
                查看主页
              </Button>
            </motion.div>

            {/* Repository */}
            {skill.repository && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="bg-[#12121A] border border-white/[0.06] rounded-xl p-6"
              >
                <h3 className="text-sm font-semibold text-[#71717A] uppercase tracking-wider mb-4">
                  仓库
                </h3>
                <a
                  href={skill.repository}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-[#6366F1] hover:text-[#6366F1]/80 transition-colors"
                >
                  <ExternalLink className="w-5 h-5" />
                  <span className="text-sm truncate">{skill.repository.replace("https://github.com/", "")}</span>
                </a>
              </motion.div>
            )}

            {/* Version History */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-[#12121A] border border-white/[0.06] rounded-xl p-6"
            >
              <h3 className="text-sm font-semibold text-[#71717A] uppercase tracking-wider mb-4">
                版本历史
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-[#FAFAFA] font-medium">v{skill.version}</div>
                    <div className="text-sm text-[#71717A]">最新版本</div>
                  </div>
                  <Badge className="bg-green-500/15 text-green-500 border-0">最新</Badge>
                </div>
                <div className="h-px bg-white/[0.06]" />
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-[#A1A1AA]">v{parseFloat(skill.version) - 0.1}</div>
                    <div className="text-sm text-[#71717A]">2月前</div>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-[#A1A1AA]">v{parseFloat(skill.version) - 0.2}</div>
                    <div className="text-sm text-[#71717A]">4月前</div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Related Skills */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="bg-[#12121A] border border-white/[0.06] rounded-xl p-6"
            >
              <h3 className="text-sm font-semibold text-[#71717A] uppercase tracking-wider mb-4">
                相关 Skills
              </h3>
              <div className="space-y-3">
                {skills
                  .filter((s) => s.categoryId === skill.categoryId && s.id !== skill.id)
                  .slice(0, 3)
                  .map((relatedSkill) => (
                    <Link
                      key={relatedSkill.id}
                      href={`/skill/${relatedSkill.id}`}
                      className="flex items-center gap-3 p-2 -mx-2 rounded-lg hover:bg-white/5 transition-colors"
                    >
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#6366F1]/10 to-[#8B5CF6]/10 flex items-center justify-center flex-shrink-0">
                        <span className="text-lg">{relatedSkill.icon}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-[#FAFAFA] font-medium truncate">{relatedSkill.name}</div>
                        <div className="flex items-center gap-1 text-sm text-[#71717A]">
                          <Star className="w-3 h-3 fill-[#F59E0B] text-[#F59E0B]" />
                          <span>{relatedSkill.rating.toFixed(1)}</span>
                        </div>
                      </div>
                    </Link>
                  ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}