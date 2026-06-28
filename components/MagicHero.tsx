'use client'

import { useEffect, useState, useMemo } from 'react'
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion'
import { ArrowRight, Sparkles, Play, Star, ChevronRight } from 'lucide-react'

const FloatingOrb = ({ className, delay = 0 }: { className?: string; delay?: number }) => (
  <motion.div
    className={`absolute rounded-full blur-[100px] opacity-40 ${className}`}
    animate={{
      scale: [1, 1.3, 1],
      rotate: [0, 90, 180, 270, 360],
    }}
    transition={{
      duration: 20,
      repeat: Infinity,
      delay,
      ease: "linear",
    }}
  />
)

const ParticleField = () => {
  const particles = useMemo(() => 
    Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 0.5,
      duration: Math.random() * 15 + 10,
      delay: Math.random() * 8,
      opacity: Math.random() * 0.4 + 0.1,
    })),
    []
  )

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full bg-white"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: particle.size,
            height: particle.size,
          }}
          animate={{
            y: [0, -80, 0],
            opacity: [0, particle.opacity, 0],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  )
}

const GridBackground = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    <div className="absolute inset-0 opacity-[0.02]" 
      style={{
        backgroundImage: `
          linear-gradient(rgba(255,255,255,1) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)
        `,
        backgroundSize: '80px 80px',
      }}
    />
    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#09090b]" />
  </div>
)

