"use client"

import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion"
import { useRef, useEffect, useState } from "react"
import { TrendingUp, Users, Monitor, Globe } from "lucide-react"

interface CounterProps {
  value: number
  suffix?: string
  prefix?: string
  duration?: number
}

function Counter({ value, suffix = "", prefix = "", duration = 2 }: CounterProps) {
  const [displayValue, setDisplayValue] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (isInView) {
      const controls = animate(0, value, {
        duration,
        ease: "easeOut",
        onUpdate: (v) => setDisplayValue(Math.round(v)),
      })
      return () => controls.stop()
    }
  }, [isInView, value, duration])

  return (
    <span ref={ref}>
      {prefix}
      {displayValue.toLocaleString()}
      {suffix}
    </span>
  )
}

const stats = [
  {
    icon: TrendingUp,
    value: 17,
    suffix: "%",
    label: "Рост рекламного рынка",
    description: "Первая половина 2025 года",
    color: "lime",
  },
  {
    icon: Users,
    value: 32000,
    suffix: "+",
    label: "Индийских туристов",
    description: "За 7 месяцев 2025",
    color: "sky",
  },
  {
    icon: Monitor,
    value: 5.2,
    suffix: " млрд ₸",
    label: "Доход от наружной рекламы",
    description: "62% всего рынка РК",
    color: "yellow",
  },
  {
    icon: Globe,
    value: 29,
    suffix: "%",
    label: "Рост интернет-рекламы",
    description: "14 млрд тенге объем",
    color: "lime",
  },
]

export function StatsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="relative py-32 px-6 overflow-hidden bg-card/50">
      {/* Animated grid background */}
      <div className="absolute inset-0">
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1 }}
          className="absolute inset-0"
          style={{
            backgroundImage: `
              radial-gradient(circle at 25% 25%, rgba(163, 230, 53, 0.1) 0%, transparent 50%),
              radial-gradient(circle at 75% 75%, rgba(56, 189, 248, 0.1) 0%, transparent 50%)
            `,
          }}
        />
        
        {/* Animated lines */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-px w-full bg-border/50"
            style={{ top: `${20 + i * 15}%` }}
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ delay: i * 0.1, duration: 1.5 }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-20"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="inline-block px-4 py-2 bg-[#a3e635]/20 text-[#a3e635] rounded-full text-sm font-bold mb-6"
          >
            Рынок Казахстана
          </motion.span>

          <h2 className="text-4xl md:text-6xl font-black mb-6">
            <motion.span
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3 }}
            >
              Готовая{" "}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, scale: 0 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.5, type: "spring" }}
              className="text-[#38bdf8]"
            >
              инфраструктура
            </motion.span>
          </h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.7 }}
            className="text-xl text-foreground/80 max-w-2xl mx-auto font-medium"
          >
            Казахстан демонстрирует высокие темпы цифровизации, создающие прочный 
            фундамент для <span className="text-[#a3e635] font-bold">3D-анаморфных</span> маркетинговых кампаний
          </motion.p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 lg:[grid-auto-rows:1fr]"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 50, rotateX: -15 }}
              animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
              transition={{ delay: 0.6 + index * 0.15, duration: 0.8 }}
              whileHover={{ 
                scale: 1.05, 
                y: -10,
                transition: { duration: 0.3 }
              }}
              className="relative group h-full"
            >
              <div className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-background p-8">
                {/* Glow effect on hover */}
                <motion.div
                  className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${
                    stat.color === "lime"
                      ? "bg-[#a3e635]/10"
                      : stat.color === "sky"
                      ? "bg-[#38bdf8]/10"
                      : "bg-[#fde047]/10"
                  }`}
                />

                {/* Icon */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : {}}
                  transition={{ delay: 0.8 + index * 0.15, type: "spring" }}
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 relative ${
                    stat.color === "lime"
                      ? "bg-[#a3e635]/20"
                      : stat.color === "sky"
                      ? "bg-[#38bdf8]/20"
                      : "bg-[#fde047]/20"
                  }`}
                >
                  <stat.icon
                    className={`w-7 h-7 ${
                      stat.color === "lime"
                        ? "text-[#a3e635]"
                        : stat.color === "sky"
                        ? "text-[#38bdf8]"
                        : "text-[#fde047]"
                    }`}
                  />
                  {/* Pulse animation */}
                  <motion.div
                    className={`absolute inset-0 rounded-2xl ${
                      stat.color === "lime"
                        ? "bg-[#a3e635]/30"
                        : stat.color === "sky"
                        ? "bg-[#38bdf8]/30"
                        : "bg-[#fde047]/30"
                    }`}
                    animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                  />
                </motion.div>

                {/* Value */}
                <div
                  className={`text-4xl md:text-5xl font-black mb-2 relative ${
                    stat.color === "lime"
                      ? "text-[#a3e635]"
                      : stat.color === "sky"
                      ? "text-[#38bdf8]"
                      : "text-[#fde047]"
                  }`}
                >
                  {stat.value < 100 ? (
                    <Counter value={stat.value} suffix={stat.suffix} />
                  ) : (
                    <Counter value={stat.value} suffix={stat.suffix} />
                  )}
                </div>

                {/* Label */}
                <h3 className="text-lg font-bold text-foreground mb-1 relative">
                  {stat.label}
                </h3>
                <p className="relative mt-auto pt-2 text-sm font-medium text-foreground/70">{stat.description}</p>

                {/* Decorative number */}
                <span
                  className={`absolute -bottom-8 -right-4 text-[120px] font-black opacity-10 ${
                    stat.color === "lime"
                      ? "text-[#a3e635]"
                      : stat.color === "sky"
                      ? "text-[#38bdf8]"
                      : "text-[#fde047]"
                  }`}
                >
                  {index + 1}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom highlight */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.2 }}
          className="mt-16 p-8 rounded-3xl bg-muted/30 border border-[#a3e635]/30 text-center"
        >
          <p className="text-xl md:text-2xl font-bold text-foreground">
            <span className="text-[#a3e635]">Citix</span> и{" "}
            <span className="text-[#38bdf8]">Kaspi.kz</span> уже запустили первую в 
            Центральной Азии <span className="text-[#fde047]">3D-анаморфную</span> видео-кампанию
          </p>
        </motion.div>
      </div>
    </section>
  )
}
