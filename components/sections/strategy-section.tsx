"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { 
  Mountain, 
  Heart, 
  Sparkles, 
  Users, 
  Palette, 
  Video,
  ArrowRight,
  Check
} from "lucide-react"
import { Button } from "@/components/ui/button"

const brandPillars = [
  {
    title: "Атрибуты",
    items: ["Горы", "Чистые озёра", "Зимние курорты", "Музеи"],
    color: "lime",
    icon: Mountain,
  },
  {
    title: "Преимущества",
    items: ["Утром — лыжи", "Вечером — опера", "Контраст города"],
    color: "sky",
    icon: Sparkles,
  },
  {
    title: "Ценности",
    items: ["Гостеприимство", "Инновации", "Кочевое наследие"],
    color: "yellow",
    icon: Heart,
  },
  {
    title: "Индивидуальность",
    items: ["Современность", "Уют", "Связь с природой"],
    color: "lime",
    icon: Users,
  },
]

const strategySteps = [
  {
    number: "01",
    title: "Цифровой талисман",
    description: "Создание 3D-маскота Барыса для LED-экранов и социальных сетей",
    icon: Video,
    color: "lime",
  },
  {
    number: "02",
    title: "Интеграция в город",
    description: "Барыс реагирует на погоду и взаимодействует с жителями",
    icon: Mountain,
    color: "sky",
  },
  {
    number: "03",
    title: "Единая айдентика",
    description: "Новый логотип, палитра, типографика и брендбук",
    icon: Palette,
    color: "yellow",
  },
]

