"use client";

import { useState } from "react";
import { Upload, X, Plus, ExternalLink, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { categories } from "@/lib/mock-data";

export default function SubmitPage() {
  const [formData, setFormData] = useState({
    name: "",
    shortDescription: "",
    longDescription: "",
    category: "",
    tags: [] as string[],
    repository: "",
    installCommand: "",
    version: "1.0.0",
  });
  const [newTag, setNewTag] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleAddTag = () => {
    if (newTag && !formData.tags.includes(newTag) && formData.tags.length < 5) {
      setFormData({ ...formData, tags: [...formData.tags, newTag] });
      setNewTag("");
    }
  };

  const handleRemoveTag = (tag: string) => {
    setFormData({ ...formData, tags: formData.tags.filter((t) => t !== tag) });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen pt-[72px] flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-500/20 flex items-center justify-center">
            <Check className="w-10 h-10 text-green-500" />
          </div>
          <h1 className="text-3xl font-bold text-[#FAFAFA] mb-4">提交成功!</h1>
          <p className="text-[#A1A1AA] mb-8">感谢你的贡献!你的 Skill 已经提交审核，审核通过后将上线。</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button onClick={() => setIsSuccess(false)} variant="outline" className="border-white/10 text-[#FAFAFA]">继续提交</Button>
            <Button onClick={() => window.location.href = "/"} className="bg-[#6366F1] hover:bg-[#6366F1]/90 text-white">返回首页</Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-[72px]">
      <section className="py-12 px-4 sm:px-6 lg:px-8 border-b border-white/[0.06]">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-bold text-[#FAFAFA] mb-4">发布新 Skill</h1>
          <p className="text-lg text-[#A1A1AA]">分享你的创意，让更多人受益</p>
        </div>
      </section>

      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="bg-[#12121A] border border-white/[0.06] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#FAFAFA] mb-6">基本信息</h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-[#FAFAFA] mb-2">Skill 名称 <span className="text-[#EF4444]">*</span></label>
                  <Input type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} placeholder="例如: Weather Check" className="bg-[#0A0A0F] border-white/10 text-[#FAFAFA]" required />
                  <p className="mt-1 text-sm text-[#71717A]">简洁明了，易于搜索</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#FAFAFA] mb-2">简短描述 <span className="text-[#EF4444]">*</span></label>
                  <Input type="text" value={formData.shortDescription} onChange={(e) => setFormData({...formData, shortDescription: e.target.value})} placeholder="一句话描述你的 Skill" maxLength={120} className="bg-[#0A0A0F] border-white/10 text-[#FAFAFA]" required />
                  <p className="mt-1 text-sm text-[#71717A]">最多 120 字</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#FAFAFA] mb-2">详细描述 <span className="text-[#EF4444]">*</span></label>
                  <textarea value={formData.longDescription} onChange={(e) => setFormData({...formData, longDescription: e.target.value})} placeholder="详细介绍你的 Skill 的功能、用途和使用方法..." rows={6} className="w-full px-4 py-3 bg-[#0A0A0F] border border-white/10 rounded-lg text-[#FAFAFA] resize-none" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#FAFAFA] mb-2">分类 <span className="text-[#EF4444]">*</span></label>
                  <select value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})} className="w-full px-4 py-3 bg-[#0A0A0F] border border-white/10 rounded-lg text-[#FAFAFA]" required>
                    <option value="">请选择分类</option>
                    {categories.map((cat) => (<option key={cat.id} value={cat.id}>{cat.name}</option>))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#FAFAFA] mb-2">标签</label>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    {formData.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="bg-[#6366F1]/15 text-[#6366F1]">
                        {tag}
                        <button type="button" onClick={() => handleRemoveTag(tag)} className="ml-1"><X className="w-3 h-3" /></button>
                      </Badge>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <Input type="text" value={newTag} onChange={(e) => setNewTag(e.target.value)} onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), handleAddTag())} placeholder="添加标签" className="flex-1 bg-[#0A0A0F] border-white/10 text-[#FAFAFA]" />
                    <Button type="button" variant="outline" onClick={handleAddTag} disabled={formData.tags.length >= 5} className="border-white/10"><Plus className="w-4 h-4" /></Button>
                  </div>
                  <p className="mt-1 text-sm text-[#71717A]">最多 5 个标签</p>
                </div>
              </div>
            </div>

            <div className="bg-[#12121A] border border-white/[0.06] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#FAFAFA] mb-6">技术信息</h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-[#FAFAFA] mb-2">仓库地址 <span className="text-[#EF4444]">*</span></label>
                  <div className="relative">
                    <ExternalLink className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#71717A]" />
                    <Input type="url" value={formData.repository} onChange={(e) => setFormData({...formData, repository: e.target.value})} placeholder="https://github.com/username/repo" className="pl-12 bg-[#0A0A0F] border-white/10 text-[#FAFAFA]" required />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#FAFAFA] mb-2">安装命令</label>
                  <Input type="text" value={formData.installCommand} onChange={(e) => setFormData({...formData, installCommand: e.target.value})} placeholder="openclaw install skill-name" className="bg-[#0A0A0F] border-white/10 text-[#FAFAFA]" />
                  <p className="mt-1 text-sm text-[#71717A]">如与仓库名不同，请填写</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#FAFAFA] mb-2">版本号</label>
                  <Input type="text" value={formData.version} onChange={(e) => setFormData({...formData, version: e.target.value})} placeholder="1.0.0" className="bg-[#0A0A0F] border-white/10 text-[#FAFAFA]" />
                </div>
              </div>
            </div>

            <div className="bg-[#12121A] border border-white/[0.06] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[#FAFAFA] mb-6">媒体资源</h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-[#FAFAFA] mb-2">Skill 图标</label>
                  <div className="flex items-center gap-4">
                    <div className="w-20 h-20 rounded-xl bg-[#0A0A0F] border border-white/[0.06] flex items-center justify-center cursor-pointer hover:border-[#6366F1]/50">
                      <Upload className="w-8 h-8 text-[#71717A]" />
                    </div>
                    <div className="text-sm text-[#71717A]">
                      <p>支持 PNG, JPG, SVG</p>
                      <p>建议尺寸 512x512px，最大 2MB</p>
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#FAFAFA] mb-2">截图展示 (可选，最多 5 张)</label>
                  <div className="flex flex-wrap gap-4">
                    {[...Array(5)].map((_, i) => (
                      <div key={i} className="w-24 h-24 rounded-xl bg-[#0A0A0F] border border-white/[0.06] flex items-center justify-center cursor-pointer hover:border-[#6366F1]/50">
                        <Plus className="w-6 h-6 text-[#71717A]" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-center">
              <Button type="submit" size="lg" disabled={isSubmitting} className="h-14 px-12 bg-[#6366F1] hover:bg-[#6366F1]/90 text-white rounded-full font-semibold text-lg disabled:opacity-50">
                {isSubmitting ? "提交中..." : "提交审核"}
              </Button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}