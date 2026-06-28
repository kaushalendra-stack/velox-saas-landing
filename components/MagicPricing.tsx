'use client'

import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { Check, Sparkles, ArrowRight, Zap, Infinity } from 'lucide-react'

const plans = [
  {
    name: 'Starter',
    description: 'Perfect for individuals and small projects',
    price: { monthly: 29, yearly: 24 },
    features: [
      '5 Projects',
      '10GB Storage',
      'Basic Analytics',
      'Email Support',
      'API Access',
      'Community Forum',
    ],
    cta: 'Start Free Trial',
    popular: false,
    gradient: 'from-zinc-500 to-zinc-600',
  },
  {
    name: 'Professional',
    description: 'Best for growing teams and businesses',
    price: { monthly: 79, yearly: 65 },
    features: [
      'Unlimited Projects',
      '100GB Storage',
      'Advanced Analytics',
      'Priority Support',
      'Full API Access',
      'Custom Domains',
      'Team Collaboration',
      'Custom Integrations',
    ],
    cta: 'Start Free Trial',
    popular: true,
    gradient: 'from-purple-500 via-violet-500 to-fuchsia-500',
  },
  {
    name: 'Enterprise',
    description: 'For large-scale operations',
    price: { monthly: 199, yearly: 165 },
    features: [
      'Everything in Pro',
      'Unlimited Storage',
      'Custom Analytics',
      'Dedicated Support',
      'SLA Guarantee',
      'SSO & SAML',
      'Custom Integrations',
      'Phone Support',
      'Onboarding Manager',
    ],
    cta: 'Contact Sales',
    popular: false,
    gradient: 'from-blue-500 to-cyan-500',
  },
]

export default function MagicPricing() {
  const [isYearly, setIsYearly] = useState(false)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="pricing" className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-[#09090b] relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 md:w-[500px] h-80 md:h-[500px] bg-purple-600/[0.05] rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 md:w-[500px] h-80 md:h-[500px] bg-pink-600/[0.05] rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-12 md:mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-strong mb-6 md:mb-8"
          >
            <Zap className="w-4 h-4 text-amber-400" />
            <span className="text-white/70 text-sm font-medium">Simple Pricing</span>
          </motion.div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 md:mb-6 tracking-tight">
            Start building for{' '}
            <span className="gradient-text">
              free
            </span>
          </h2>
          <p className="text-lg md:text-xl text-white/40 max-w-2xl mx-auto mb-8 md:mb-10">
            No hidden fees. No surprises. Upgrade as you grow.
          </p>

          <div className="inline-flex items-center gap-3 md:gap-4 p-1.5 rounded-full glass">
            <span className={`text-sm px-3 py-1.5 rounded-full transition-all ${!isYearly ? 'bg-white/10 text-white' : 'text-white/50'}`}>
              Monthly
            </span>
            <motion.button
              onClick={() => setIsYearly(!isYearly)}
              className={`relative w-12 md:w-14 h-7 rounded-full transition-colors ${
                isYearly ? 'bg-gradient-to-r from-purple-500 to-pink-500' : 'bg-white/10'
              }`}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                className="absolute top-1 w-5 h-5 bg-white rounded-full shadow-lg"
                animate={{ left: isYearly ? 28 : 4 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
            </motion.button>
            <span className={`text-sm px-3 py-1.5 rounded-full transition-all ${isYearly ? 'bg-white/10 text-white' : 'text-white/50'}`}>
              Yearly
            </span>
            <span className="text-xs text-green-400 font-medium bg-green-400/10 px-2 py-0.5 rounded-full">
              Save 20%
            </span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 lg:gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -8 }}
              className={`relative ${plan.popular ? 'md:-mt-4 md:mb-4' : ''}`}
            >
              {plan.popular && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: -10 }}
                  animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
                  transition={{ delay: 0.5, type: "spring", stiffness: 400 }}
                  className="absolute -top-3 md:-top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-gradient-to-r from-purple-500 via-violet-500 to-fuchsia-500 text-white text-xs md:text-sm font-semibold rounded-full flex items-center gap-1.5 shadow-lg shadow-purple-500/25 z-10"
                >
                  <Sparkles className="w-3 h-3" />
                  Most Popular
                </motion.div>
              )}

              <div className={`relative h-full bg-[#111] rounded-2xl md:rounded-3xl p-6 md:p-8 border ${
                plan.popular 
                  ? 'border-purple-500/30 shadow-2xl shadow-purple-500/10' 
                  : 'border-white/5 hover:border-white/10'
              } overflow-hidden group transition-all duration-500`}>
                {plan.popular && (
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/[0.05] to-pink-500/[0.05]" />
                )}
                <div className={`absolute -top-24 -right-24 w-48 h-48 bg-gradient-to-br ${plan.gradient} rounded-full blur-3xl opacity-[0.05] group-hover:opacity-[0.1] transition-opacity duration-500`} />
                
                <div className="relative">
                  <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                  <p className="text-white/40 text-sm mb-6">{plan.description}</p>
                  
                  <div className="flex items-baseline gap-1 mb-8">
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={isYearly ? 'yearly' : 'monthly'}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="text-4xl md:text-5xl font-bold text-white"
                      >
                        ${isYearly ? plan.price.yearly : plan.price.monthly}
                      </motion.span>
                    </AnimatePresence>
                    <span className="text-white/40">/month</span>
                  </div>

                  <ul className="space-y-3 md:space-y-4 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <motion.li
                        key={featureIndex}
                        initial={{ opacity: 0, x: -15 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: 0.3 + featureIndex * 0.04 }}
                        className="flex items-center gap-3"
                      >
                        <div className={`w-5 h-5 rounded-full bg-gradient-to-r ${plan.gradient} flex items-center justify-center shrink-0`}>
                          <Check className="w-3 h-3 text-white" strokeWidth={3} />
                        </div>
                        <span className="text-white/60 text-sm">{feature}</span>
                      </motion.li>
                    ))}
                  </ul>

                  <motion.button
                    whileHover={{ scale: 1.02, boxShadow: plan.popular ? "0 0 40px rgba(168, 85, 247, 0.4)" : "none" }}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full py-3.5 md:py-4 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all duration-300 ${
                      plan.popular
                        ? 'bg-gradient-to-r from-purple-600 via-violet-600 to-fuchsia-600 text-white shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40'
                        : 'bg-white/5 text-white border border-white/10 hover:bg-white/10 hover:border-white/20'
                    }`}
                  >
                    {plan.cta}
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-10 md:mt-14 text-center"
        >
          <p className="text-white/40 text-sm">
            All plans include 14-day free trial. No credit card required.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
