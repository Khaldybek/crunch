"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import { Play, ExternalLink, Eye, TrendingUp, Users } from "lucide-react"
import { Button } from "@/components/ui/button"

const cases = [
  {
    id: "dubai",
    city: "Дубай",
    country: "ОАЭ",
    campaign: "Dubai. Beyond Real",
    description: "Кинематографический моушн-дизайн с эмоциональным нарративом. Режиссёр — лауреат Оскара Том Хупер.",
    stats: { views: "19.5M", growth: "+5%", tourists: "туристов" },
    color: "lime",
    features: ["3D DOOH на Шейха Зайда", "Бренд-фильмы", "Эмоциональный сторителлинг"],
  },
  {
    id: "seoul",
    city: "Сеул",
    country: "Южная Корея",
    campaign: "Seoul My Soul",
    description: "Глобальная K-pop интеграция с участием JENNIE из BLACKPINK. Маскот Hechi и 3D «Волна» на Coex.",
    stats: { views: "600M", growth: "+∞", tourists: "просмотров" },
    color: "sky",
    features: ["3D Wave на Coex", "K-pop амбассадоры", "Маскот Hechi"],
  },
  {
    id: "tokyo",
    city: "Токио",
    country: "Япония",
    campaign: "Shinjuku 3D Cat",
    description: "Гигантский 3D-кот на L-образном LED экране. Генерация бесконечного UGC-контента.",
    stats: { views: "Viral", growth: "UGC", tourists: "контент" },
    color: "yellow",
    features: ["3D билборд 150м²", "4K разрешение", "Вирусный эффект"],
  },
]

