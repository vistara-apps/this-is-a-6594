import React from 'react'
import { motion } from 'framer-motion'
import { 
  Brain, 
  Zap, 
  Users, 
  BarChart3, 
  CheckCircle, 
  ArrowRight,
  Mail,
  Shield,
  Clock
} from 'lucide-react'
import Navigation from './Navigation'

export default function LandingPage({ onShowAuth, isAuthenticated }) {
  const features = [
    {
      icon: Brain,
      title: 'Smart Triage & Priority Inbox',
      description: 'AI-powered classification of incoming emails into categories like "Urgent", "Reply Needed", "Read Later", and "Low Priority".'
    },
    {
      icon: Zap,
      title: 'Action Shortcuts & Quick Actions',
      description: 'One-tap responses, canned replies with variable insertion, and LLM-powered suggested reply drafts.'
    },
    {
      icon: BarChart3,
      title: 'Workflow Automation & Playbooks',
      description: 'Visual builder to create custom, automated email workflows with triggers and actions.'
    },
    {
      icon: Users,
      title: 'Shared Inboxes & Team Collaboration',
      description: 'Enable teams to manage unified inboxes with assignment, commenting, and SLA tracking.'
    },
    {
      icon: Clock,
      title: 'AI Summaries & Meeting Prep',
      description: 'Generate concise summaries of long email threads and create briefings for meetings.'
    }
  ]

  const plans = [
    {
      name: 'Freemium',
      price: '$0',
      period: 'forever',
      features: [
        'Basic Triage',
        '100 Automations/month',
        'Personal Templates',
        'Mobile App'
      ]
    },
    {
      name: 'Pro',
      price: '$12',
      period: 'per month',
      popular: true,
      features: [
        'Advanced AI Replies',
        'Unlimited Templates',
        'Recurring Automations',
        'Analytics',
        'Gmail + Outlook Integrations',
        'Snooze/Schedule',
        'Priority Support'
      ]
    },
    {
      name: 'Team',
      price: '$45',
      period: 'per user/month',
      features: [
        'Shared Inboxes',
        'SLA & Routing',
        'Assignment & Collaboration',
        'Audit Logs',
        'Admin Panel',
        'SSO',
        'Advanced Security'
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-pink-900">
      <Navigation onShowAuth={onShowAuth} isAuthenticated={isAuthenticated} />
      
      {/* Hero Section */}
      <section className="pt-20 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center lg:text-left"
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                Get it mail tots off your
                <span className="text-pink-400"> liakues specangamed</span>
              </h1>
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                Our templates of curated personalization to a smart tickets
                collection, that and optimize recommendations.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button 
                  onClick={onShowAuth}
                  className="btn-primary bg-pink-500 hover:bg-pink-600 px-8 py-4 text-lg flex items-center justify-center gap-2"
                >
                  Get Started <ArrowRight className="w-5 h-5" />
                </button>
                <button className="btn-secondary bg-white/10 border-white/20 text-white hover:bg-white/20 px-8 py-4 text-lg">
                  Learn More
                </button>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative mx-auto w-80 h-[600px] bg-gray-900 rounded-[3rem] p-2 shadow-2xl">
                <div className="w-full h-full bg-gray-800 rounded-[2.5rem] p-4 overflow-hidden">
                  {/* Phone mockup content */}
                  <div className="bg-gray-700 rounded-xl p-4 mb-4">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-8 h-8 bg-pink-500 rounded-full"></div>
                      <div>
                        <div className="text-white text-sm font-medium">One Password Team</div>
                        <div className="text-gray-400 text-xs">2 min ago</div>
                      </div>
                    </div>
                    <div className="text-white text-sm">Account Security: Your account...</div>
                  </div>
                  
                  <div className="space-y-3">
                    {[1,2,3,4,5].map((i) => (
                      <div key={i} className="bg-gray-700 rounded-lg p-3">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-6 h-6 bg-blue-500 rounded-full"></div>
                          <div className="text-white text-xs">Email {i}</div>
                        </div>
                        <div className="text-gray-400 text-xs">Preview text...</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Floating elements */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute -top-4 -left-4 bg-white rounded-lg p-3 shadow-lg"
              >
                <Mail className="w-6 h-6 text-blue-500" />
              </motion.div>
              
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                className="absolute -bottom-4 -right-4 bg-white rounded-lg p-3 shadow-lg"
              >
                <Brain className="w-6 h-6 text-purple-500" />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white/5 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Powerful Features for Modern Email Management
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Transform your inbox with AI-powered automation and intelligent workflows
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/15 transition-colors"
                >
                  <div className="w-12 h-12 bg-pink-500 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                  <p className="text-gray-300">{feature.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Choose Your Plan
            </h2>
            <p className="text-xl text-gray-300">
              Start free, upgrade as you grow
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`relative bg-white/10 backdrop-blur-sm rounded-xl p-8 ${
                  plan.popular ? 'ring-2 ring-pink-500 scale-105' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-pink-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-white">{plan.price}</span>
                    <span className="text-gray-300 ml-2">{plan.period}</span>
                  </div>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={onShowAuth}
                  className={`w-full py-3 rounded-lg font-medium transition-colors ${
                    plan.popular
                      ? 'bg-pink-500 hover:bg-pink-600 text-white'
                      : 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
                  }`}
                >
                  Get Started
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Mail className="w-8 h-8 text-pink-500" />
              <span className="text-2xl font-bold text-white">FlowMail Pro</span>
            </div>
            <p className="text-gray-400">
              Conquer your inbox with AI-powered organization and automation.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}