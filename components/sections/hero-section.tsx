"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { ArrowDown, Play, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8])

  const letterVariants = {
    hidden: { opacity: 0, y: 100, rotateX: -90 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        delay: i * 0.05,
        duration: 0.8,
        ease: [0.215, 0.61, 0.355, 1],
      },
    }),
  }

  const title = "ALMATY"
  const subtitle = "ALIVE"

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <motion.div
          style={{ y }}
          className="absolute inset-0"
        >
          {/* Floating orbs */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className={`absolute rounded-full blur-3xl opacity-30 ${
                i % 3 === 0 ? "bg-lime" : i % 3 === 1 ? "bg-sky" : "bg-yellow"
              }`}
              style={{
                width: 200 + i * 100,
                height: 200 + i * 100,
                left: `${10 + i * 15}%`,
                top: `${20 + (i % 3) * 20}%`,
              }}
              animate={{
                x: [0, 30, 0],
                y: [0, -30, 0],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 8 + i * 2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.5,
              }}
            />
          ))}
        </motion.div>

        {/* Grid pattern */}
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `linear-gradient(rgba(163, 230, 53, 0.1) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(163, 230, 53, 0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      {/* Main Content */}
      <motion.div 
        style={{ opacity, scale }}
        className="relative z-10 text-center px-6"
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 bg-muted/50 border border-border rounded-full px-4 py-2 mb-8"
        >
          <Sparkles className="w-4 h-4 text-[#fde047]" />
          <span className="text-sm text-foreground font-medium">Готовая рекламная концепция для Visit Almaty</span>
        </motion.div>

        {/* Main Title with kinetic typography */}
        <div className="mb-6">
          <h1 className="text-6xl md:text-9xl font-black tracking-tighter">
            <div className="flex justify-center overflow-hidden">
              {title.split("").map((letter, i) => (
                <motion.span
                  key={i}
                  custom={i}
                  variants={letterVariants}
                  initial="hidden"
                  animate="visible"
                  className={`inline-block ${
                    letter === "A" ? "text-[#a3e635]" : 
                    letter === "L" ? "text-[#38bdf8]" : 
                    letter === "M" ? "text-[#fde047]" : 
                    letter === "T" ? "text-[#a3e635]" : 
                    letter === "Y" ? "text-[#38bdf8]" : "text-foreground"
                  }`}
                >
                  {letter}
                </motion.span>
              ))}
            </div>
            
            {/* Heart Animation */}
            <motion.span
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.5, duration: 0.8, type: "spring" }}
              className="inline-block mx-4"
            >
              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="text-[#38bdf8] inline-block"
              >
                ♥
              </motion.span>
            </motion.span>
            
            <div className="flex justify-center overflow-hidden">
              {subtitle.split("").map((letter, i) => (
                <motion.span
                  key={i}
                  custom={i + 6}
                  variants={letterVariants}
                  initial="hidden"
                  animate="visible"
                  className={`inline-block ${
                    letter === "A" ? "text-[#fde047]" : 
                    letter === "L" ? "text-[#a3e635]" : 
                    letter === "I" ? "text-[#38bdf8]" : 
                    letter === "V" ? "text-[#fde047]" : 
                    letter === "E" ? "text-[#a3e635]" : "text-foreground"
                  }`}
                >
                  {letter}
                </motion.span>
              ))}
            </div>
          </h1>
        </div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="text-xl md:text-2xl text-foreground/90 max-w-2xl mx-auto mb-12 leading-relaxed font-medium"
        >
          <span className="text-[#a3e635] font-bold">Моушн-дизайн</span>, который превращает{" "}
          <span className="text-[#38bdf8] font-bold">туристический потенциал Алматы</span> в внимание,
          UGC-контент и рост потока туристов
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button asChild size="lg" className="bg-lime text-background hover:bg-lime/90 font-bold text-lg px-8 py-6 group">
            <a href="#cases">
              <Play className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
              Смотреть сильные кейсы
            </a>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-sky text-sky hover:bg-sky hover:text-background font-bold text-lg px-8 py-6">
            <a href="#strategy">Получить стратегию</a>
          </Button>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center gap-2 text-foreground/70"
          >
            <span className="text-sm">Листайте вниз</span>
            <ArrowDown className="w-5 h-5" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}
