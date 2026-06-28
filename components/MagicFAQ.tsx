'use client'

import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { Plus, Minus, HelpCircle } from 'lucide-react'

const faqs = [
  {
    question: 'How does the free trial work?',
    answer: 'Start your 14-day free trial with full access to all features. No credit card required. Simply sign up and start building. If you decide not to continue, your account will simply pause.',
  },
  {
    question: 'Can I change my plan later?',
    answer: 'Absolutely! You can upgrade or downgrade your plan at any time. When upgrading, you\'ll be prorated for the remainder of your billing cycle. Downgrades take effect at the next billing date.',
  },
  {
    question: 'What kind of support do you offer?',
    answer: 'We offer email support for all plans, priority support for Professional plans, and dedicated support with an account manager for Enterprise customers. Our average response time is under 2 hours.',
  },
  {
    question: 'Is there a limit on API calls?',
    answer: 'Starter plans include 10,000 API calls per month, Professional plans include 100,000, and Enterprise plans have unlimited API calls. Need more? Contact us for custom limits.',
  },
  {
    question: 'Do you offer refunds?',
    answer: 'Yes! We offer a 30-day money-back guarantee on all paid plans. If you\'re not satisfied for any reason, contact us within 30 days of your purchase for a full refund.',
  },
  {
    question: 'Can I integrate with my existing tools?',
    answer: 'FlowAI integrates with 100+ tools including GitHub, GitLab, Slack, Jira, Linear, and more. We also offer a robust API for custom integrations.',
  },
]

const FAQItem = ({ faq, index }: { faq: typeof faqs[0]; index: number }) => {
  const [isOpen, setIsOpen] = useState(false)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="border-b border-white/5 last:border-0"
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-5 md:py-6 flex items-center justify-between text-left group"
      >
        <span className="text-base md:text-lg font-medium text-white/80 group-hover:text-white transition-colors pr-4">
          {faq.question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-white/10 transition-colors"
        >
          {isOpen ? (
            <Minus className="w-4 h-4 text-white/60" />
          ) : (
            <Plus className="w-4 h-4 text-white/60" />
          )}
        </motion.div>
      </button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-5 md:pb-6 text-white/40 text-sm md:text-base leading-relaxed">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function MagicFAQ() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-[#09090b] relative overflow-hidden">
      <div className="max-w-4xl mx-auto relative" ref={ref}>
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
            <HelpCircle className="w-4 h-4 text-blue-400" />
            <span className="text-white/70 text-sm font-medium">FAQ</span>
          </motion.div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 md:mb-6 tracking-tight">
            Frequently asked{' '}
            <span className="gradient-text">questions</span>
          </h2>
          <p className="text-lg md:text-xl text-white/40 max-w-2xl mx-auto">
            Everything you need to know about FlowAI.
          </p>
        </motion.div>

        <div className="bg-[#111] rounded-2xl md:rounded-3xl border border-white/5 p-5 md:p-8">
          {faqs.map((faq, index) => (
            <FAQItem key={index} faq={faq} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-8 md:mt-10 text-center"
        >
          <p className="text-white/40 text-sm">
            Still have questions?{' '}
            <a href="#contact" className="text-purple-400 hover:text-purple-300 transition-colors">
              Contact our support team
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
