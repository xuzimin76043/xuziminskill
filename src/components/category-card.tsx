"use client";

import Link from "next/link";
import { motion } from "framer-motion";

interface CategoryCardProps {
  id: string;
  name: string;
  icon: string;
  count: number;
  gradient: string;
}

export function CategoryCard({ id, name, icon, count, gradient }: CategoryCardProps) {
  return (
    <Link href={`/categories/${id}`}>
      <motion.div
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="group relative overflow-hidden rounded-2xl cursor-pointer aspect-[16/10]"
      >
        {/* Background Gradient */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-80 group-hover:opacity-100 transition-opacity duration-300`}
        />
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
        
        {/* Content */}
        <div className="absolute inset-0 p-6 flex flex-col justify-between">
          <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
            <span className="text-2xl">{icon}</span>
          </div>
          
          <div>
            <h3 className="text-xl font-semibold text-white mb-1">{name}</h3>
            <p className="text-sm text-white/80">{count} Skills</p>
          </div>
        </div>

        {/* Hover Glow */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-t from-white/10 to-transparent" />
        </div>
      </motion.div>
    </Link>
  );
}
