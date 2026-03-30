"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SkillCard } from "@/components/skill-card";
import { CategoryCard } from "@/components/category-card";
import { categories, skills } from "@/lib/mock-data";

export default function CategoriesPage() {
  return (
    <div className="min-h-screen pt-[72px]">
      {/* Header */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl font-bold text-[#FAFAFA] mb-4">全部分类</h1>
            <p className="text-lg text-[#A1A1AA]">
              浏览所有 Skill 分类，找到你需要的工具
            </p>
          </motion.div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="pb-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <CategoryCard {...category} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills by Category */}
      {categories.map((category, categoryIndex) => {
        const categorySkills = skills.filter((skill) => skill.categoryId === category.id);
        if (categorySkills.length === 0) return null;

        return (
          <section
            key={category.id}
            className={`py-16 px-4 sm:px-6 lg:px-8 ${categoryIndex % 2 === 0 ? "bg-[#12121A]/50" : ""}`}
          >
            <div className="mx-auto max-w-7xl">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{category.icon}</span>
                  <h2 className="text-2xl font-bold text-[#FAFAFA]">{category.name}</h2>
                  <span className="text-[#71717A]">({categorySkills.length})</span>
                </div>
                <Link href={`/categories/${category.id}`}>
                  <Button variant="ghost" className="text-[#6366F1] hover:text-[#6366F1]/80 hover:bg-[#6366F1]/10">
                    查看全部
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {categorySkills.slice(0, 4).map((skill) => (
                  <SkillCard key={skill.id} {...skill} />
                ))}
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
