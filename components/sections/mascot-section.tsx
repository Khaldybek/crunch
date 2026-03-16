"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import { Sparkles, Heart, Mountain, Snowflake, Utensils, Camera } from "lucide-react"

const emotions = [
  { id: "wave", label: "Приветствие", icon: "👋" },
  { id: "happy", label: "Радость", icon: "😊" },
]

const snowParticles = Array.from({ length: 30 }, (_, i) => {
  const left = (i * 37.17 + 12.5) % 100
  const drift = ((i % 2 === 0 ? 1 : -1) * (8 + (i % 6) * 3))
  const duration = 8 + (i % 5) * 0.7
  const delay = (i % 10) * 0.45

  return { left, drift, duration, delay }
})

const emotionVisuals = {
  wave: {
    image: "/mascot/greet.png",
    title: "Барыс приветствует гостей",
    badge: "Приветствие",
    emoji: "👋",
  },
  happy: {
    image: "/mascot/happy.png",
    title: "Барыс в радостном настроении",
    badge: "Радость",
    emoji: "😊",
  },
} as const

export function MascotSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [activeEmotion, setActiveEmotion] = useState("wave")
  const activeVisual =
    emotionVisuals[activeEmotion as keyof typeof emotionVisuals] ?? emotionVisuals.wave

  return (
    <section id="mascot" ref={ref} className="relative py-32 px-6 overflow-hidden">
      {/* Animated snow particles */}
      <div className="absolute inset-0 pointer-events-none">
        {snowParticles.map((particle, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-sky/30 rounded-full"
            style={{
              left: `${particle.left}%`,
              top: `-5%`,
            }}
            animate={{
              y: ["0vh", "110vh"],
              x: [0, particle.drift],
              opacity: [0, 1, 1, 0],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              delay: particle.delay,
              ease: "linear",
            }}
          />
        ))}
      </div>

      {/* Background decorations */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 0.1 } : {}}
        className="absolute top-0 right-0 w-[600px] h-[600px] bg-sky rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"
      />
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 0.1 } : {}}
        transition={{ delay: 0.3 }}
        className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-lime rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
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
            Маскот города
          </motion.span>

          <h2 className="text-4xl md:text-6xl font-black mb-6">
            <motion.span
              initial={{ opacity: 0, rotateX: -90 }}
              animate={isInView ? { opacity: 1, rotateX: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="inline-block"
            >
              Знакомьтесь:{" "}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, scale: 0 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.6, type: "spring", bounce: 0.5 }}
              className="text-[#38bdf8] inline-block"
            >
              Барыс
            </motion.span>
          </h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.8 }}
            className="text-xl text-foreground/80 max-w-2xl mx-auto leading-relaxed font-medium"
          >
            Снежный барс — символ <span className="text-[#a3e635] font-bold">силы</span>,{" "}
            <span className="text-[#38bdf8] font-bold">свободы</span> и{" "}
            <span className="text-[#fde047] font-bold">природной красоты</span> Алматы
          </motion.p>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Mascot Display */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="relative"
          >
            {/* Main mascot container */}
            <div className="relative aspect-square max-w-lg mx-auto">
              {/* Glow effect */}
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.3, 0.5, 0.3],
                }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute inset-0 bg-sky/30 rounded-full blur-3xl"
              />

              {/* Mountain silhouette background */}
              <svg
                viewBox="0 0 400 300"
                className="absolute bottom-0 left-0 right-0 w-full h-1/2 opacity-20"
              >
                <motion.path
                  d="M0,300 L50,200 L100,250 L150,150 L200,180 L250,100 L300,160 L350,120 L400,200 L400,300 Z"
                  fill="currentColor"
                  className="text-lime"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={isInView ? { pathLength: 1, opacity: 1 } : {}}
                  transition={{ duration: 2, delay: 0.5 }}
                />
              </svg>

              {/* Barys emotion examples provided by the user */}
              <motion.div
                key={activeEmotion}
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="relative z-10 flex h-full items-center justify-center"
              >
                <motion.figure
                  animate={activeEmotion === "wave" ? { y: [0, -6, 0] } : { scale: [1, 1.02, 1] }}
                  transition={{ duration: 2.2, repeat: Infinity }}
                  className="relative w-full max-w-md overflow-hidden rounded-[2rem] border border-border bg-card shadow-[0_20px_60px_rgba(0,0,0,0.18)]"
                >
                  <img
                    src={activeVisual.image}
                    alt={`Реальный Барыс — ${activeVisual.badge}`}
                    className="h-[460px] w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />

                  <span className="absolute left-4 top-4 rounded-full bg-background/90 px-3 py-1 text-xs font-bold text-foreground">
                    Реальный Барыс
                  </span>

                  <motion.span
                    animate={{ rotate: activeEmotion === "wave" ? [0, 18, -18, 0] : [0, 8, 0] }}
                    transition={{ duration: 1.2, repeat: Infinity }}
                    className="absolute right-4 top-4 text-4xl"
                  >
                    {activeVisual.emoji}
                  </motion.span>

                  <figcaption className="absolute bottom-0 left-0 right-0 p-5">
                    <p className="text-sm font-semibold uppercase tracking-[0.14em] text-white/80">
                      {activeVisual.badge}
                    </p>
                    <p className="text-2xl font-black text-white">{activeVisual.title}</p>
                  </figcaption>
                </motion.figure>
              </motion.div>

              {/* Floating elements */}
              <motion.div
                animate={{ y: [0, -10, 0], rotate: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute top-4 right-4"
              >
                <Snowflake className="w-8 h-8 text-[#38bdf8]" />
              </motion.div>
              <motion.div
                animate={{ y: [0, -15, 0], rotate: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
                className="absolute top-20 left-4"
              >
                <Mountain className="w-10 h-10 text-[#a3e635]" />
              </motion.div>
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute bottom-20 right-8"
              >
                <Heart className="w-6 h-6 text-[#fde047]" />
              </motion.div>
            </div>
          </motion.div>

          {/* Right: Info & Controls */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="space-y-8"
          >
            {/* Version badges */}
            <div className="flex flex-wrap gap-3 mb-8">
              {["Реальный образ", "Приветствие", "Радость"].map((version, i) => (
                <motion.span
                  key={version}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.9 + i * 0.1 }}
                  className={`px-4 py-2 rounded-full text-sm font-bold ${
                    i === 0
                      ? "bg-[#a3e635]/20 text-[#a3e635]"
                      : i === 1
                      ? "bg-[#38bdf8]/20 text-[#38bdf8]"
                      : "bg-[#fde047]/20 text-[#fde047]"
                  }`}
                >
                  {version}
                </motion.span>
              ))}
            </div>

            {/* Description */}
            <div className="space-y-4">
              <h3 className="text-3xl font-bold text-foreground">
                Цифровой талисман <span className="text-[#a3e635]">Алматы</span>
              </h3>
              <p className="text-foreground/80 leading-relaxed text-lg font-medium">
                Барыс — снежный барс, обитающий в высокогорьях Заилийского Алатау. 
                Благодаря своей символике он стал идеальной основой для создания 
                городского маскота, способного{" "}
                <span className="text-[#38bdf8] font-bold">взаимодействовать с аудиторией</span> через 
                3D-анаморфные экраны и социальные сети.
              </p>
            </div>

            {/* Emotion Selector */}
            <div className="space-y-4">
              <p className="text-sm text-foreground/70 font-bold">Выберите эмоцию:</p>
              <div className="flex flex-wrap gap-3">
                {emotions.map((emotion) => (
                  <motion.button
                    key={emotion.id}
                    onClick={() => setActiveEmotion(emotion.id)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className={`px-4 py-3 rounded-2xl font-bold transition-all duration-300 flex items-center gap-2 ${
                      activeEmotion === emotion.id
                        ? "bg-[#38bdf8] text-black"
                        : "bg-muted text-foreground/70 hover:bg-muted/80 hover:text-foreground"
                    }`}
                  >
                    <span className="text-xl">{emotion.icon}</span>
                    <span className="hidden sm:inline">{emotion.label}</span>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Features grid */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              {[
                { icon: Sparkles, label: "Вирусный потенциал", color: "text-[#a3e635]" },
                { icon: Camera, label: "UGC генерация", color: "text-[#38bdf8]" },
                { icon: Mountain, label: "Горная символика", color: "text-[#fde047]" },
                { icon: Utensils, label: "Гастро-туризм", color: "text-[#a3e635]" },
              ].map((feature, i) => (
                <motion.div
                  key={feature.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 1.2 + i * 0.1 }}
                  className="p-4 rounded-2xl bg-card/50 border border-border flex items-center gap-3"
                >
                  <feature.icon className={`w-6 h-6 ${feature.color}`} />
                  <span className="text-sm font-bold text-foreground">{feature.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
