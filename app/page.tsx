"use client"

import { useState, useEffect, createContext, useContext } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Gauge,
  Sparkles,
  Shield,
  Trash2,
  Zap,
  History,
  Download,
  Github,
  ChevronRight,
  Monitor,
  Terminal,
  Check,
  Menu,
  X,
  ExternalLink,
  Activity,
  Globe,
  Maximize2,
  ChevronLeft,
  Play,
  Pause,
} from "lucide-react"

// Language Context
type Language = "en" | "vi"
const LanguageContext = createContext<{
  lang: Language
  setLang: (lang: Language) => void
}>({ lang: "vi", setLang: () => {} })

const translations = {
  nav: {
    features: { en: "Features", vi: "Tính năng" },
    showcase: { en: "Showcase", vi: "Giới thiệu" },
    install: { en: "Install", vi: "Cài đặt" },
    download: { en: "DOWNLOAD", vi: "TẢI XUỐNG" },
  },
  hero: {
    badge: { en: "WINDOWS • LINUX • CROSS-PLATFORM", vi: "WINDOWS • LINUX • ĐA NỀN TẢNG" },
    tagline: { en: "System Optimization, Redefined.", vi: "Tối ưu Hệ thống, Định nghĩa lại." },
    description: {
      en: "Next-gen system cleaner & performance optimizer. Cyberpunk interface, AI-powered security scanning, smart Game Mode. No data collection. Open source.",
      vi: "Công cụ dọn dẹp & tối ưu hiệu năng thế hệ mới. Giao diện cyberpunk, quét bảo mật AI-powered, Game Mode thông minh. Không thu thập dữ liệu. Mã nguồn mở.",
    },
    downloadWin: { en: "DOWNLOAD FOR WINDOWS", vi: "TẢI VỀ CHO WINDOWS" },
    installLinux: { en: "INSTALL ON LINUX", vi: "CÀI ĐẶT TRÊN LINUX" },
    viewSource: { en: "VIEW SOURCE", vi: "XEM MÃ NGUỒN" },
  },
  features: {
    title: { en: "POWERFUL TOOLS", vi: "CÔNG CỤ MẠNH MẼ" },
    subtitle: {
      en: "Complete toolkit for Windows & Linux. From smart cleaning to deep security scanning.",
      vi: "Bộ công cụ hoàn chỉnh cho Windows & Linux. Từ dọn dẹp thông minh đến quét bảo mật chuyên sâu.",
    },
  },
  showcase: {
    title: { en: "SEE IT IN ACTION", vi: "XEM HOẠT ĐỘNG" },
    clickToEnlarge: { en: "Click image to enlarge", vi: "Nhấn vào ảnh để phóng to" },
  },
  security: {
    title: { en: "YOUR DATA STAYS YOURS", vi: "DỮ LIỆU CỦA BẠN LÀ CỦA BẠN" },
    subtitle: {
      en: "CyberClean is designed with a privacy-first philosophy. No data collection, admin rights limited to necessary scope.",
      vi: "CyberClean được thiết kế với triết lý privacy-first. Không thu thập bất kỳ dữ liệu nào, quyền admin chỉ giới hạn trong phạm vi cần thiết.",
    },
  },
  compatibility: {
    title: { en: "RUNS EVERYWHERE", vi: "CHẠY MỌI NƠI" },
    subtitle: {
      en: "Full support for Windows 10/11 and popular Linux distros with corresponding package managers.",
      vi: "Hỗ trợ đầy đủ Windows 10/11 và các distro Linux phổ biến với package manager tương ứng.",
    },
  },
  install: {
    title: { en: "GET STARTED", vi: "BẮT ĐẦU" },
    subtitle: {
      en: "Simple installation with just one command on Linux or download installer for Windows.",
      vi: "Cài đặt đơn giản chỉ với một lệnh trên Linux hoặc tải installer cho Windows.",
    },
    linuxTitle: { en: "One-Line Install", vi: "Cài đặt một lệnh" },
    linuxSubtitle: { en: "Automatic installation with official script", vi: "Cài đặt tự động với script chính thức" },
    viewInstructions: { en: "VIEW INSTRUCTIONS", vi: "XEM HƯỚNG DẪN" },
    windowsTitle: { en: "Download Installer", vi: "Tải Installer" },
    windowsSubtitle: { en: "Windows 10/11, including ARM64", vi: "Windows 10/11, bao gồm ARM64" },
    downloadExe: { en: "DOWNLOAD .EXE", vi: "TẢI .EXE" },
  },
  footer: {
    madeBy: { en: "Made with coffee by vuphitung", vi: "Làm với cà phê bởi vuphitung" },
  },
  lightbox: {
    close: { en: "Close", vi: "Đóng" },
  },
}

