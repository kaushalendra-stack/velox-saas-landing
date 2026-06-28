'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { 
  Sparkles, Brain, Layers, Workflow, Lock, Gauge, Zap,
  Globe, Shield, Code2, Database, Cloud, Cpu
} from 'lucide-react'

const features = [
  {
    icon: Brain,
    title: "AI-Powered Analytics",
    description: "Machine learning algorithms analyze your data in real-time, providing insights that would take hours to uncover manually.",
    gradient: "from-violet-500 to-purple-600",
    delay: 0,
  },
  {
    icon: Zap,
    title: "Lightning Fast Deploys",
    description: "Deploy to 50+ global edge locations in seconds. Your users get blazing fast load times, everywhere.",
    gradient: "from-amber-500 to-orange-600",
    delay: 0.1,
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "SOC2 compliant with end-to-end encryption, SSO, and advanced threat detection built-in from day one.",
    gradient: "from-emerald-500 to-green-600",
    delay: 0.2,
  },
  {
    icon: Layers,
    title: "Component Library",
    description: "500+ pre-built, customizable components. Design beautiful interfaces without writing a single line of CSS.",
    gradient: "from-blue-500 to-cyan-600",
    delay: 0.3,
  },
  {
    icon: Workflow,
    title: "Visual Workflows",
    description: "Build complex automations with our drag-and-drop workflow editor. No code required, infinite possibilities.",
    gradient: "from-pink-500 to-rose-600",
    delay: 0.4,
  },
  {
    icon: Gauge,
    title: "Real-time Monitoring",
    description: "Track performance, errors, and user behavior with live dashboards and instant alerts via Slack or email.",
    gradient: "from-indigo-500 to-violet-600",
    delay: 0.5,
  },
  {
    icon: Globe,
    title: "Global CDN",
    description: "Content delivered from 200+ edge nodes worldwide. Sub-50ms response times for your global audience.",
    gradient: "from-cyan-500 to-teal-600",
    delay: 0.6,
  },
  {
    icon: Database,
    title: "Smart Database",
    description: "Auto-scaling database with built-in caching, backups, and point-in-time recovery. Zero config required.",
    gradient: "from-rose-500 to-pink-600",
    delay: 0.7,
  },
  {
    icon: Code2,
    title: "Developer API",
    description: "Full REST and GraphQL APIs with comprehensive documentation, SDKs, and interactive playground.",
    gradient: "from-lime-500 to-green-600",
    delay: 0.8,
  },
]

const FeatureCard = ({ feature, index }: { feature: typeof features[0]; index: number }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ 
        duration: 0.6, 
        delay: feature.delay,
        ease: [0.16, 1, 0.3, 1]
      }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="group relative"
    >
      <div className={`absolute -inset-[1px] bg-gradient-to-r ${feature.gradient} rounded-2xl md:rounded-3xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500`} />
      
      <div className="relative h-full bg-[#111] border border-white/5 rounded-2xl md:rounded-3xl p-6 md:p-8 overflow-hidden group-hover:border-white/10 transition-all duration-500">
        <div className={`absolute -top-24 -right-24 w-48 h-48 bg-gradient-to-br ${feature.gradient} rounded-full blur-3xl opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
        
        <motion.div
          whileHover={{ rotate: 12, scale: 1.1 }}
          transition={{ type: "spring", stiffness: 400, damping: 15 }}
          className={`relative w-12 h-12 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-5 md:mb-6 shadow-lg group-hover:shadow-xl transition-shadow duration-300`}
        >
          <feature.icon className="w-6 h-6 md:w-7 md:h-7 text-white" />
        </motion.div>
        
        <h3 className="text-lg md:text-xl font-bold text-white mb-3 group-hover:text-white transition-colors">
          {feature.title}
        </h3>
        <p className="text-white/40 text-sm md:text-base leading-relaxed group-hover:text-white/50 transition-colors">
          {feature.description}
        </p>
        
        <div className={`absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r ${feature.gradient} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`} />
      </div>
    </motion.div>
  )
}

export default function MagicFeatures() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="features" className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-[#09090b] relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] md:w-[1000px] h-[600px] md:h-[1000px] bg-purple-600/[0.03] rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16 md:mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-strong mb-6 md:mb-8"
          >
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span className="text-white/70 text-sm font-medium">Powerful Features</span>
          </motion.div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 md:mb-6 tracking-tight">
            Everything you need to{' '}
            <span className="gradient-text">
              ship faster
            </span>
          </h2>
          <p className="text-lg md:text-xl text-white/40 max-w-3xl mx-auto text-balance">
            A complete toolkit designed to help you build, iterate, and scale with confidence.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {features.map((feature, index) => (
            <FeatureCard key={index} feature={feature} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-12 md:mt-16 text-center"
        >
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass-strong text-white/80 hover:text-white transition-colors"
          >
            <span>View all features</span>
            <Cloud className="w-4 h-4" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
