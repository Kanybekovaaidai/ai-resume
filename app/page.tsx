'use client'

import { useState } from 'react'
import { Plus, Trash2, Download, Sparkles, FileText } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

interface Experience {
  id: string
  company: string
  position: string
  duration: string
  description: string
}

interface Skill {
  id: string
  name: string
}

export default function Home() {
  const [fullName, setFullName] = useState('')
  const [profession, setProfession] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [skills, setSkills] = useState<Skill[]>([])
  const [newSkill, setNewSkill] = useState('')
  const [experiences, setExperiences] = useState<Experience[]>([])
  const [resumeGenerated, setResumeGenerated] = useState(false)

  const addSkill = () => {
    if (newSkill.trim()) {
      setSkills([...skills, { id: Date.now().toString(), name: newSkill }])
      setNewSkill('')
    }
  }

  const removeSkill = (id: string) => {
    setSkills(skills.filter(skill => skill.id !== id))
  }

  const addExperience = () => {
    const newExp: Experience = {
      id: Date.now().toString(),
      company: '',
      position: '',
      duration: '',
      description: '',
    }
    setExperiences([...experiences, newExp])
  }

  const updateExperience = (id: string, field: keyof Experience, value: string) => {
    setExperiences(experiences.map(exp => 
      exp.id === id ? { ...exp, [field]: value } : exp
    ))
  }

  const removeExperience = (id: string) => {
    setExperiences(experiences.filter(exp => exp.id !== id))
  }

  const generateResume = () => {
    setResumeGenerated(true)
  }

  const downloadResume = () => {
    const resumeContent = `
${fullName}
${profession}

Contact Information:
Email: ${email}
Phone: ${phone}

Professional Summary:
${profession} with expertise in various areas.

Skills:
${skills.map(skill => `• ${skill.name}`).join('\n')}

Experience:
${experiences.map(exp => `
${exp.position} at ${exp.company}
${exp.duration}
${exp.description}
`).join('\n')}
    `.trim()

    const blob = new Blob([resumeContent], { type: 'text/plain' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${fullName}-resume.txt`
    a.click()
    window.URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-12 py-12">
      {/* Hero Section */}
      <div className="text-center space-y-6 animate-fadeInUp">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-100 to-cyan-100 dark:from-blue-900/30 dark:to-cyan-900/30">
          <Sparkles className="h-4 w-4 text-blue-600 dark:text-blue-400" />
          <span className="text-sm font-medium text-blue-600 dark:text-blue-400">AI-Powered Resume Builder</span>
        </div>
        <h1 className="text-5xl md:text-6xl font-bold">
          Build Your Perfect <span className="gradient-text">Resume</span>
        </h1>
        <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          Create a professional resume in minutes with our intuitive builder. Add your skills, experience, and let AI help you shine.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3 lg:gap-6">
        {/* Form Section */}
        <div className="lg:col-span-2 space-y-6">
          {/* Personal Info */}
          <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 border border-slate-200 dark:border-slate-700 p-8 transition-all duration-300">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-blue-500/0 to-cyan-500/0 group-hover:from-blue-500/5 group-hover:via-blue-500/5 group-hover:to-cyan-500/5 transition-all duration-300" />
            <div className="relative">
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <FileText className="h-6 w-6 text-blue-500" />
                Personal Information
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold mb-2 text-slate-700 dark:text-slate-300">Full Name</label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="John Doe"
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-50 placeholder-slate-400 dark:placeholder-slate-500 transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2 text-slate-700 dark:text-slate-300">Professional Title</label>
                  <input
                    type="text"
                    value={profession}
                    onChange={(e) => setProfession(e.target.value)}
                    placeholder="Full Stack Developer"
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-50 placeholder-slate-400 dark:placeholder-slate-500 transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2 text-slate-700 dark:text-slate-300">Email</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="john@example.com"
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-50 placeholder-slate-400 dark:placeholder-slate-500 transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2 text-slate-700 dark:text-slate-300">Phone</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (555) 000-0000"
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-50 placeholder-slate-400 dark:placeholder-slate-500 transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Skills Section */}
          <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 border border-slate-200 dark:border-slate-700 p-8 transition-all duration-300">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/0 via-purple-500/0 to-pink-500/0 group-hover:from-purple-500/5 group-hover:via-purple-500/5 group-hover:to-pink-500/5 transition-all duration-300" />
            <div className="relative">
              <h3 className="text-2xl font-bold mb-6">Skills</h3>
              <div className="flex gap-2 mb-4">
                <input
                  type="text"
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && addSkill()}
                  placeholder="e.g., React, TypeScript"
                  className="flex-1 px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-50 placeholder-slate-400 dark:placeholder-slate-500 transition-all focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
                <button
                  onClick={addSkill}
                  className="px-4 py-3 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold transition-all hover:shadow-lg hover:scale-105 active:scale-95"
                >
                  <Plus className="h-5 w-5" />
                </button>
              </div>
              <div className="flex flex-wrap gap-3">
                {skills.map(skill => (
                  <div
                    key={skill.id}
                    className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/40 dark:to-pink-900/40 text-purple-900 dark:text-purple-200 font-medium group/skill"
                  >
                    {skill.name}
                    <button
                      onClick={() => removeSkill(skill.id)}
                      className="opacity-0 group-hover/skill:opacity-100 transition-opacity"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Experience Section */}
          <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 border border-slate-200 dark:border-slate-700 p-8 transition-all duration-300">
            <div className="absolute inset-0 bg-gradient-to-r from-green-500/0 via-green-500/0 to-blue-500/0 group-hover:from-green-500/5 group-hover:via-green-500/5 group-hover:to-blue-500/5 transition-all duration-300" />
            <div className="relative">
              <h3 className="text-2xl font-bold mb-6">Experience</h3>
              <div className="space-y-4">
                {experiences.map((exp, idx) => (
                  <div key={exp.id} className="relative p-5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm hover:bg-white dark:hover:bg-slate-800 transition-all">
                    <div className="absolute -left-2 top-6 h-3 w-3 rounded-full bg-gradient-to-r from-green-500 to-blue-500" />
                    <div className="space-y-3 ml-4">
                      <input
                        type="text"
                        value={exp.company}
                        onChange={(e) => updateExperience(exp.id, 'company', e.target.value)}
                        placeholder="Company Name"
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      />
                      <input
                        type="text"
                        value={exp.position}
                        onChange={(e) => updateExperience(exp.id, 'position', e.target.value)}
                        placeholder="Position"
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-50 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      />
                      <input
                        type="text"
                        value={exp.duration}
                        onChange={(e) => updateExperience(exp.id, 'duration', e.target.value)}
                        placeholder="Duration (e.g., 2020 - 2023)"
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      />
                      <textarea
                        value={exp.description}
                        onChange={(e) => updateExperience(exp.id, 'description', e.target.value)}
                        placeholder="Description of your responsibilities and achievements"
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent min-h-[80px] resize-none"
                      />
                      <button
                        onClick={() => removeExperience(exp.id)}
                        className="text-red-500 hover:text-red-700 dark:hover:text-red-400 text-sm font-medium transition-colors flex items-center gap-1"
                      >
                        <Trash2 className="h-4 w-4" />
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <button
                onClick={addExperience}
                className="mt-4 w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg border-2 border-dashed border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-400 font-semibold hover:border-green-500 hover:text-green-600 dark:hover:text-green-400 transition-all"
              >
                <Plus className="h-5 w-5" />
                Add Experience
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 pt-4">
            <button
              onClick={generateResume}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-bold text-lg transition-all hover:shadow-xl hover:shadow-blue-500/50 hover:scale-105 active:scale-95"
            >
              <Sparkles className="h-5 w-5" />
              Generate Preview
            </button>
            <button
              onClick={downloadResume}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-slate-50 font-bold text-lg transition-all hover:shadow-lg hover:scale-105 active:scale-95"
            >
              <Download className="h-5 w-5" />
              Download
            </button>
          </div>
        </div>

        {/* Preview Section */}
        <div className="lg:col-span-1">
          {resumeGenerated && (
            <div className="sticky top-8 space-y-6 animate-slideInRight">
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 border border-blue-200 dark:border-blue-800 p-8 shadow-xl">
                <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-to-r from-blue-400 to-cyan-400 opacity-10 blur-2xl" />
                <div className="relative">
                  {fullName && (
                    <div className="text-center border-b border-blue-200 dark:border-blue-800 pb-6 mb-6">
                      <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-50">{fullName}</h2>
                      <p className="text-lg font-semibold text-transparent bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text mt-1">{profession}</p>
                      <div className="text-sm text-slate-600 dark:text-slate-400 mt-3 space-y-1">
                        {email && <p>{email}</p>}
                        {phone && <p>{phone}</p>}
                      </div>
                    </div>
                  )}

                  {skills.length > 0 && (
                    <div className="mb-6">
                      <h4 className="font-bold text-slate-900 dark:text-slate-50 mb-3">Skills</h4>
                      <div className="flex flex-wrap gap-2">
                        {skills.map(skill => (
                          <span
                            key={skill.id}
                            className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300"
                          >
                            {skill.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {experiences.length > 0 && (
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-slate-50 mb-3">Experience</h4>
                      <div className="space-y-3">
                        {experiences.map(exp => (
                          exp.company && (
                            <div key={exp.id} className="text-sm">
                              <p className="font-bold text-slate-900 dark:text-slate-50">{exp.position}</p>
                              <p className="text-xs text-slate-600 dark:text-slate-400">{exp.company}</p>
                              {exp.duration && (
                                <p className="text-xs text-slate-500 dark:text-slate-500">{exp.duration}</p>
                              )}
                            </div>
                          )
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