const features = [
  {
    id: "dashboard",
    icon: Gauge,
    title: { en: "Dashboard", vi: "Bảng điều khiển" },
    description: {
      en: "Live system monitoring with CPU, RAM, Temperature, Network I/O. Auto-refresh every 4 seconds.",
      vi: "Giám sát hệ thống real-time với CPU, RAM, Nhiệt độ, Mạng. Tự làm mới mỗi 4 giây.",
    },
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/dashboard-J9jjQvOkd3aixkIJqJ6d7bBtLh9Izd.png",
    tag: "REAL-TIME",
    tagColor: "cyan",
    highlights: {
      en: ["CPU / RAM / Swap / Temperature", "Top processes with one-click kill", "Disk usage per partition", "System uptime tracking"],
      vi: ["CPU / RAM / Swap / Nhiệt độ", "Process hàng đầu với nút kill", "Sử dụng ổ đĩa theo phân vùng", "Theo dõi thời gian hoạt động"],
    },
  },
  {
    id: "clean",
    icon: Sparkles,
    title: { en: "Smart Clean", vi: "Dọn dẹp Thông minh" },
    description: {
      en: "Dry-run preview before any deletion. Every action logged. Targets labeled Safe / Caution / Danger.",
      vi: "Xem trước trước khi xóa. Mọi thao tác được ghi log. Gắn nhãn An toàn / Cẩn thận / Nguy hiểm.",
    },
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/clean-3ERljHx4ENKjGNkVbTDqWT71UJ1DlT.png",
    tag: "SAFE",
    tagColor: "green",
    highlights: {
      en: ["Temp files & cache cleanup", "Browser cache (Chrome, Edge, Firefox...)", "Windows Update & Delivery Optimization", "Package manager cache (pacman, apt, dnf)"],
      vi: ["Dọn dẹp file tạm & cache", "Cache trình duyệt (Chrome, Edge, Firefox...)", "Windows Update & Delivery Optimization", "Cache package manager (pacman, apt, dnf)"],
    },
  },
  {
    id: "scanner",
    icon: Shield,
    title: { en: "Security Scanner", vi: "Quét Bảo mật" },
    description: {
      en: "Read-only deep scan — nothing deleted automatically. Multi-dimensional threat scoring matrix.",
      vi: "Quét chỉ đọc — không tự xóa. Ma trận chấm điểm đa chiều cho từng mối đe dọa.",
    },
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/scanner-UBLFWYepVeqbW7WxQsx9ikfcWOyKAP.png",
    tag: "SECURE",
    tagColor: "cyan",
    highlights: {
      en: ["Malware & crypto miner detection", "Reverse shell & cron backdoors", "SUID/SGID binary scan", "Hosts file hijack detection"],
      vi: ["Phát hiện malware & crypto miner", "Quét reverse shell & cron backdoor", "Quét binary SUID/SGID", "Phát hiện chiếm quyền hosts file"],
    },
  },
  {
    id: "uninstaller",
    icon: Trash2,
    title: { en: "App Uninstaller", vi: "Gỡ cài đặt" },
    description: {
      en: "Clean uninstall with full metadata. Shows size, version, source for every app.",
      vi: "Gỡ sạch với đầy đủ metadata. Hiển thị dung lượng, phiên bản, nguồn cài.",
    },
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/uninstaller-KQJFqgEnBny5xF9uN8PaQ1yZp9drRd.png",
    tag: "CLEAN",
    tagColor: "yellow",
    highlights: {
      en: ["Windows registry integration", "Linux package manager support", "Batch uninstall capability", "Live progress logging"],
      vi: ["Tích hợp registry Windows", "Hỗ trợ package manager Linux", "Gỡ nhiều app cùng lúc", "Log tiến trình trực tiếp"],
    },
  },
  {
    id: "booster",
    icon: Zap,
    title: { en: "System Booster", vi: "Tăng tốc Hệ thống" },
    description: {
      en: "Performance optimization without crashes. Game Mode, Eco Mode, Smart Boost auto-detection.",
      vi: "Tối ưu hiệu năng không gây crash. Game Mode, Eco Mode, Smart Boost tự động.",
    },
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/booster-22dlZ2ovIxgURNUddfZaCGMncvo9Y5.png",
    tag: "POWER",
    tagColor: "cyan",
    highlights: {
      en: ["Free RAM instantly", "CPU Priority Mode (Game/Eco)", "GPU & Shader cache clear", "Kill background bloat"],
      vi: ["Giải phóng RAM ngay", "Chế độ ưu tiên CPU (Game/Eco)", "Xóa cache GPU & Shader", "Diệt process nền"],
    },
  },
  {
    id: "history",
    icon: History,
    title: { en: "History Log", vi: "Lịch sử" },
    description: {
      en: "Complete audit trail of every session. Track freed space and deleted items over time.",
      vi: "Audit trail đầy đủ mọi phiên làm việc. Theo dõi dung lượng giải phóng theo thời gian.",
    },
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/history-ouxUYEbL8w06V1bBvUctMcx8hUpOtG.png",
    tag: "AUDIT",
    tagColor: "green",
    highlights: {
      en: ["Session-by-session tracking", "Disk before/after comparison", "Full deletion log", "JSON export support"],
      vi: ["Theo dõi theo phiên", "So sánh ổ đĩa trước/sau", "Log xóa đầy đủ", "Hỗ trợ xuất JSON"],
    },
  },
]

