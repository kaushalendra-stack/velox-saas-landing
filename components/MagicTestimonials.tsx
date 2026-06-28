'use client'

import { useRef, useState, useEffect } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'CEO at TechCorp',
    content: 'This platform has completely transformed how we build and deploy. The AI-powered analytics alone have saved us countless hours every week.',
    rating: 5,
    avatar: 'SC',
    gradient: 'from-violet-500 to-purple-600',
  },
  {
    name: 'Michael Rodriguez',
    role: 'CTO at StartupXYZ',
    content: 'Best developer experience I have ever had. The documentation is excellent and the support team is incredibly responsive to our needs.',
    rating: 5,
    avatar: 'MR',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    name: 'Emily Watson',
    role: 'Lead Engineer at DataCo',
    content: 'We migrated from our old stack and the difference is night and day. Performance, reliability, and developer happiness all went through the roof.',
    rating: 5,
    avatar: 'EW',
    gradient: 'from-emerald-500 to-green-500',
  },
  {
    name: 'David Kim',
    role: 'Founder at LaunchPad',
    content: 'As a solo founder, this tool is like having a full team. The visual workflows saved me months of development time.',
    rating: 5,
    avatar: 'DK',
    gradient: 'from-orange-500 to-red-500',
  },
]

export default function MagicTestimonials() {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1)
      setCurrent((prev) => (prev + 1) % testimonials.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  const next = () => {
    setDirection(1)
    setCurrent((prev) => (prev + 1) % testimonials.length)
  }
  
  const prev = () => {
    setDirection(-1)
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0,
      scale: 0.95,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 100 : -100,
      opacity: 0,
      scale: 0.95,
    }),
  }

  return (
    <section id="testimonials" className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-[#09090b] relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] md:w-[800px] h-[500px] md:h-[800px] bg-purple-600/[0.03] rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16 md:mb-20"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 md:mb-6 tracking-tight">
            Loved by{' '}
            <span className="gradient-text">
              10,000+
            </span>{' '}
            developers
          </h2>
          <p className="text-lg md:text-xl text-white/40 max-w-2xl mx-auto">
            See why teams around the world choose FlowAI for their projects.
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          <div className="absolute -left-4 md:-left-8 top-1/2 -translate-y-1/2 opacity-10 pointer-events-none hidden md:block">
            <Quote className="w-20 md:w-28 h-20 md:h-28 text-purple-500" />
          </div>

          <div className="min-h-[280px] md:min-h-[320px] relative">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ 
                  duration: 0.5, 
                  ease: [0.16, 1, 0.3, 1] 
                }}
                className="absolute inset-0"
              >
                <div className="bg-[#111] border border-white/5 rounded-2xl md:rounded-3xl p-6 md:p-10 lg:p-12">
                  <div className="flex gap-1 mb-5 md:mb-6">
                    {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 + i * 0.08 }}
                      >
                        <Star className="w-5 h-5 md:w-6 md:h-6 fill-amber-400 text-amber-400" />
                      </motion.div>
                    ))}
                  </div>

                  <p className="text-lg md:text-xl lg:text-2xl text-white/70 mb-8 md:mb-10 leading-relaxed text-balance">
                    &ldquo;{testimonials[current].content}&rdquo;
                  </p>

                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 md:w-14 md:h-14 rounded-full bg-gradient-to-br ${testimonials[current].gradient} flex items-center justify-center shadow-lg`}>
                      <span className="text-white font-bold text-sm md:text-base">
                        {testimonials[current].avatar}
                      </span>
                    </div>
                    <div>
                      <div className="font-semibold text-white text-base md:text-lg">
                        {testimonials[current].name}
                      </div>
                      <div className="text-white/40 text-sm">
                        {testimonials[current].role}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-center gap-4 mt-8 md:mt-10">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={prev}
              className="w-10 h-10 md:w-12 md:h-12 rounded-full glass flex items-center justify-center text-white/50 hover:text-white transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </motion.button>
            
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <motion.button
                  key={i}
                  onClick={() => {
                    setDirection(i > current ? 1 : -1)
                    setCurrent(i)
                  }}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === current 
                      ? 'w-8 bg-gradient-to-r from-purple-500 to-pink-500' 
                      : 'w-2 bg-white/20 hover:bg-white/40'
                  }`}
                />
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={next}
              className="w-10 h-10 md:w-12 md:h-12 rounded-full glass flex items-center justify-center text-white/50 hover:text-white transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 md:mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8"
        >
          {[
            { value: '10K+', label: 'Active Users' },
            { value: '99.9%', label: 'Uptime' },
            { value: '4.9/5', label: 'User Rating' },
            { value: '24/7', label: 'Support' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 + i * 0.1 }}
              className="text-center p-4 md:p-6 rounded-xl md:rounded-2xl glass"
            >
              <div className="text-2xl md:text-3xl lg:text-4xl font-bold gradient-text mb-1 md:mb-2">
                {stat.value}
              </div>
              <div className="text-white/40 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
