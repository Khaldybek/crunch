"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { AlertTriangle, TrendingUp, Globe, Target } from "lucide-react"

export function ProblemSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const problems = [
    {
      icon: AlertTriangle,
      title: "Размытый имидж",
      description: "От «Города тысячи красок» до «Борат» — непостоянный и нечёткий образ города на мировой арене",
      color: "text-[#fde047]",
      bgColor: "bg-[#fde047]/10",
      hoverBorderClass: "group-hover:border-[#fde047]/70",
    },
    {
      icon: Globe,
      title: "Отставание от конкурентов",
      description: "Сеул, Дубай и Токио уже выстроили свой образ с помощью передовых технологий моушн-дизайна",
      color: "text-[#38bdf8]",
      bgColor: "bg-[#38bdf8]/10",
      hoverBorderClass: "group-hover:border-[#38bdf8]/70",
    },
    {
      icon: Target,
      title: "Недостаток интеграции",
      description: "Отсутствие единой технологической бренд-стратегии снижает конкурентоспособность",
      color: "text-[#a3e635]",
      bgColor: "bg-[#a3e635]/10",
      hoverBorderClass: "group-hover:border-[#a3e635]/70",
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 50, rotateY: -15 },
    visible: {
      opacity: 1,
      y: 0,
      rotateY: 0,
      transition: {
        duration: 0.8,
        ease: [0.215, 0.61, 0.355, 1],
      },
    },
  }

  return (
    <section id="problem" ref={ref} className="relative py-32 px-6 overflow-hidden">
      {/* Background decoration */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={isInView ? { scale: 1, opacity: 0.1 } : {}}
        transition={{ duration: 1.5 }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-yellow blur-3xl"
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="inline-block px-4 py-2 bg-[#fde047]/20 text-[#fde047] rounded-full text-sm font-bold mb-6"
          >
            Проблема исследования
          </motion.span>
          
          <h2 className="text-4xl md:text-6xl font-black mb-6">
            <motion.span
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-foreground"
            >
              Потенциал{" "}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, scale: 1.5 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-[#a3e635]"
            >
              VS
            </motion.span>
            <motion.span
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="text-foreground"
            >
              {" "}Реальность
            </motion.span>
          </h2>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.9 }}
            className="text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed font-medium"
          >
            Несмотря на рост популярности (+8% за 2025 год) и признание CNN Travel,
            туристический потенциал Алматы существует в <span className="text-[#38bdf8] font-bold">разрыве</span> с его
            визуальной репрезентацией на мировой арене.
          </motion.p>
        </motion.div>

        {/* Problem Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid gap-8 md:grid-cols-3 md:[grid-auto-rows:1fr]"
        >
          {problems.map((problem, index) => (
            <motion.div
              key={problem.title}
              variants={itemVariants}
              whileHover={{ 
                scale: 1.05, 
                rotateY: 5,
                transition: { duration: 0.3 }
              }}
              className="group relative h-full"
              style={{ perspective: 1000 }}
            >
              <div
                className={`relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card/50 p-8 backdrop-blur-sm transition-all duration-500 ${problem.hoverBorderClass}`}
              >
                {/* Animated background on hover */}
                <motion.div
                  className={`absolute inset-0 ${problem.bgColor} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />
                
                {/* Icon with pulse animation */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : {}}
                  transition={{ delay: 0.5 + index * 0.2, type: "spring" }}
                  className={`relative w-16 h-16 ${problem.bgColor} rounded-2xl flex items-center justify-center mb-6`}
                >
                  <problem.icon className={`w-8 h-8 ${problem.color}`} />
                  <motion.div
                    className={`absolute inset-0 ${problem.bgColor} rounded-2xl`}
                    animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                  />
                </motion.div>

                <h3 className={`relative text-2xl font-bold mb-4 ${problem.color}`}>
                  {problem.title}
                </h3>
                
                <p className="relative flex-1 text-foreground/80 leading-relaxed font-medium">
                  {problem.description}
                </p>

                {/* Number indicator */}
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 0.1 } : {}}
                  transition={{ delay: 1 + index * 0.2 }}
                  className={`absolute -bottom-4 -right-4 text-[150px] font-black ${problem.color}`}
                >
                  {index + 1}
                </motion.span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { value: "+8%", label: "Рост турпотока", color: "text-[#a3e635]" },
            { value: "40%", label: "Бюджетов в DOOH", color: "text-[#38bdf8]" },
            { value: "#1", label: "CNN Travel 2025", color: "text-[#fde047]" },
            { value: "92.9%", label: "Интернет проникновение", color: "text-[#a3e635]" },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 1.4 + index * 0.1 }}
              whileHover={{ scale: 1.1 }}
              className="text-center p-6 rounded-2xl bg-card/30 border border-border"
            >
              <motion.span
                className={`text-4xl md:text-5xl font-black ${stat.color}`}
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 1.6 + index * 0.1 }}
              >
                {stat.value}
              </motion.span>
              <p className="text-foreground/70 mt-2 text-sm font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