const compatibility = [
  { os: "Windows 10/11", icon: Monitor, note: "Full support + EcoQoS" },
  { os: "Arch / Manjaro", icon: Terminal, note: "pacman" },
  { os: "Ubuntu / Debian", icon: Terminal, note: "apt" },
  { os: "Fedora / CentOS", icon: Terminal, note: "dnf" },
]

// Language Switcher Component
function LanguageSwitcher() {
  const { lang, setLang } = useContext(LanguageContext)
  const [open, setOpen] = useState(false)

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-3 py-1.5 border border-border rounded hover:border-primary/50 transition-colors"
      >
        <Globe className="w-4 h-4 text-primary" />
        <span className="text-sm font-mono text-foreground">{lang.toUpperCase()}</span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full mt-2 right-0 bg-card border border-border rounded shadow-lg overflow-hidden z-50"
          >
            <button
              onClick={() => { setLang("en"); setOpen(false) }}
              className={`w-full px-4 py-2 text-sm font-mono text-left hover:bg-primary/10 transition-colors flex items-center gap-2 ${lang === "en" ? "text-primary" : "text-foreground"}`}
            >
              <span>EN</span>
              <span className="text-muted-foreground">English</span>
            </button>
            <button
              onClick={() => { setLang("vi"); setOpen(false) }}
              className={`w-full px-4 py-2 text-sm font-mono text-left hover:bg-primary/10 transition-colors flex items-center gap-2 ${lang === "vi" ? "text-primary" : "text-foreground"}`}
            >
              <span>VI</span>
              <span className="text-muted-foreground">Tiếng Việt</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

// Lightbox Component
function Lightbox({ 
  image, 
  title, 
  description, 
  highlights, 
  onClose, 
  onPrev, 
  onNext 
}: { 
  image: string
  title: string
  description: string
  highlights: string[]
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}) {
  const { lang } = useContext(LanguageContext)
  
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
      if (e.key === "ArrowLeft") onPrev()
      if (e.key === "ArrowRight") onNext()
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [onClose, onPrev, onNext])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-xl flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="relative w-full max-w-7xl max-h-[90vh] overflow-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 bg-card border border-border rounded-full flex items-center justify-center hover:border-primary transition-colors"
        >
          <X className="w-5 h-5 text-foreground" />
        </button>

        {/* Navigation arrows */}
        <button
          onClick={onPrev}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-card border border-border rounded-full flex items-center justify-center hover:border-primary transition-colors"
        >
          <ChevronLeft className="w-6 h-6 text-foreground" />
        </button>
        <button
          onClick={onNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-card border border-border rounded-full flex items-center justify-center hover:border-primary transition-colors"
        >
          <ChevronRight className="w-6 h-6 text-foreground" />
        </button>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Large Image */}
          <div className="lg:col-span-2">
            <div className="border border-primary/30 rounded-lg overflow-hidden glow-cyan">
              <div className="bg-card border-b border-border px-4 py-2 flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-destructive" />
                <div className="w-3 h-3 rounded-full bg-yellow" />
                <div className="w-3 h-3 rounded-full bg-accent" />
                <span className="ml-auto mr-auto text-xs font-mono text-muted-foreground">{title}</span>
              </div>
              <img
                src={image}
                alt={title}
                className="w-full h-auto"
              />
            </div>
          </div>

          {/* Details Panel */}
          <div className="lg:col-span-1 flex flex-col justify-center">
            <h3 className="text-3xl font-black text-foreground mb-4">{title}</h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">{description}</p>
            <ul className="space-y-3">
              {highlights.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-foreground">
                  <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-muted-foreground mt-6 font-mono">
              {lang === "en" ? "Use arrow keys to navigate • ESC to close" : "Dùng phím mũi tên để chuyển • ESC để đóng"}
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function CyberCleanLanding() {
  const [lang, setLang] = useState<Language>("vi")
  const [activeFeature, setActiveFeature] = useState(0)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)
  const [autoPlay, setAutoPlay] = useState(true)

  const t = (key: keyof typeof translations, subKey: string) => {
    const section = translations[key] as Record<string, { en: string; vi: string }>
    return section[subKey]?.[lang] || ""
  }

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Auto slide - 10 seconds interval (slower)
  useEffect(() => {
    if (!autoPlay) return
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % features.length)
    }, 10000)
    return () => clearInterval(interval)
  }, [autoPlay])

  const openLightbox = (index: number) => {
    setLightboxIndex(index)
    setLightboxOpen(true)
    setAutoPlay(false)
  }

  const closeLightbox = () => {
    setLightboxOpen(false)
    setAutoPlay(true)
  }

  const nextLightbox = () => {
    setLightboxIndex((prev) => (prev + 1) % features.length)
  }

  const prevLightbox = () => {
    setLightboxIndex((prev) => (prev - 1 + features.length) % features.length)
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      <div className="min-h-screen bg-background grid-pattern">
        {/* Lightbox */}
        <AnimatePresence>
          {lightboxOpen && (
            <Lightbox
              image={features[lightboxIndex].image}
              title={features[lightboxIndex].title[lang]}
              description={features[lightboxIndex].description[lang]}
              highlights={features[lightboxIndex].highlights[lang]}
              onClose={closeLightbox}
              onPrev={prevLightbox}
              onNext={nextLightbox}
            />
          )}
        </AnimatePresence>

        {/* Navigation */}
        <nav
          className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
            scrolled ? "bg-background/90 backdrop-blur-xl border-b border-border" : "bg-transparent"
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              {/* Logo */}
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 border border-primary rounded flex items-center justify-center glow-cyan">
                  <span className="text-primary font-mono text-sm font-bold">CL</span>
                </div>
                <span className="font-bold text-lg tracking-wider">
                  <span className="text-primary text-glow-cyan">CYBER</span>
                  <span className="text-foreground">CLEAN</span>
                </span>
                <span className="hidden sm:block text-muted-foreground text-xs font-mono ml-2">v3.0.1</span>
              </div>

              {/* Desktop Nav */}
              <div className="hidden md:flex items-center gap-8">
                <a href="#features" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
                  {t("nav", "features")}
                </a>
                <a href="#showcase" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
                  {t("nav", "showcase")}
                </a>
                <a href="#install" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
                  {t("nav", "install")}
                </a>
                <a
                  href="https://github.com/vuphitung/CyberClean"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
                >
                  <Github className="w-4 h-4" />
                  GitHub
                </a>
              </div>

              {/* Language Switcher & CTA */}
              <div className="hidden md:flex items-center gap-4">
                <LanguageSwitcher />
                <a
                  href="#install"
                  className="clip-cyber bg-primary text-primary-foreground px-5 py-2 text-sm font-bold tracking-wider hover:glow-cyan transition-all"
                >
                  {t("nav", "download")}
                </a>
              </div>

              {/* Mobile Menu Button */}
              <div className="md:hidden flex items-center gap-2">
                <LanguageSwitcher />
                <button className="text-foreground p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                  {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="md:hidden bg-background/95 backdrop-blur-xl border-b border-border"
              >
                <div className="px-4 py-4 space-y-4">
                  <a href="#features" className="block text-sm font-medium text-muted-foreground hover:text-primary">
                    {t("nav", "features")}
                  </a>
                  <a href="#showcase" className="block text-sm font-medium text-muted-foreground hover:text-primary">
                    {t("nav", "showcase")}
                  </a>
                  <a href="#install" className="block text-sm font-medium text-muted-foreground hover:text-primary">
                    {t("nav", "install")}
                  </a>
                  <a href="https://github.com/vuphitung/CyberClean" className="block text-sm font-medium text-muted-foreground hover:text-primary">
                    GitHub
                  </a>
                  <a href="#install" className="clip-cyber bg-primary text-primary-foreground px-5 py-2 text-sm font-bold tracking-wider inline-block">
                    {t("nav", "download")}
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>

        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center pt-16 px-4 overflow-hidden">
          {/* Glow effect */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />

          <div className="relative z-10 max-w-6xl mx-auto text-center">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 px-4 py-1.5 rounded-full mb-8"
            >
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              <span className="text-xs font-mono text-primary tracking-wider">{t("hero", "badge")}</span>
            </motion.div>

            {/* Main Title */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight mb-4"
            >
              <span className="text-primary text-glow-cyan">CYBER</span>
              <span className="text-foreground">CLEAN</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl sm:text-2xl lg:text-3xl font-light text-muted-foreground tracking-widest uppercase mb-6"
            >
              {t("hero", "tagline")}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
            >
              {t("hero", "description")}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
            >
              <a
                href="https://github.com/vuphitung/CyberClean/releases/latest"
                target="_blank"
                rel="noopener noreferrer"
                className="clip-cyber bg-primary text-primary-foreground px-8 py-3 text-sm font-bold tracking-wider flex items-center gap-2 hover:glow-cyan transition-all"
              >
                <Download className="w-4 h-4" />
                {t("hero", "downloadWin")}
              </a>
              <a
                href="#install"
                className="clip-cyber bg-accent text-accent-foreground px-8 py-3 text-sm font-bold tracking-wider flex items-center gap-2 hover:glow-green transition-all"
              >
                <Terminal className="w-4 h-4" />
                {t("hero", "installLinux")}
              </a>
              <a
                href="https://github.com/vuphitung/CyberClean"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-border hover:border-primary px-8 py-3 text-sm font-bold tracking-wider flex items-center gap-2 transition-all"
              >
                <Github className="w-4 h-4" />
                {t("hero", "viewSource")}
              </a>
            </motion.div>

            {/* Hero Screenshot */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="relative max-w-5xl mx-auto cursor-pointer group"
              onClick={() => openLightbox(0)}
            >
              <div className="border border-primary/30 rounded-lg overflow-hidden glow-cyan">
                {/* Window titlebar */}
                <div className="bg-card border-b border-border px-4 py-2 flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-destructive" />
                  <div className="w-3 h-3 rounded-full bg-yellow" />
                  <div className="w-3 h-3 rounded-full bg-accent" />
                  <span className="ml-auto mr-auto text-xs font-mono text-muted-foreground">CyberClean v3.0.1 — Dashboard</span>
                  <Maximize2 className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/dashboard-J9jjQvOkd3aixkIJqJ6d7bBtLh9Izd.png"
                  alt="CyberClean Dashboard"
                  className="w-full group-hover:scale-[1.02] transition-transform duration-300"
                />
              </div>
              <div className="absolute inset-0 flex items-center justify-center bg-background/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg">
                <span className="text-sm font-mono text-primary">{t("showcase", "clickToEnlarge")}</span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Features Grid */}
        <section id="features" className="py-24 px-4">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <span className="text-xs font-mono text-primary tracking-widest">// FEATURES</span>
              <h2 className="text-4xl sm:text-5xl font-black mt-4 mb-4">
                <span className="text-foreground">{lang === "en" ? "POWERFUL " : "CÔNG CỤ "}</span>
                <span className="text-primary text-glow-cyan">{lang === "en" ? "TOOLS" : "MẠNH MẼ"}</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                {t("features", "subtitle")}
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border rounded-lg overflow-hidden">
              {features.map((feature, i) => (
                <motion.div
                  key={feature.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-card p-6 hover:bg-secondary/50 transition-all group cursor-pointer relative overflow-hidden"
                  onClick={() => {
                    setActiveFeature(i)
                    document.getElementById("showcase")?.scrollIntoView({ behavior: "smooth" })
                  }}
                >
                  {/* Top accent line */}
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 border border-primary/30 bg-primary/5 flex items-center justify-center clip-cyber shrink-0">
                      <feature.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-bold text-foreground group-hover:text-primary transition-colors">{feature.title[lang]}</h3>
                        <span
                          className={`text-[10px] font-mono px-2 py-0.5 border ${
                            feature.tagColor === "cyan"
                              ? "border-primary/50 text-primary"
                              : feature.tagColor === "green"
                                ? "border-accent/50 text-accent"
                                : "border-yellow/50 text-yellow"
                          }`}
                        >
                          {feature.tag}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-2">{feature.description[lang]}</p>
                    </div>
                  </div>
                  <ChevronRight className="absolute right-4 bottom-4 w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Feature Showcase */}
        <section id="showcase" className="py-24 px-4 bg-card/30">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <span className="text-xs font-mono text-primary tracking-widest">// SHOWCASE</span>
              <h2 className="text-4xl sm:text-5xl font-black mt-4">
                <span className="text-foreground">{lang === "en" ? "SEE IT IN " : "XEM "}</span>
                <span className="text-primary text-glow-cyan">{lang === "en" ? "ACTION" : "HOẠT ĐỘNG"}</span>
              </h2>
            </motion.div>

            {/* Feature Tabs with Play/Pause */}
            <div className="flex flex-wrap justify-center gap-2 mb-8 items-center">
              <button
                onClick={() => setAutoPlay(!autoPlay)}
                className="px-3 py-2 border border-border hover:border-primary/50 transition-colors flex items-center gap-2"
                title={autoPlay ? "Pause auto-slide" : "Play auto-slide"}
              >
                {autoPlay ? <Pause className="w-4 h-4 text-primary" /> : <Play className="w-4 h-4 text-muted-foreground" />}
              </button>
              {features.map((feature, i) => (
                <button
                  key={feature.id}
                  onClick={() => { setActiveFeature(i); setAutoPlay(false) }}
                  className={`px-4 py-2 text-sm font-mono transition-all ${
                    activeFeature === i
                      ? "bg-primary text-primary-foreground clip-cyber"
                      : "text-muted-foreground hover:text-foreground border border-border hover:border-primary/50"
                  }`}
                >
                  {feature.title[lang]}
                </button>
              ))}
            </div>

            {/* Progress bar */}
            {autoPlay && (
              <div className="w-full max-w-md mx-auto h-1 bg-border rounded-full mb-8 overflow-hidden">
                <motion.div
                  key={activeFeature}
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 10, ease: "linear" }}
                  className="h-full bg-primary"
                />
              </div>
            )}

            {/* Active Feature Display */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFeature}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="grid lg:grid-cols-2 gap-8 items-center"
              >
                {/* Screenshot */}
                <div 
                  className="relative order-2 lg:order-1 cursor-pointer group"
                  onClick={() => openLightbox(activeFeature)}
                >
                  <div className="border border-primary/30 rounded-lg overflow-hidden glow-cyan">
                    <div className="bg-card border-b border-border px-4 py-2 flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-destructive" />
                      <div className="w-3 h-3 rounded-full bg-yellow" />
                      <div className="w-3 h-3 rounded-full bg-accent" />
                      <span className="ml-auto mr-auto text-xs font-mono text-muted-foreground">
                        {features[activeFeature].title[lang]}
                      </span>
                      <Maximize2 className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <img
                      src={features[activeFeature].image}
                      alt={features[activeFeature].title[lang]}
                      className="w-full group-hover:scale-[1.02] transition-transform duration-300"
                    />
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center bg-background/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg">
                    <span className="text-sm font-mono text-primary">{t("showcase", "clickToEnlarge")}</span>
                  </div>
                </div>

                {/* Feature Details */}
                <div className="order-1 lg:order-2">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 border border-primary bg-primary/10 flex items-center justify-center clip-cyber">
                      {(() => {
                        const Icon = features[activeFeature].icon
                        return <Icon className="w-8 h-8 text-primary" />
                      })()}
                    </div>
                    <div>
                      <span
                        className={`text-xs font-mono px-2 py-1 border mb-2 inline-block ${
                          features[activeFeature].tagColor === "cyan"
                            ? "border-primary/50 text-primary"
                            : features[activeFeature].tagColor === "green"
                              ? "border-accent/50 text-accent"
                              : "border-yellow/50 text-yellow"
                        }`}
                      >
                        {features[activeFeature].tag}
                      </span>
                      <h3 className="text-3xl font-black text-foreground">{features[activeFeature].title[lang]}</h3>
                    </div>
                  </div>

                  <p className="text-muted-foreground mb-8 leading-relaxed text-lg">{features[activeFeature].description[lang]}</p>

                  <ul className="space-y-3">
                    {features[activeFeature].highlights[lang].map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-foreground">
                        <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* Security & Privacy */}
        <section className="py-24 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <span className="text-xs font-mono text-primary tracking-widest">// SECURITY & PRIVACY</span>
                <h2 className="text-4xl sm:text-5xl font-black mt-4 mb-6">
                  <span className="text-foreground">{lang === "en" ? "YOUR DATA " : "DỮ LIỆU CỦA BẠN "}</span>
                  <span className="text-primary text-glow-cyan">{lang === "en" ? "STAYS YOURS" : "LÀ CỦA BẠN"}</span>
                </h2>
                <p className="text-muted-foreground mb-8 leading-relaxed">
                  {t("security", "subtitle")}
                </p>

                <div className="space-y-4">
                  {[
                    { 
                      icon: Shield, 
                      title: { en: "Zero Telemetry", vi: "Không thu thập dữ liệu" }, 
                      desc: { en: "No data collection, no network calls during operation", vi: "Không thu thập dữ liệu, không gọi mạng khi hoạt động" } 
                    },
                    { 
                      icon: Activity, 
                      title: { en: "Smart Background (Windows)", vi: "Chạy ngầm Thông minh (Windows)" }, 
                      desc: { en: "Optional auto-cleanup in system tray, only when minimized", vi: "Tự động dọn dẹp khi thu nhỏ xuống system tray (tùy chọn)" } 
                    },
                    { 
                      icon: Terminal, 
                      title: { en: "Scoped Privileges", vi: "Quyền hạn giới hạn" }, 
                      desc: { en: "Sudoers rule limited and auditable", vi: "Sudoers rule giới hạn, có thể audit" } 
                    },
                    { 
                      icon: Trash2, 
                      title: { en: "Safe Delete", vi: "Xóa An toàn" }, 
                      desc: { en: "Files moved to Recycle Bin, not permanently deleted", vi: "File đưa vào Thùng rác, không xóa vĩnh viễn" } 
                    },
                  ].map((item, i) => (
                    <motion.div
                      key={item.title.en}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-start gap-4 p-4 bg-card border border-border rounded-lg hover:border-primary/50 transition-colors"
                    >
                      <div className="w-10 h-10 border border-primary/30 bg-primary/5 flex items-center justify-center clip-cyber shrink-0">
                        <item.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-bold text-foreground mb-1">{item.title[lang]}</h4>
                        <p className="text-sm text-muted-foreground">{item.desc[lang]}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative cursor-pointer group"
                onClick={() => openLightbox(2)}
              >
                <div className="border border-primary/30 rounded-lg overflow-hidden glow-cyan">
                  <div className="bg-card border-b border-border px-4 py-2 flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-destructive" />
                    <div className="w-3 h-3 rounded-full bg-yellow" />
                    <div className="w-3 h-3 rounded-full bg-accent" />
                    <span className="ml-auto mr-auto text-xs font-mono text-muted-foreground">Security Scanner</span>
                    <Maximize2 className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <img
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/scanner-UBLFWYepVeqbW7WxQsx9ikfcWOyKAP.png"
                    alt="Security Scanner"
                    className="w-full group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </div>
                <div className="absolute inset-0 flex items-center justify-center bg-background/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg">
                  <span className="text-sm font-mono text-primary">{t("showcase", "clickToEnlarge")}</span>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Compatibility */}
        <section className="py-24 px-4 bg-card/30">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <span className="text-xs font-mono text-primary tracking-widest">// COMPATIBILITY</span>
              <h2 className="text-4xl sm:text-5xl font-black mt-4 mb-4">
                <span className="text-foreground">{lang === "en" ? "RUNS " : "CHẠY "}</span>
                <span className="text-primary text-glow-cyan">{lang === "en" ? "EVERYWHERE" : "MỌI NƠI"}</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                {t("compatibility", "subtitle")}
              </p>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {compatibility.map((item, i) => (
                <motion.div
                  key={item.os}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-card border border-border p-6 hover:border-primary/50 transition-colors text-center group"
                >
                  <div className="w-14 h-14 mx-auto border border-primary/30 bg-primary/5 flex items-center justify-center clip-cyber mb-4 group-hover:glow-cyan transition-all">
                    <item.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h4 className="font-bold text-foreground mb-1">{item.os}</h4>
                  <span className="text-xs font-mono text-muted-foreground">{item.note}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Install Section */}
        <section id="install" className="py-24 px-4">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <span className="text-xs font-mono text-primary tracking-widest">// INSTALLATION</span>
              <h2 className="text-4xl sm:text-5xl font-black mt-4 mb-4">
                <span className="text-foreground">{lang === "en" ? "GET " : ""}</span>
                <span className="text-primary text-glow-cyan">{lang === "en" ? "STARTED" : "BẮT ĐẦU"}</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                {t("install", "subtitle")}
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Linux Install */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-card border border-border p-8 rounded-lg"
              >
                <div className="flex items-center gap-3 mb-4">
                  <Terminal className="w-6 h-6 text-primary" />
                  <span className="text-xs font-mono text-primary tracking-widest">LINUX</span>
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-2">{t("install", "linuxTitle")}</h3>
                <p className="text-sm text-muted-foreground mb-6">{t("install", "linuxSubtitle")}</p>

                <div className="bg-background border border-border rounded p-4 mb-6 group cursor-pointer hover:border-primary/50 transition-colors">
                  <code className="text-sm text-accent font-mono break-all">
                    curl -sSL https://raw.githubusercontent.com/vuphitung/CyberClean/main/install.sh | sudo bash
                  </code>
                </div>

                <div className="flex flex-col gap-3">
                  <a
                    href="https://github.com/vuphitung/CyberClean#linux"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="clip-cyber bg-primary text-primary-foreground px-6 py-3 text-sm font-bold tracking-wider flex items-center justify-center gap-2 hover:glow-cyan transition-all"
                  >
                    <Terminal className="w-4 h-4" />
                    {t("install", "viewInstructions")}
                  </a>
                </div>
              </motion.div>

              {/* Windows Install */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-card border border-border p-8 rounded-lg"
              >
                <div className="flex items-center gap-3 mb-4">
                  <Monitor className="w-6 h-6 text-accent" />
                  <span className="text-xs font-mono text-accent tracking-widest">WINDOWS</span>
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-2">{t("install", "windowsTitle")}</h3>
                <p className="text-sm text-muted-foreground mb-6">{t("install", "windowsSubtitle")}</p>

                <div className="bg-background border border-border rounded p-4 mb-6 flex items-center justify-between">
                  <div>
                    <p className="font-mono text-sm text-foreground">CyberClean-Setup-v3.0.1.exe</p>
                    <p className="text-xs text-muted-foreground mt-1">~45 MB • Signed installer</p>
                  </div>
                  <Download className="w-5 h-5 text-accent" />
                </div>

                <div className="flex flex-col gap-3">
                  <a
                    href="https://github.com/vuphitung/CyberClean/releases/latest"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="clip-cyber bg-accent text-accent-foreground px-6 py-3 text-sm font-bold tracking-wider flex items-center justify-center gap-2 hover:glow-green transition-all"
                  >
                    <Download className="w-4 h-4" />
                    {t("install", "downloadExe")}
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-16 px-4 border-t border-border bg-card/50">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 border border-primary rounded flex items-center justify-center">
                  <span className="text-primary font-mono text-sm font-bold">CL</span>
                </div>
                <div>
                  <span className="font-bold text-lg tracking-wider">
                    <span className="text-primary">CYBER</span>
                    <span className="text-foreground">CLEAN</span>
                  </span>
                  <p className="text-xs text-muted-foreground">{t("footer", "madeBy")} 🇻🇳</p>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <a
                  href="https://github.com/vuphitung/CyberClean"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <Github className="w-5 h-5" />
                  GitHub
                </a>
                <a
                  href="https://github.com/vuphitung/CyberClean/releases"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  Releases
                </a>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-border text-center">
              <p className="text-sm text-muted-foreground">
                Open Source • MIT License • No Telemetry
              </p>
            </div>
          </div>
        </footer>
      </div>
    </LanguageContext.Provider>
  )
}