const CodeBlock = () => (
  <motion.div
    initial={{ opacity: 0, x: -30 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay: 1.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    className="hidden xl:block absolute left-8 top-1/2 -translate-y-1/2 w-72"
  >
    <div className="glass rounded-2xl p-5 border border-white/5">
      <div className="flex items-center gap-2 mb-4 pb-3 border-b border-white/5">
        <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
        <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
        <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
        <span className="text-white/30 ml-2 text-xs font-mono">deploy.ts</span>
      </div>
      <div className="space-y-2 font-mono text-xs">
        <div className="flex items-center gap-2">
          <span className="text-purple-400">const</span>
          <span className="text-white">app</span>
          <span className="text-white/30">=</span>
          <span className="text-cyan-400">velox</span>
          <span className="text-white/30">.</span>
          <span className="text-yellow-400">create</span>
          <span className="text-white/30">()</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-white/30">.</span>
          <span className="text-yellow-400">ai</span>
          <span className="text-white/30">(</span>
          <span className="text-green-400">&apos;gpt-4&apos;</span>
          <span className="text-white/30">)</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-white/30">.</span>
          <span className="text-yellow-400">deploy</span>
          <span className="text-white/30">()</span>
        </div>
        <div className="flex items-center gap-2 mt-3 pt-3 border-t border-white/5">
          <span className="text-white/30">→</span>
          <span className="text-green-400">Deployed!</span>
          <span className="text-white/20 ml-1">1.8s</span>
        </div>
      </div>
    </div>
  </motion.div>
)

export default function MagicHero() {
  const { scrollY } = useScroll()
  const y1 = useTransform(scrollY, [0, 600], [0, 150])
  const opacity = useTransform(scrollY, [0, 400], [1, 0])
  const scale = useTransform(scrollY, [0, 400], [1, 0.92])

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springX = useSpring(mouseX, { stiffness: 150, damping: 15 })
  const springY = useSpring(mouseY, { stiffness: 150, damping: 15 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20
      const y = (e.clientY / window.innerHeight - 0.5) * 20
      mouseX.set(x)
      mouseY.set(y)
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [mouseX, mouseY])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#09090b]">
      <GridBackground />
      <ParticleField />
      
      <FloatingOrb className="w-[400px] md:w-[500px] h-[400px] md:h-[500px] bg-purple-600/30 -top-48 -left-48 md:-top-64 md:-left-64" delay={0} />
      <FloatingOrb className="w-[300px] md:w-[400px] h-[300px] md:h-[400px] bg-blue-600/20 top-1/3 -right-32 md:-right-48" delay={3} />
      <FloatingOrb className="w-[250px] md:w-[350px] h-[250px] md:h-[350px] bg-pink-600/20 bottom-0 left-1/4" delay={6} />

      <CodeBlock />

      <motion.div 
        style={{ opacity, scale }}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 md:pt-32 pb-16 md:pb-20"
      >
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="mb-8"
          >
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-strong cursor-pointer group"
              whileHover={{ scale: 1.05 }}
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span className="text-white/70 text-sm font-medium">Introducing Velox 2.0</span>
              <ChevronRight className="w-4 h-4 text-white/50 group-hover:translate-x-0.5 transition-transform" />
            </motion.div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-white mb-6 tracking-tight leading-[1.05]"
            style={{
              x: springX,
              y: springY,
            }}
          >
            <span className="block">Build with</span>
            <span className="block mt-1 md:mt-2">
              <span className="gradient-text animate-gradient bg-[length:200%_200%]">
                Intelligence
              </span>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="text-base sm:text-lg md:text-xl lg:text-2xl text-white/50 max-w-3xl mx-auto mb-10 md:mb-12 leading-relaxed text-balance"
          >
            The AI-powered platform that transforms how teams build, deploy, and scale. 
            Ship products 10x faster with intelligent automation.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-12 md:mb-16"
          >
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="group relative inline-flex items-center justify-center gap-2.5 px-7 md:px-8 py-3.5 md:py-4 bg-gradient-to-r from-purple-600 via-violet-600 to-fuchsia-600 text-white rounded-xl font-semibold text-base overflow-hidden shadow-lg shadow-purple-500/25"
            >
              <span className="relative z-10">Start Building Free</span>
              <ArrowRight className="relative z-10 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              <div className="absolute inset-0 bg-gradient-to-r from-fuchsia-600 via-violet-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="group inline-flex items-center justify-center gap-2.5 px-7 md:px-8 py-3.5 md:py-4 glass-strong text-white rounded-xl font-semibold text-base"
            >
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                <Play className="w-3.5 h-3.5 fill-white" />
              </div>
              <span>Watch Demo</span>
            </motion.button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col items-center gap-3"
          >
            <div className="flex items-center gap-0.5">
              {[1, 2, 3, 4, 5].map((i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.7 + i * 0.08 }}
                >
                  <Star className="w-4 h-4 md:w-5 md:h-5 fill-amber-400 text-amber-400" />
                </motion.div>
              ))}
            </div>
            <p className="text-white/40 text-sm">
              Trusted by <span className="text-white/70 font-semibold">10,000+</span> developers worldwide
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{ y: y1 }}
          className="mt-16 md:mt-20 relative"
        >
          <div className="relative rounded-2xl md:rounded-3xl p-[1px] bg-gradient-to-r from-purple-500/50 via-pink-500/50 to-blue-500/50">
            <div className="bg-[#09090b] rounded-2xl md:rounded-3xl overflow-hidden">
              <div className="bg-[#111] h-10 md:h-12 flex items-center gap-2 px-4 border-b border-white/5">
                <div className="flex gap-1.5 md:gap-2">
                  <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-[#ff5f57]" />
                  <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-[#febc2e]" />
                  <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-[#28c840]" />
                </div>
                <div className="flex-1 flex justify-center">
                  <div className="bg-[#09090b] rounded-lg px-4 py-1 text-white/30 text-xs md:text-sm font-mono">
                    app.velox.dev
                  </div>
                </div>
                <div className="w-16 md:w-20" />
              </div>
              
              <div className="p-4 md:p-8 lg:p-10">
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
                  {[
                    { label: "Active Users", value: "24,892", change: "+12.5%", icon: "👥", color: "from-purple-500 to-pink-500" },
                    { label: "Revenue", value: "$84.2K", change: "+8.2%", icon: "💰", color: "from-blue-500 to-cyan-500" },
                    { label: "Conversion", value: "4.8%", change: "+1.2%", icon: "📈", color: "from-orange-500 to-red-500" },
                  ].map((stat, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1 + i * 0.1 }}
                      whileHover={{ y: -4 }}
                      className="bg-white/[0.02] rounded-xl md:rounded-2xl p-4 md:p-5 border border-white/5 hover:border-white/10 transition-all duration-300"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-sm md:text-base">{stat.icon}</span>
                        <span className="text-white/40 text-xs md:text-sm">{stat.label}</span>
                      </div>
                      <p className="text-xl md:text-2xl lg:text-3xl font-bold text-white mb-1">{stat.value}</p>
                      <p className={`text-xs md:text-sm font-medium bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                        {stat.change}
                      </p>
                    </motion.div>
                  ))}
                </div>
                
                <div className="mt-4 md:mt-6 h-28 md:h-36 relative overflow-hidden rounded-xl md:rounded-2xl bg-white/[0.02] border border-white/5 p-3 md:p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white/40 text-xs md:text-sm font-medium">Revenue Growth</span>
                    <span className="text-green-400 text-xs md:text-sm font-medium">+32.1%</span>
                  </div>
                  <div className="relative h-full">
                    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 100" preserveAspectRatio="none">
                      <defs>
                        <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                          <stop offset="0%" stopColor="rgba(168, 85, 247, 0.4)" />
                          <stop offset="100%" stopColor="rgba(168, 85, 247, 0)" />
                        </linearGradient>
                      </defs>
                      <motion.path
                        d="M0,80 Q30,70 60,75 T120,55 T180,65 T240,45 T300,50 T360,35 L400,40 L400,100 L0,100 Z"
                        fill="url(#chartGradient)"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 1.5 }}
                      />
                      <motion.path
                        d="M0,80 Q30,70 60,75 T120,55 T180,65 T240,45 T300,50 T360,35 L400,40"
                        fill="none"
                        stroke="rgba(168, 85, 247, 0.8)"
                        strokeWidth="2"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 2, delay: 1.5, ease: "easeOut" }}
                      />
                    </svg>
                    <motion.div
                      className="absolute w-3 h-3 bg-white rounded-full shadow-lg shadow-purple-500/50"
                      initial={{ left: '0%', top: '80%' }}
                      animate={{ left: '90%', top: '40%' }}
                      transition={{ duration: 2, delay: 1.5, ease: "easeOut" }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="mt-16 md:mt-20"
        >
          <p className="text-white/25 text-xs md:text-sm text-center mb-6 font-medium tracking-wide uppercase">Trusted by innovative companies</p>
          <div className="relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-20 md:w-32 bg-gradient-to-r from-[#09090b] to-transparent z-10" />
            <div className="absolute right-0 top-0 bottom-0 w-20 md:w-32 bg-gradient-to-l from-[#09090b] to-transparent z-10" />
            <div className="flex animate-marquee gap-10 md:gap-16 items-center whitespace-nowrap">
              {['Google', 'Microsoft', 'Stripe', 'Vercel', 'Netlify', 'Linear', 'Notion', 'Figma', 'Google', 'Microsoft', 'Stripe', 'Vercel'].map((company, i) => (
                <span key={i} className="text-white/15 text-lg md:text-xl font-bold tracking-wider flex-shrink-0">
                  {company}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>

      <div className="absolute bottom-0 left-0 right-0 h-32 md:h-40 bg-gradient-to-t from-[#09090b] to-transparent" />
    </section>
  )
}
