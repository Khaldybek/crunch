"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { 
  Instagram, 
  Twitter, 
  Youtube, 
  Mail, 
  MapPin,
  ExternalLink,
  Heart
} from "lucide-react"

const socialLinks = [
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Twitter, label: "Twitter", href: "#" },
  { icon: Youtube, label: "YouTube", href: "#" },
]

const footerLinks = [
  {
    title: "Исследование",
    links: [
      { label: "Методология", href: "#" },
      { label: "Кейсы", href: "#cases" },
      { label: "Статистика", href: "#" },
      { label: "Источники", href: "#" },
    ],
  },
  {
    title: "Концепция",
    links: [
      { label: "Маскот Барыс", href: "#mascot" },
      { label: "Бренд-стратегия", href: "#strategy" },
      { label: "DOOH интеграция", href: "#" },
      { label: "3D анимация", href: "#" },
    ],
  },
  {
    title: "Контакты",
    links: [
      { label: "Алматы, Казахстан", href: "#", icon: MapPin },
      { label: "contact@almatyalive.kz", href: "mailto:contact@almatyalive.kz", icon: Mail },
    ],
  },
]

export function FooterSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <footer ref={ref} className="relative pt-20 pb-8 px-6 bg-muted/30 border-t border-border overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 0.05 } : {}}
          className="absolute -bottom-20 -right-20 w-[400px] h-[400px] bg-lime rounded-full blur-3xl"
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 0.05 } : {}}
          transition={{ delay: 0.2 }}
          className="absolute -bottom-20 -left-20 w-[300px] h-[300px] bg-sky rounded-full blur-3xl"
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-5 gap-12 mb-16">
          {/* Brand Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2"
          >
            {/* Logo */}
            <motion.a
              href="#"
              className="text-3xl font-black inline-block mb-6"
              whileHover={{ scale: 1.05 }}
            >
              <span className="text-lime">ALMATY</span>
              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="text-sky inline-block mx-1"
              >
                ♥
              </motion.span>
              <span className="text-yellow">ALIVE</span>
            </motion.a>

            <p className="text-foreground/60 mb-6 max-w-sm leading-relaxed">
              Исследовательский проект о применении моушн-дизайна и графического дизайна 
              для продвижения туристического потенциала Алматы на мировой арене.
            </p>

            {/* Social Links */}
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.3 + index * 0.1, type: "spring" }}
                  whileHover={{ scale: 1.1, y: -3 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center text-foreground/60 hover:text-lime hover:bg-lime/10 transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Links Columns */}
          {footerLinks.map((column, columnIndex) => (
            <motion.div
              key={column.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + columnIndex * 0.1 }}
            >
              <h4 className="font-bold text-foreground mb-6">{column.title}</h4>
              <ul className="space-y-4">
                {column.links.map((link, linkIndex) => (
                  <motion.li
                    key={link.label}
                    initial={{ opacity: 0, x: -10 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.4 + columnIndex * 0.1 + linkIndex * 0.05 }}
                  >
                    <a
                      href={link.href}
                      className="text-foreground/60 hover:text-lime transition-colors flex items-center gap-2 group"
                    >
                      {"icon" in link && link.icon && <link.icon className="w-4 h-4" />}
                      <span>{link.label}</span>
                      {!("icon" in link) && (
                        <ExternalLink className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                      )}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ delay: 0.6, duration: 1 }}
          className="h-px bg-border mb-8"
        />

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <p className="text-foreground/50 text-sm">
            © 2025-2026 Motion Design Research Project. Все права защищены.
          </p>

          <motion.p
            className="text-foreground/50 text-sm flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
          >
            Сделано с{" "}
            <motion.span
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              <Heart className="w-4 h-4 text-sky fill-sky" />
            </motion.span>{" "}
            для <span className="text-lime font-semibold">Алматы</span>
          </motion.p>
        </motion.div>

        {/* Large decorative text */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 0.03 } : {}}
          transition={{ delay: 1 }}
          className="absolute bottom-0 left-1/2 -translate-x-1/2 pointer-events-none select-none"
        >
          <span className="text-[200px] md:text-[300px] font-black text-foreground whitespace-nowrap">
            ALMATY
          </span>
        </motion.div>
      </div>
    </footer>
  )
}
