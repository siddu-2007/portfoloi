import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, MapPin, Send, CheckCircle2, AlertCircle } from 'lucide-react'
import emailjs from '@emailjs/browser'

interface ContactFormInputs {
  name: string
  email: string
  subject: string
  message: string
}

export const Contact: React.FC = () => {
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormInputs>()

  const onSubmit = async (data: ContactFormInputs) => {
    setSubmitStatus('sending')

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

    try {
      if (!serviceId || !templateId || !publicKey) {
        // Fallback simulated success for mock environment/recruiters
        await new Promise((resolve) => setTimeout(resolve, 1500))
        console.log('Simulated EmailJS Send - Data:', data)
        setSubmitStatus('success')
        reset()
        // Auto-dismiss success alert after 5s
        setTimeout(() => setSubmitStatus('idle'), 5000)
        return
      }

      // Live EmailJS send
      const templateParams = {
        from_name: data.name,
        reply_to: data.email,
        subject: data.subject,
        message: data.message,
      }

      await emailjs.send(serviceId, templateId, templateParams, publicKey)
      setSubmitStatus('success')
      reset()
      setTimeout(() => setSubmitStatus('idle'), 5000)
    } catch (error) {
      console.error('EmailJS Error:', error)
      setSubmitStatus('error')
      setTimeout(() => setSubmitStatus('idle'), 5000)
    }
  }

  const socialLinks = [
    {
      name: 'GitHub',
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
          <path d="M9 18c-4.51 2-5-2-7-2" />
        </svg>
      ),
      url: 'https://github.com/siddu-2007',
      color: 'hover:text-white hover:border-white/40',
    },
    {
      name: 'LinkedIn',
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect width="4" height="12" x="2" y="9" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      ),
      url: 'https://www.linkedin.com/in/athikela-siddik-17a2803a2?utm_source=share_via&utm_content=profile&utm_medium=member_android',
      color: 'hover:text-[#0a66c2] hover:border-[#0a66c2]/40',
    },
    {
      name: 'Email',
      icon: <Mail size={20} />,
      url: 'mailto:siddhuathikela@gmail.com',
      color: 'hover:text-secondary hover:border-secondary/40',
    },
  ]

  return (
    <section id="contact" className="relative py-24 bg-[#111111] overflow-hidden grid-lines">
      {/* Background glow layers */}
      <div className="glow-blur-cyan bottom-1/10 left-1/5" />
      <div className="glow-blur-purple top-1/10 right-1/5" />

      <div className="max-w-6xl mx-auto px-6 relative z-20">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4"
          >
            Get In <span className="text-secondary">Touch</span>
          </motion.h2>
          <p className="text-gray-400 max-w-xl mx-auto mb-4 text-sm sm:text-base">
            Have a question or want to collaborate? Drop me a line below and let's start a conversation.
          </p>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-5xl mx-auto">
          
          {/* Left Column: Direct info & social links */}
          <motion.div
            className="lg:col-span-5 text-left"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="font-display text-2xl font-bold text-white mb-4">
              Let's connect
            </h3>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed mb-8">
              I am always eager to learn, build, and explore next-generation systems. 
              Whether you are an experienced engineer looking to mentor or a recruiter looking for 
              passionate talent, feel free to reach out!
            </p>

            <div className="space-y-6 mb-10">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-lg bg-white/5 flex items-center justify-center border border-white/10 text-secondary">
                  <Mail size={18} />
                </div>
                <div>
                  <span className="text-[10px] text-gray-500 uppercase font-bold tracking-widest block">
                    Email
                  </span>
                  <a href="mailto:siddhuathikela@gmail.com" className="text-gray-200 hover:text-secondary transition-colors text-sm sm:text-base font-semibold">
                    siddhuathikela@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-lg bg-white/5 flex items-center justify-center border border-white/10 text-secondary">
                  <MapPin size={18} />
                </div>
                <div>
                  <span className="text-[10px] text-gray-500 uppercase font-bold tracking-widest block">
                    Location
                  </span>
                  <span className="text-gray-200 text-sm sm:text-base font-semibold">
                    Bhimavaram, Andhra Pradesh, India
                  </span>
                </div>
              </div>
            </div>

            {/* Social media circle badges */}
            <div>
              <span className="text-[10px] text-gray-500 uppercase font-bold tracking-widest block mb-4">
                Find Me On
              </span>
              <div className="flex gap-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 transition-all duration-300 ${social.color} hover:scale-105 cursor-pointer`}
                    title={social.name}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Glassmorphism Contact Form */}
          <motion.div
            className="lg:col-span-7 w-full"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="glass-panel p-8 rounded-2xl border border-white/5 relative overflow-hidden">
              
              {/* Notification Box */}
              <AnimatePresence>
                {submitStatus === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="mb-6 p-4 rounded-xl bg-secondary/10 border border-secondary/30 flex items-center gap-3 text-secondary text-sm font-semibold"
                  >
                    <CheckCircle2 size={18} />
                    <span>Message sent successfully! I will get back to you soon.</span>
                  </motion.div>
                )}

                {submitStatus === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center gap-3 text-red-400 text-sm font-semibold"
                  >
                    <AlertCircle size={18} />
                    <span>An error occurred while sending. Please try again.</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                
                {/* Name */}
                <div className="flex flex-col text-left">
                  <label htmlFor="name" className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2 ml-1">
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    {...register('name', { required: 'Name is required' })}
                    className="w-full bg-white/5 border border-white/10 hover:border-white/20 focus:border-secondary focus:ring-1 focus:ring-secondary/50 rounded-xl px-4 py-3 text-white text-sm outline-none transition-all placeholder-gray-500"
                    placeholder="John Doe"
                  />
                  {errors.name && (
                    <span className="text-red-400 text-xs mt-1.5 ml-1 flex items-center gap-1">
                      <AlertCircle size={12} /> {errors.name.message}
                    </span>
                  )}
                </div>

                {/* Email */}
                <div className="flex flex-col text-left">
                  <label htmlFor="email" className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2 ml-1">
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    {...register('email', {
                      required: 'Email is required',
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: 'Invalid email address',
                      },
                    })}
                    className="w-full bg-white/5 border border-white/10 hover:border-white/20 focus:border-secondary focus:ring-1 focus:ring-secondary/50 rounded-xl px-4 py-3 text-white text-sm outline-none transition-all placeholder-gray-500"
                    placeholder="john@example.com"
                  />
                  {errors.email && (
                    <span className="text-red-400 text-xs mt-1.5 ml-1 flex items-center gap-1">
                      <AlertCircle size={12} /> {errors.email.message}
                    </span>
                  )}
                </div>

                {/* Subject */}
                <div className="flex flex-col text-left">
                  <label htmlFor="subject" className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2 ml-1">
                    Subject
                  </label>
                  <input
                    id="subject"
                    type="text"
                    {...register('subject', { required: 'Subject is required' })}
                    className="w-full bg-white/5 border border-white/10 hover:border-white/20 focus:border-secondary focus:ring-1 focus:ring-secondary/50 rounded-xl px-4 py-3 text-white text-sm outline-none transition-all placeholder-gray-500"
                    placeholder="Collaboration Inquiry"
                  />
                  {errors.subject && (
                    <span className="text-red-400 text-xs mt-1.5 ml-1 flex items-center gap-1">
                      <AlertCircle size={12} /> {errors.subject.message}
                    </span>
                  )}
                </div>

                {/* Message */}
                <div className="flex flex-col text-left">
                  <label htmlFor="message" className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2 ml-1">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    {...register('message', {
                      required: 'Message is required',
                      minLength: { value: 10, message: 'Message must be at least 10 characters long' },
                    })}
                    className="w-full bg-white/5 border border-white/10 hover:border-white/20 focus:border-secondary focus:ring-1 focus:ring-secondary/50 rounded-xl px-4 py-4 text-white text-sm outline-none transition-all placeholder-gray-500 resize-none"
                    placeholder="Tell me about your project, idea, or questions..."
                  />
                  {errors.message && (
                    <span className="text-red-400 text-xs mt-1.5 ml-1 flex items-center gap-1">
                      <AlertCircle size={12} /> {errors.message.message}
                    </span>
                  )}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={submitStatus === 'sending'}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-xl hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all duration-300 transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  {submitStatus === 'sending' ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Sending message...</span>
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      <span>Send Message</span>
                    </>
                  )}
                </button>

              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