export function StrategySection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="strategy" ref={ref} className="relative py-32 px-6 overflow-hidden">
      {/* Background decoration */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 0.15 } : {}}
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[1000px] bg-lime rounded-full blur-3xl -translate-y-1/2"
      />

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
            className="inline-block px-4 py-2 bg-[#fde047]/20 text-[#fde047] rounded-full text-sm font-bold mb-6"
          >
            Стратегия
          </motion.span>

          <h2 className="text-4xl md:text-6xl font-black mb-6">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
            >
              Концепция{" "}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, scale: 0 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.5, type: "spring" }}
              className="text-[#a3e635]"
            >
              «Живой Алматы»
            </motion.span>
          </h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.7 }}
            className="text-xl text-foreground/70 max-w-2xl mx-auto"
          >
            Almaty Alive — инновационная визуальная концепция для позиционирования 
            города как главного туристического центра Центральной Азии
          </motion.p>
        </motion.div>

        {/* Brand Pillars */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 lg:[grid-auto-rows:1fr] mb-20"
        >
          {brandPillars.map((pillar, index) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 + index * 0.1 }}
              whileHover={{ y: -5 }}
              className="flex h-full flex-col rounded-3xl border border-border bg-card/50 p-6 backdrop-blur-sm"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ delay: 0.8 + index * 0.1, type: "spring" }}
                className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 ${
                  pillar.color === "lime"
                    ? "bg-lime/20"
                    : pillar.color === "sky"
                    ? "bg-sky/20"
                    : "bg-yellow/20"
                }`}
              >
                <pillar.icon
                  className={`w-6 h-6 ${
                    pillar.color === "lime"
                      ? "text-lime"
                      : pillar.color === "sky"
                      ? "text-sky"
                      : "text-yellow"
                  }`}
                />
              </motion.div>

              <h3
                className={`text-xl font-bold mb-4 ${
                  pillar.color === "lime"
                    ? "text-lime"
                    : pillar.color === "sky"
                    ? "text-sky"
                    : "text-yellow"
                }`}
              >
                {pillar.title}
              </h3>

              <ul className="space-y-2">
                {pillar.items.map((item, i) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: -10 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 1 + index * 0.1 + i * 0.05 }}
                    className="flex items-center gap-2 text-foreground/70"
                  >
                    <Check
                      className={`w-4 h-4 ${
                        pillar.color === "lime"
                          ? "text-lime"
                          : pillar.color === "sky"
                          ? "text-sky"
                          : "text-yellow"
                      }`}
                    />
                    {item}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        {/* Strategy Steps */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1 }}
          className="mb-16"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-center mb-12">
            Этапы <span className="text-sky">реализации</span>
          </h3>

          <div className="grid md:grid-cols-3 gap-8">
            {strategySteps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 1.2 + index * 0.15 }}
                whileHover={{ scale: 1.03 }}
                className="relative group h-full"
              >
                {/* Connector line */}
                {index < strategySteps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-px bg-border z-0">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={isInView ? { scaleX: 1 } : {}}
                      transition={{ delay: 1.5 + index * 0.2 }}
                      className={`h-full origin-left ${
                        step.color === "lime"
                          ? "bg-lime"
                          : step.color === "sky"
                          ? "bg-sky"
                          : "bg-yellow"
                      }`}
                    />
                  </div>
                )}

                <div className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-muted/30 p-8">
                  {/* Background glow */}
                  <motion.div
                    className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${
                      step.color === "lime"
                        ? "bg-lime/5"
                        : step.color === "sky"
                        ? "bg-sky/5"
                        : "bg-yellow/5"
                    }`}
                  />

                  {/* Number */}
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 0.1 } : {}}
                    transition={{ delay: 1.4 + index * 0.15 }}
                    className={`absolute -top-4 -left-2 text-[100px] font-black ${
                      step.color === "lime"
                        ? "text-lime"
                        : step.color === "sky"
                        ? "text-sky"
                        : "text-yellow"
                    }`}
                  >
                    {step.number}
                  </motion.span>

                  <div className="relative flex h-full flex-col">
                    {/* Icon */}
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={isInView ? { scale: 1 } : {}}
                      transition={{ delay: 1.3 + index * 0.15, type: "spring" }}
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${
                        step.color === "lime"
                          ? "bg-lime/20"
                          : step.color === "sky"
                          ? "bg-sky/20"
                          : "bg-yellow/20"
                      }`}
                    >
                      <step.icon
                        className={`w-7 h-7 ${
                          step.color === "lime"
                            ? "text-lime"
                            : step.color === "sky"
                            ? "text-sky"
                            : "text-yellow"
                        }`}
                      />
                    </motion.div>

                    <h4
                      className={`text-xl font-bold mb-3 ${
                        step.color === "lime"
                          ? "text-lime"
                          : step.color === "sky"
                          ? "text-sky"
                          : "text-yellow"
                      }`}
                    >
                      {step.title}
                    </h4>
                    <p className="text-foreground/70">{step.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.6 }}
          className="text-center"
        >
          <div className="p-12 rounded-3xl bg-muted/20 border border-border relative overflow-hidden">
            {/* Animated background */}
            <motion.div
              className="absolute inset-0"
              animate={{
                background: [
                  "radial-gradient(circle at 0% 0%, rgba(163, 230, 53, 0.1) 0%, transparent 50%)",
                  "radial-gradient(circle at 100% 100%, rgba(56, 189, 248, 0.1) 0%, transparent 50%)",
                  "radial-gradient(circle at 0% 0%, rgba(163, 230, 53, 0.1) 0%, transparent 50%)",
                ],
              }}
              transition={{ duration: 5, repeat: Infinity }}
            />

            <div className="relative">
              <h3 className="text-3xl md:text-4xl font-black mb-4">
                Готовы <span className="text-lime">трансформировать</span> имидж{" "}
                <span className="text-sky">Алматы</span>?
              </h3>
              <p className="text-xl text-foreground/70 mb-8 max-w-xl mx-auto">
                Запустите сильную визуальную кампанию, которая продает Алматы через эмоции, технологии и вирусный эффект
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" className="bg-lime text-background hover:bg-lime/90 font-bold text-lg px-8 py-6 group">
                  <a href="#cases">
                    Получить презентацию
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-sky text-sky hover:bg-sky hover:text-background font-bold text-lg px-8 py-6">
                  <a href="mailto:contact@almatyalive.kz">Связаться с командой</a>
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
