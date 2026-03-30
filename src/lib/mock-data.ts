// Mock data for Skill Market

export interface Skill {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  icon: string;
  category: string;
  categoryId: string;
  rating: number;
  installs: number;
  tags: string[];
  author: {
    name: string;
    username: string;
    avatar: string;
  };
  version: string;
  lastUpdated: string;
  installCommand: string;
  repository?: string;
  screenshots?: string[];
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  count: number;
  gradient: string;
}

export const categories: Category[] = [
  { id: "productivity", name: "生产力", icon: "⚡", count: 24, gradient: "from-[#6366F1] to-[#8B5CF6]" },
  { id: "dev-tools", name: "开发工具", icon: "🛠️", count: 18, gradient: "from-[#06B6D4] to-[#6366F1]" },
  { id: "data-analysis", name: "数据分析", icon: "📊", count: 12, gradient: "from-[#8B5CF6] to-[#EC4899]" },
  { id: "automation", name: "自动化", icon: "🤖", count: 9, gradient: "from-[#10B981] to-[#06B6D4]" },
  { id: "content-creation", name: "内容创作", icon: "✍️", count: 15, gradient: "from-[#F59E0B] to-[#EF4444]" },
  { id: "system-tools", name: "系统工具", icon: "⚙️", count: 21, gradient: "from-[#6366F1] to-[#06B6D4]" },
];