export function CasesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [activeCase, setActiveCase] = useState<string>("dubai")

  const activeData = cases.find((c) => c.id === activeCase)

  return (
    <section id="cases" ref={ref} className="relative py-32 px-6 overflow-hidden bg-card/30">
      {/* Animated Background Lines */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-px bg-border"
            style={{
              width: "100%",
              top: `${10 + i * 10}%`,
              left: 0,
            }}
            initial={{ scaleX: 0, opacity: 0 }}
            animate={isInView ? { scaleX: 1, opacity: 0.3 } : {}}
            transition={{ delay: i * 0.1, duration: 1.5 }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="inline-block px-4 py-2 bg-[#38bdf8]/20 text-[#38bdf8] rounded-full text-sm font-bold mb-6"
          >
            Мировые кейсы
          </motion.span>

          <h2 className="text-4xl md:text-6xl font-black mb-6">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="text-foreground"
            >
              Лидеры{" "}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, scale: 0 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.5, type: "spring" }}
              className="text-[#a3e635] inline-block"
            >
              визуального
            </motion.span>
            <br />
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.7 }}
              className="text-[#38bdf8]"
            >
              брендинга
            </motion.span>
          </h2>
        </motion.div>

        {/* Case Selector Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {cases.map((caseItem) => (
            <motion.button
              key={caseItem.id}
              onClick={() => setActiveCase(caseItem.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-3 rounded-full font-bold transition-all duration-300 ${
                activeCase === caseItem.id
                  ? caseItem.color === "lime"
                    ? "bg-[#a3e635] text-black"
                    : caseItem.color === "sky"
                    ? "bg-[#38bdf8] text-black"
                    : "bg-[#fde047] text-black"
                  : "bg-muted text-foreground/70 hover:text-foreground"
              }`}
            >
              {caseItem.city}
            </motion.button>
          ))}
        </motion.div>

        {/* Active Case Display */}
        <motion.div
          key={activeCase}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid lg:grid-cols-2 gap-12 items-stretch"
        >
          {/* Left: Video/Image Placeholder */}
          <motion.div
            className="relative min-h-[320px] rounded-3xl overflow-hidden bg-muted border border-border group cursor-pointer lg:min-h-[420px]"
            whileHover={{ scale: 1.02 }}
          >
            {/* Animated gradient background */}
            <div
              className={`absolute inset-0 ${
                activeData?.color === "lime"
                  ? "bg-[#a3e635]/20"
                  : activeData?.color === "sky"
                  ? "bg-[#38bdf8]/20"
                  : "bg-[#fde047]/20"
              }`}
            >
              {/* Animated waves */}
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  className={`absolute inset-0 ${
                    activeData?.color === "lime"
                      ? "bg-[#a3e635]/10"
                      : activeData?.color === "sky"
                      ? "bg-[#38bdf8]/10"
                      : "bg-[#fde047]/10"
                  }`}
                  style={{ borderRadius: "50%" }}
                  animate={{
                    scale: [1, 2, 1],
                    opacity: [0.3, 0, 0.3],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: i * 0.5,
                  }}
                />
              ))}
            </div>

            {/* City name large */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.span
                key={activeData?.city}
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 0.1 }}
                className={`text-[120px] md:text-[200px] font-black ${
                  activeData?.color === "lime"
                    ? "text-[#a3e635]"
                    : activeData?.color === "sky"
                    ? "text-[#38bdf8]"
                    : "text-[#fde047]"
                }`}
              >
                {activeData?.city?.[0]}
              </motion.span>
            </div>

            {/* Play button */}
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              whileHover={{ scale: 1.1 }}
            >
              <div
                className={`w-20 h-20 rounded-full flex items-center justify-center ${
                  activeData?.color === "lime"
                    ? "bg-[#a3e635] text-black"
                    : activeData?.color === "sky"
                    ? "bg-[#38bdf8] text-black"
                    : "bg-[#fde047] text-black"
                }`}
              >
                <Play className="w-8 h-8 ml-1" />
              </div>
            </motion.div>

            {/* Campaign badge */}
            <div className="absolute top-6 left-6">
              <span
                className={`px-4 py-2 rounded-full text-sm font-bold ${
                  activeData?.color === "lime"
                    ? "bg-[#a3e635]/80 text-black"
                    : activeData?.color === "sky"
                    ? "bg-[#38bdf8]/80 text-black"
                    : "bg-[#fde047]/80 text-black"
                }`}
              >
                {activeData?.campaign}
              </span>
            </div>
          </motion.div>

          {/* Right: Case Details */}
          <div className="flex h-full flex-col space-y-8">
            <div>
              <motion.p
                key={`country-${activeCase}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-foreground/70 mb-2 font-medium"
              >
                {activeData?.country}
              </motion.p>
              <motion.h3
                key={`city-${activeCase}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className={`text-5xl font-black mb-4 ${
                  activeData?.color === "lime"
                    ? "text-[#a3e635]"
                    : activeData?.color === "sky"
                    ? "text-[#38bdf8]"
                    : "text-[#fde047]"
                }`}
              >
                {activeData?.city}
              </motion.h3>
              <motion.p
                key={`desc-${activeCase}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-xl text-foreground/80 leading-relaxed font-medium"
              >
                {activeData?.description}
              </motion.p>
            </div>

            {/* Stats */}
            <motion.div
              key={`stats-${activeCase}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="grid grid-cols-1 gap-4 sm:grid-cols-3"
            >
              <div className="text-center p-4 rounded-2xl bg-muted/50 border border-border">
                <Eye className="w-6 h-6 mx-auto mb-2 text-foreground/60" />
                <span
                  className={`block text-2xl font-black ${
                    activeData?.color === "lime"
                      ? "text-[#a3e635]"
                      : activeData?.color === "sky"
                      ? "text-[#38bdf8]"
                      : "text-[#fde047]"
                  }`}
                >
                  {activeData?.stats.views}
                </span>
                <span className="text-sm text-foreground/70 font-medium">{activeData?.stats.tourists}</span>
              </div>
              <div className="text-center p-4 rounded-2xl bg-muted/50 border border-border">
                <TrendingUp className="w-6 h-6 mx-auto mb-2 text-foreground/60" />
                <span
                  className={`block text-2xl font-black ${
                    activeData?.color === "lime"
                      ? "text-[#a3e635]"
                      : activeData?.color === "sky"
                      ? "text-[#38bdf8]"
                      : "text-[#fde047]"
                  }`}
                >
                  {activeData?.stats.growth}
                </span>
                <span className="text-sm text-foreground/70 font-medium">рост</span>
              </div>
              <div className="text-center p-4 rounded-2xl bg-muted/50 border border-border">
                <Users className="w-6 h-6 mx-auto mb-2 text-foreground/60" />
                <span
                  className={`block text-2xl font-black ${
                    activeData?.color === "lime"
                      ? "text-[#a3e635]"
                      : activeData?.color === "sky"
                      ? "text-[#38bdf8]"
                      : "text-[#fde047]"
                  }`}
                >
                  UGC
                </span>
                <span className="text-sm text-foreground/70 font-medium">контент</span>
              </div>
            </motion.div>

            {/* Features */}
            <motion.div
              key={`features-${activeCase}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap gap-3"
            >
              {activeData?.features.map((feature, i) => (
                <motion.span
                  key={feature}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  className={`px-4 py-2 rounded-full text-sm font-bold border ${
                    activeData?.color === "lime"
                      ? "border-[#a3e635]/50 text-[#a3e635]"
                      : activeData?.color === "sky"
                      ? "border-[#38bdf8]/50 text-[#38bdf8]"
                      : "border-[#fde047]/50 text-[#fde047]"
                  }`}
                >
                  {feature}
                </motion.span>
              ))}
            </motion.div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="pt-2"
            >
              <Button
                asChild
                className={`${
                  activeData?.color === "lime"
                    ? "bg-[#a3e635] hover:bg-[#a3e635]/90"
                    : activeData?.color === "sky"
                    ? "bg-[#38bdf8] hover:bg-[#38bdf8]/90"
                    : "bg-[#fde047] hover:bg-[#fde047]/90"
                } text-black font-bold`}
              >
                <a href="#strategy">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Применить к Алматы
                </a>
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
