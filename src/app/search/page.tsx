"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Search, Filter, Star, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SkillCard } from "@/components/skill-card";
import { skills, categories } from "@/lib/mock-data";

const sortOptions = [
  { value: "relevance", label: "相关度" },
  { value: "updated", label: "最近更新" },
  { value: "installs", label: "最多安装" },
  { value: "rating", label: "评分最高" },
];

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState("relevance");
  const [minRating, setMinRating] = useState(0);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const filteredSkills = useMemo(() => {
    let result = skills;

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (skill) =>
          skill.name.toLowerCase().includes(query) ||
          skill.description.toLowerCase().includes(query) ||
          skill.tags.some((tag) => tag.toLowerCase().includes(query))
      );
    }

    // Filter by categories
    if (selectedCategories.length > 0) {
      result = result.filter((skill) => selectedCategories.includes(skill.categoryId));
    }

    // Filter by rating
    if (minRating > 0) {
      result = result.filter((skill) => skill.rating >= minRating);
    }

    // Sort
    switch (sortBy) {
      case "updated":
        result = [...result].sort((a, b) => new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime());
        break;
      case "installs":
        result = [...result].sort((a, b) => b.installs - a.installs);
        break;
      case "rating":
        result = [...result].sort((a, b) => b.rating - a.rating);
        break;
      default:
        // relevance - keep original order
        break;
    }

    return result;
  }, [searchQuery, selectedCategories, sortBy, minRating]);

  const toggleCategory = (categoryId: string) => {
    setSelectedCategories((prev) =>
      prev.includes(categoryId)
        ? prev.filter((id) => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setMinRating(0);
    setSortBy("relevance");
  };

  return (
    <div className="min-h-screen pt-[72px]">
      {/* Header */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 border-b border-white/[0.06]">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-3xl font-bold text-[#FAFAFA] mb-2">搜索 Skills</h1>
            <p className="text-[#A1A1AA]">找到 {filteredSkills.length} 个相关 Skills</p>
          </motion.div>

          {/* Search Bar */}
          <div className="mt-6 relative max-w-2xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#71717A]" />
            <Input
              type="text"
              placeholder="搜索 Skills..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-12 pl-12 pr-4 bg-[#12121A] border-white/10 rounded-xl text-[#FAFAFA] placeholder:text-[#71717A] focus:border-[#6366F1] focus:ring-[#6366F1]/20"
            />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Mobile Filter Toggle */}
          <div className="lg:hidden">
            <Button
              variant="outline"
              onClick={() => setShowMobileFilters(!showMobileFilters)}
              className="w-full border-white/10 text-[#FAFAFA] hover:bg-white/5"
            >
              <Filter className="w-4 h-4 mr-2" />
              筛选
              {(selectedCategories.length > 0 || minRating > 0) && (
                <Badge className="ml-2 bg-[#6366F1] text-white">
                  {selectedCategories.length + (minRating > 0 ? 1 : 0)}
                </Badge>
              )}
            </Button>
          </div>

          {/* Filters Sidebar */}
          <motion.aside
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className={`lg:w-64 flex-shrink-0 ${showMobileFilters ? "block" : "hidden lg:block"}`}
          >
            <div className="space-y-8">
              {/* Categories */}
              <div>
                <h3 className="text-sm font-semibold text-[#FAFAFA] mb-4">分类</h3>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <label
                      key={category.id}
                      className="flex items-center gap-3 cursor-pointer group"
                    >
                      <div
                        className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${
                          selectedCategories.includes(category.id)
                            ? "bg-[#6366F1] border-[#6366F1]"
                            : "border-white/20 group-hover:border-white/40"
                        }`}
                        onClick={() => toggleCategory(category.id)}
                      >
                        {selectedCategories.includes(category.id) && (
                          <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path
                              fillRule="evenodd"
                              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                        )}
                      </div>
                      <span className="text-[#A1A1AA] group-hover:text-[#FAFAFA] transition-colors">
                        {category.name}
                      </span>
                      <span className="text-[#71717A] text-sm ml-auto">({category.count})</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Rating */}
              <div>
                <h3 className="text-sm font-semibold text-[#FAFAFA] mb-4">评分</h3>
                <div className="space-y-2">
                  {[4, 3, 2, 1].map((rating) => (
                    <label
                      key={rating}
                      className="flex items-center gap-3 cursor-pointer group"
                    >
                      <div
                        className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${
                          minRating === rating
                            ? "bg-[#6366F1] border-[#6366F1]"
                            : "border-white/20 group-hover:border-white/40"
                        }`}
                        onClick={() => setMinRating(minRating === rating ? 0 : rating)}
                      >
                        {minRating === rating && (
                          <div className="w-2 h-2 rounded-full bg-white" />
                        )}
                      </div>
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < rating ? "fill-[#F59E0B] text-[#F59E0B]" : "text-[#71717A]"
                            }`}
                          />
                        ))}
                        <span className="text-[#71717A] text-sm ml-2">及以上</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Sort */}
              <div>
                <h3 className="text-sm font-semibold text-[#FAFAFA] mb-4">排序</h3>
                <div className="space-y-2">
                  {sortOptions.map((option) => (
                    <label
                      key={option.value}
                      className="flex items-center gap-3 cursor-pointer group"
                    >
                      <div
                        className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${
                          sortBy === option.value
                            ? "bg-[#6366F1] border-[#6366F1]"
                            : "border-white/20 group-hover:border-white/40"
                        }`}
                        onClick={() => setSortBy(option.value)}
                      >
                        {sortBy === option.value && <div className="w-2 h-2 rounded-full bg-white" />}
                      </div>
                      <span className="text-[#A1A1AA] group-hover:text-[#FAFAFA] transition-colors">
                        {option.label}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Clear Filters */}
              {(selectedCategories.length > 0 || minRating > 0 || sortBy !== "relevance") && (
                <Button
                  variant="ghost"
                  onClick={clearFilters}
                  className="w-full text-[#71717A] hover:text-[#FAFAFA] hover:bg-white/5"
                >
                  <X className="w-4 h-4 mr-2" />
                  清除筛选
                </Button>
              )}
            </div>
          </motion.aside>

          {/* Results */}
          <div className="flex-1">
            {filteredSkills.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredSkills.map((skill, index) => (
                  <motion.div
                    key={skill.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    <SkillCard {...skill} />
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-[#12121A] flex items-center justify-center">
                  <Search className="w-10 h-10 text-[#71717A]" />
                </div>
                <h3 className="text-xl font-semibold text-[#FAFAFA] mb-2">未找到相关 Skills</h3>
                <p className="text-[#A1A1AA] mb-6">尝试其他关键词或清除筛选条件</p>
                <Button
                  variant="outline"
                  onClick={clearFilters}
                  className="border-white/10 text-[#FAFAFA] hover:bg-white/5"
                >
                  清除筛选
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}