export const skills: Skill[] = [
  {
    id: "weather-check",
    name: "Weather Check",
    description: "获取全球任意城市的实时天气和预报信息",
    longDescription: "Weather Check 是一个强大的天气查询 Skill，支持获取全球任意城市的实时天气、7天预报、空气质量指数等信息。支持中英文城市名查询，自动识别用户位置。",
    icon: "🌤️",
    category: "生产力",
    categoryId: "productivity",
    rating: 4.8,
    installs: 12500,
    tags: ["天气", "查询", "实用"],
    author: { name: "天气小助手", username: "weather-helper", avatar: "🌤️" },
    version: "1.2.0",
    lastUpdated: "2026-03-25",
    installCommand: "openclaw install weather-check",
    repository: "https://github.com/example/weather-check",
  },
  {
    id: "stock-monitor",
    name: "Stock Monitor",
    description: "实时监控股票价格，支持多市场股票追踪",
    longDescription: "Stock Monitor 提供实时股票价格监控功能，支持 A股、港股、美股等多个市场。可设置价格提醒、查看 K 线图、获取公司财报数据。",
    icon: "📈",
    category: "数据分析",
    categoryId: "data-analysis",
    rating: 4.6,
    installs: 8900,
    tags: ["股票", "金融", "监控"],
    author: { name: "财经达人", username: "finance-pro", avatar: "📈" },
    version: "2.1.0",
    lastUpdated: "2026-03-28",
    installCommand: "openclaw install stock-monitor",
    repository: "https://github.com/example/stock-monitor",
  },
  {
    id: "github-manager",
    name: "GitHub Manager",
    description: "管理 GitHub 仓库、Issue 和 Pull Request",
    longDescription: "GitHub Manager 让你可以在聊天中直接管理 GitHub 仓库。查看仓库状态、创建 Issue、合并 PR、查看 CI/CD 状态，无需离开对话界面。",
    icon: "🐙",
    category: "开发工具",
    categoryId: "dev-tools",
    rating: 4.9,
    installs: 21000,
    tags: ["GitHub", "开发", "Git"],
    author: { name: "代码工匠", username: "code-craftsman", avatar: "🐙" },
    version: "3.0.1",
    lastUpdated: "2026-03-27",
    installCommand: "openclaw install github-manager",
    repository: "https://github.com/example/github-manager",
  },
  {
    id: "email-summarizer",
    name: "Email Summarizer",
    description: "自动总结邮件内容，提取关键信息",
    longDescription: "Email Summarizer 使用 AI 技术自动总结邮件内容，提取关键信息、待办事项和重要日期。支持 Gmail、Outlook 等主流邮箱。",
    icon: "📧",
    category: "生产力",
    categoryId: "productivity",
    rating: 4.7,
    installs: 15600,
    tags: ["邮件", "AI", "摘要"],
    author: { name: "效率专家", username: "efficiency-expert", avatar: "📧" },
    version: "1.5.0",
    lastUpdated: "2026-03-26",
    installCommand: "openclaw install email-summarizer",
    repository: "https://github.com/example/email-summarizer",
  },
  {
    id: "calendar-sync",
    name: "Calendar Sync",
    description: "同步多平台日历，智能提醒重要事件",
    longDescription: "Calendar Sync 支持同步 Google Calendar、Outlook、Apple Calendar 等多个平台的日历。智能识别重要事件，提供多种提醒方式。",
    icon: "📅",
    category: "生产力",
    categoryId: "productivity",
    rating: 4.5,
    installs: 11200,
    tags: ["日历", "同步", "提醒"],
    author: { name: "时间管理", username: "time-master", avatar: "📅" },
    version: "2.0.0",
    lastUpdated: "2026-03-24",
    installCommand: "openclaw install calendar-sync",
    repository: "https://github.com/example/calendar-sync",
  },
  {
    id: "code-reviewer",
    name: "Code Reviewer",
    description: "AI 驱动的代码审查助手",
    longDescription: "Code Reviewer 使用先进的 AI 模型分析代码，发现潜在问题、安全漏洞和性能瓶颈。支持多种编程语言，提供详细的改进建议。",
    icon: "🔍",
    category: "开发工具",
    categoryId: "dev-tools",
    rating: 4.8,
    installs: 18700,
    tags: ["代码审查", "AI", "开发"],
    author: { name: "代码医生", username: "code-doctor", avatar: "🔍" },
    version: "1.8.0",
    lastUpdated: "2026-03-29",
    installCommand: "openclaw install code-reviewer",
    repository: "https://github.com/example/code-reviewer",
  },
  {
    id: "data-visualizer",
    name: "Data Visualizer",
    description: "将数据转换为精美图表和可视化",
    longDescription: "Data Visualizer 支持将 CSV、JSON、Excel 等格式的数据转换为各种精美图表。支持折线图、柱状图、饼图、热力图等多种可视化类型。",
    icon: "📊",
    category: "数据分析",
    categoryId: "data-analysis",
    rating: 4.4,
    installs: 7600,
    tags: ["数据可视化", "图表", "分析"],
    author: { name: "数据艺术家", username: "data-artist", avatar: "📊" },
    version: "1.3.0",
    lastUpdated: "2026-03-23",
    installCommand: "openclaw install data-visualizer",
    repository: "https://github.com/example/data-visualizer",
  },
  {
    id: "task-automation",
    name: "Task Automation",
    description: "自动化重复性任务，提升工作效率",
    longDescription: "Task Automation 帮助你自动化日常重复性任务。支持定时任务、事件触发、条件判断等高级功能，让你的工作流更加高效。",
    icon: "⚙️",
    category: "自动化",
    categoryId: "automation",
    rating: 4.6,
    installs: 9800,
    tags: ["自动化", "效率", "工作流"],
    author: { name: "自动化大师", username: "auto-master", avatar: "⚙️" },
    version: "2.2.0",
    lastUpdated: "2026-03-22",
    installCommand: "openclaw install task-automation",
    repository: "https://github.com/example/task-automation",
  },
  {
    id: "content-writer",
    name: "Content Writer",
    description: "AI 辅助内容创作，生成高质量文章",
    longDescription: "Content Writer 使用先进的语言模型帮助你创作各种类型的内容。支持博客文章、社交媒体帖子、产品描述等多种写作场景。",
    icon: "✍️",
    category: "内容创作",
    categoryId: "content-creation",
    rating: 4.7,
    installs: 14300,
    tags: ["写作", "AI", "内容"],
    author: { name: "文案高手", username: "copy-master", avatar: "✍️" },
    version: "1.6.0",
    lastUpdated: "2026-03-21",
    installCommand: "openclaw install content-writer",
    repository: "https://github.com/example/content-writer",
  },
  {
    id: "system-monitor",
    name: "System Monitor",
    description: "监控系统资源使用情况，优化性能",
    longDescription: "System Monitor 实时监控 CPU、内存、磁盘、网络等系统资源使用情况。提供详细的性能分析报告和优化建议。",
    icon: "💻",
    category: "系统工具",
    categoryId: "system-tools",
    rating: 4.5,
    installs: 8200,
    tags: ["系统监控", "性能", "工具"],
    author: { name: "系统管理员", username: "sys-admin", avatar: "💻" },
    version: "1.4.0",
    lastUpdated: "2026-03-20",
    installCommand: "openclaw install system-monitor",
    repository: "https://github.com/example/system-monitor",
  },
  {
    id: "translation-pro",
    name: "Translation Pro",
    description: "专业级翻译工具，支持多语言和语境理解",
    longDescription: "Translation Pro 提供高质量的翻译服务，支持 100+ 种语言。不仅能翻译文字，还能理解语境，提供自然流畅的译文。",
    icon: "🌐",
    category: "生产力",
    categoryId: "productivity",
    rating: 4.8,
    installs: 19500,
    tags: ["翻译", "多语言", "AI"],
    author: { name: "语言学家", username: "linguist", avatar: "🌐" },
    version: "2.0.0",
    lastUpdated: "2026-03-19",
    installCommand: "openclaw install translation-pro",
    repository: "https://github.com/example/translation-pro",
  },
  {
    id: "pdf-processor",
    name: "PDF Processor",
    description: "PDF 文档处理工具，支持转换、合并、拆分",
    longDescription: "PDF Processor 提供全面的 PDF 文档处理功能。支持 PDF 转 Word、Excel、图片，以及合并、拆分、压缩、加密等操作。",
    icon: "📄",
    category: "生产力",
    categoryId: "productivity",
    rating: 4.6,
    installs: 10800,
    tags: ["PDF", "文档", "转换"],
    author: { name: "文档专家", username: "doc-expert", avatar: "📄" },
    version: "1.7.0",
    lastUpdated: "2026-03-18",
    installCommand: "openclaw install pdf-processor",
    repository: "https://github.com/example/pdf-processor",
  },
];

export const featuredSkills = skills.slice(0, 4);

export const stats = {
  totalSkills: 128,
  totalInstalls: 50000,
  activeUsers: 10000,
};