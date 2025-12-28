'use client'

import { Brain, Zap, Shield, ArrowRight, Check } from 'lucide-react'

export default function About() {
  return (
    <div className="space-y-24 py-20">
      {/* Hero Section */}
      <section className="text-center space-y-6 animate-fadeInUp">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-100 to-cyan-100 dark:from-blue-900/30 dark:to-cyan-900/30 border border-blue-200 dark:border-blue-800">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">About Us</span>
        </div>
        <h1 className="text-6xl md:text-7xl font-bold">
          AI Resume <span className="gradient-text">Builder</span>
        </h1>
        <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed">
          We're revolutionizing how professionals create resumes. By combining intuitive design with AI-powered intelligence, we help you build resumes that actually get noticed by recruiters and ATS systems.
        </p>
      </section>

      {/* How AI Helps Section */}
      <section className="space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">How AI Helps You</h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Our intelligent system works behind the scenes to enhance every aspect of your resume
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {[
            {
              icon: Brain,
              title: "Smart Content",
              subtitle: "AI-powered suggestions",
              description: "Get intelligent suggestions for skill descriptions and job experience summaries. Our AI helps you highlight your achievements and capabilities in the most impactful way.",
              color: "from-blue-500 to-cyan-500"
            },
            {
              icon: Zap,
              title: "Instant Optimization",
              subtitle: "Real-time improvements",
              description: "Receive real-time feedback on your resume content. Our AI analyzes your text and suggests improvements for clarity, impact, and ATS compatibility.",
              color: "from-yellow-500 to-orange-500"
            },
            {
              icon: Shield,
              title: "Professional Design",
              subtitle: "Proven templates",
              description: "Choose from professionally designed templates that are proven to get results. Each template is optimized for both human recruiters and ATS systems.",
              color: "from-green-500 to-emerald-500"
            }
          ].map((item, idx) => {
            const Icon = item.icon
            return (
              <div
                key={idx}
                className="group relative overflow-hidden rounded-2xl p-8 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 border border-slate-200 dark:border-slate-700 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2"
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${item.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                <div className="relative">
                  <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${item.color} text-white mb-4`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                  <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 mb-4">{item.subtitle}</p>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{item.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Features Grid */}
      <section className="space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">Powerful Features</h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Everything you need to create a standout resume
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {[
            { icon: "💼", title: "Professional Templates", desc: "Carefully crafted templates designed by HR professionals" },
            { icon: "⚡", title: "One-Click Download", desc: "Export your resume as PDF or Word instantly" },
            { icon: "🎨", title: "Customizable Design", desc: "Personalize colors, fonts, and layouts to match your style" },
            { icon: "🔍", title: "ATS Optimization", desc: "Ensure your resume passes Applicant Tracking Systems" },
            { icon: "📱", title: "Mobile Responsive", desc: "Create and edit your resume on any device" },
            { icon: "🚀", title: "Lightning Fast", desc: "Optimized performance for seamless experience" }
          ].map((feature, idx) => (
            <div
              key={idx}
              className="group relative overflow-hidden rounded-xl p-6 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900/50 dark:to-slate-800/50 border border-slate-200 dark:border-slate-700/50 transition-all duration-300 hover:shadow-lg hover:border-blue-400 dark:hover:border-blue-600"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 to-cyan-500/0 group-hover:from-blue-500/10 group-hover:to-cyan-500/10 transition-all duration-300" />
              <div className="relative">
                <div className="text-3xl mb-3">{feature.icon}</div>
                <h4 className="font-bold text-lg mb-2">{feature.title}</h4>
                <p className="text-slate-600 dark:text-slate-400 text-sm">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">How It Works</h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Getting started is simple and straightforward
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-4">
          {[
            { num: "1", title: "Fill Your Info", desc: "Enter your personal details, skills, and work experience" },
            { num: "2", title: "Get AI Help", desc: "Receive intelligent recommendations to enhance content" },
            { num: "3", title: "Preview & Edit", desc: "See your resume in real-time and make adjustments" },
            { num: "4", title: "Download", desc: "Export your professional resume instantly" }
          ].map((step, idx) => (
            <div key={idx} className="relative group">
              <div className="relative rounded-2xl p-6 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 border border-slate-200 dark:border-slate-700 text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-2 h-full flex flex-col justify-between">
                <div>
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white text-2xl font-bold">
                    {step.num}
                  </div>
                  <h4 className="text-xl font-bold mb-3">{step.title}</h4>
                  <p className="text-slate-600 dark:text-slate-400">{step.desc}</p>
                </div>
              </div>
              {idx < 3 && (
                <div className="hidden md:flex absolute top-1/2 -right-4 transform translate-x-full -translate-y-1/2 text-slate-300 dark:text-slate-600">
                  <ArrowRight className="h-6 w-6" />
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="relative overflow-hidden rounded-3xl p-12 md:p-16 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 border border-blue-200 dark:border-blue-800">
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gradient-to-r from-blue-400 to-cyan-400 opacity-10 blur-3xl" />
        <div className="absolute -left-20 -bottom-20 h-64 w-64 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 opacity-10 blur-3xl" />
        
        <div className="relative">
          <h2 className="text-4xl md:text-5xl font-bold mb-12">Why Choose Us?</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              "Free and easy to use - no subscription required",
              "AI-powered content suggestions for better impact",
              "Multiple professional templates to choose from",
              "Mobile-responsive design for editing on any device",
              "Optimized for ATS (Applicant Tracking Systems)",
              "Real-time preview as you build your resume"
            ].map((item, idx) => (
              <div key={idx} className="flex items-start gap-4">
                <div className="flex-shrink-0 mt-1">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-green-500 to-emerald-500">
                    <Check className="h-5 w-5 text-white" />
                  </div>
                </div>
                <p className="text-lg text-slate-700 dark:text-slate-300 font-medium">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="text-center space-y-8 py-12">
        <h2 className="text-5xl md:text-6xl font-bold">
          Ready to Build Your <span className="gradient-text">Perfect Resume?</span>
        </h2>
        <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          Join thousands of professionals who have created stunning resumes with our platform. Start for free today!
        </p>
        <a
          href="/"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 text-white text-lg font-bold transition-all hover:shadow-2xl hover:shadow-blue-500/50 hover:scale-110 active:scale-95"
        >
          Go to Resume Builder
          <ArrowRight className="h-5 w-5" />
        </a>
      </section>
    </div>
  )
}
