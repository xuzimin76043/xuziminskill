"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Star, Download } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface SkillCardProps {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: string;
  rating: number;
  installs: number;
  tags: string[];
}

export function SkillCard({
  id,
  name,
  description,
  icon,
  category,
  rating,
  installs,
  tags,
}: SkillCardProps) {
  const formatInstalls = (num: number) => {
    if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}k`;
    }
    return num.toString();
  };

  return (
    <Link href={`/skill/${id}`}>
      <motion.div
        whileHover={{ y: -4 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="group relative bg-[#12121A] border border-white/[0.06] rounded-xl p-6 cursor-pointer card-hover hover:border-[#6366F1]/50"
      >
        {/* Icon */}
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#6366F1]/20 to-[#8B5CF6]/20 flex items-center justify-center mb-4 group-hover:from-[#6366F1]/30 group-hover:to-[#8B5CF6]/30 transition-all duration-300">
          <span className="text-2xl">{icon}</span>
        </div>

        {/* Content */}
        <h3 className="text-lg font-semibold text-[#FAFAFA] mb-2 group-hover:text-[#6366F1] transition-colors duration-200">
          {name}
        </h3>
        <p className="text-sm text-[#A1A1AA] mb-4 line-clamp-2">{description}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {tags.slice(0, 2).map((tag) => (
            <Badge
              key={tag}
              variant="secondary"
              className="bg-[#6366F1]/15 text-[#6366F1] border-0 text-xs"
            >
              {tag}
            </Badge>
          ))}
        </div>

        {/* Stats */}
        <div className="flex items-center justify-between pt-4 border-t border-white/[0.06]">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1 text-[#71717A]">
              <Star className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]" />
              <span className="text-sm">{rating.toFixed(1)}</span>
            </div>
            <div className="flex items-center gap-1 text-[#71717A]">
              <Download className="w-4 h-4" />
              <span className="text-sm">{formatInstalls(installs)}</span>
            </div>
          </div>
          <span className="text-xs text-[#71717A]">{category}</span>
        </div>
      </motion.div>
    </Link>
  );
}
