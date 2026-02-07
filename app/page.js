'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { ConsultationForm } from '@/components/ui/consultation-form';
import { GlassmorphicCard } from '@/components/ui/glassmorphic-card';
import {
  Building2,
  Briefcase,
  Users,
  TrendingUp,
  Award,
  CheckCircle2,
  ArrowRight,
  Star,
  Target,
  Zap,
  Shield,
  Globe,
  ChevronRight,
  Menu,
  X
} from 'lucide-react';

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0 }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1
    }
  }
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1 }
};

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80; // Account for fixed navbar height
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: 'smooth'
      });
      setMobileMenuOpen(false);
    }
  };

  return (
    <main className="min-h-screen bg-white">
      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-neutral-200"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center">
              <Image src="/logo.svg" alt="Vantage Workspace Solutions" width={200} height={60} className="h-12 w-auto" />
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              <button onClick={() => scrollToSection('about')} className="text-neutral-700 hover:text-brand-teal transition-colors font-medium cursor-pointer">About</button>
              <button onClick={() => scrollToSection('services')} className="text-neutral-700 hover:text-brand-teal transition-colors font-medium cursor-pointer">Services</button>
              <button onClick={() => scrollToSection('industries')} className="text-neutral-700 hover:text-brand-teal transition-colors font-medium cursor-pointer">Industries</button>
              <button onClick={() => scrollToSection('portfolio')} className="text-neutral-700 hover:text-brand-teal transition-colors font-medium cursor-pointer">Portfolio</button>
              <Button variant="primary" size="sm" onClick={() => scrollToSection('contact')}>Contact Us</Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-neutral-700 hover:text-brand-teal transition-colors cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/50 z-40 md:hidden"
            />

            {/* Sidebar */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 w-80 bg-white shadow-2xl z-50 md:hidden"
            >
              <div className="flex flex-col h-full">
                {/* Sidebar Header */}
                <div className="flex items-center justify-between p-6 border-b border-neutral-200">
                  <Image src="/logo.svg" alt="Vantage" width={150} height={45} className="h-10 w-auto" />
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2 text-neutral-700 hover:text-brand-teal transition-colors"
                    aria-label="Close menu"
                  >
                    <X className="h-6 w-6" />
                  </button>
                </div>

                {/* Sidebar Navigation */}
                <nav className="flex-1 overflow-y-auto py-6">
                  <div className="flex flex-col gap-2 px-6">
                    <button
                      onClick={() => scrollToSection('about')}
                      className="text-left py-3 px-4 text-neutral-700 hover:text-brand-teal hover:bg-brand-teal/5 rounded-lg transition-all font-medium"
                    >
                      About
                    </button>
                    <button
                      onClick={() => scrollToSection('services')}
                      className="text-left py-3 px-4 text-neutral-700 hover:text-brand-teal hover:bg-brand-teal/5 rounded-lg transition-all font-medium"
                    >
                      Services
                    </button>
                    <button
                      onClick={() => scrollToSection('industries')}
                      className="text-left py-3 px-4 text-neutral-700 hover:text-brand-teal hover:bg-brand-teal/5 rounded-lg transition-all font-medium"
                    >
                      Industries
                    </button>
                    <button
                      onClick={() => scrollToSection('portfolio')}
                      className="text-left py-3 px-4 text-neutral-700 hover:text-brand-teal hover:bg-brand-teal/5 rounded-lg transition-all font-medium"
                    >
                      Portfolio
                    </button>
                    <div className="pt-4">
                      <Button
                        variant="primary"
                        size="lg"
                        className="w-full"
                        onClick={() => scrollToSection('contact')}
                      >
                        Contact Us
                      </Button>
                    </div>
                  </div>
                </nav>

                {/* Sidebar Footer */}
                <div className="p-6 border-t border-neutral-200">
                  <p className="text-sm text-neutral-600 mb-2">Get in touch</p>
                  <p className="text-sm text-neutral-500">info@vantageworkspace.com</p>
                  <p className="text-sm text-neutral-500">+92 (21) 1234-5678</p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&h=1080&fit=crop&q=90"
            alt="Modern Office Workspace"
            fill
            className="object-cover scale-105"
            priority
          />
          {/* Enhanced gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-br from-brand-teal/95 via-brand-teal/85 to-brand-green/90" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(0,212,255,0.2),transparent_40%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(217,122,58,0.2),transparent_40%)]" />

          {/* Animated gradient mesh overlay */}
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-cyan-400 to-transparent rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-orange-400 to-transparent rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
          </div>

          {/* Floating geometric shapes */}
          <motion.div
            className="absolute top-20 left-10 w-20 h-20 border-2 border-white/20 rounded-lg"
            animate={{
              y: [0, -20, 0],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            className="absolute top-40 right-20 w-16 h-16 border-2 border-brand-yellow/30 rounded-full"
            animate={{
              y: [0, 30, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            className="absolute bottom-32 left-1/4 w-12 h-12 bg-white/10 backdrop-blur-sm rounded-lg"
            animate={{
              y: [0, -25, 0],
              rotate: [0, -180, -360],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            className="absolute top-1/3 right-1/3 w-8 h-8 border-2 border-orange-300/20"
            animate={{
              rotate: [0, 360],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: "linear"
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24 relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="text-center"
          >
            <motion.div
              variants={fadeInUp}
              className="mb-6"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <span className="inline-block px-6 py-3 glass-strong text-white rounded-full text-sm font-semibold shadow-2xl border border-white/30 backdrop-blur-xl">
                ✨ Elevating Your Business Environment
              </span>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-8 leading-tight"
            >
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="block drop-shadow-2xl"
              >
                Transform Your
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="block text-6xl md:text-8xl lg:text-9xl drop-shadow-2xl"
                style={{
                  color: '#f5a623',
                  textShadow: '0 0 40px rgba(217,122,58,0.5), 0 0 80px rgba(255,107,157,0.3)'
                }}
              >
                <motion.span
                  animate={{
                    textShadow: [
                      '0 0 40px rgba(217,122,58,0.5), 0 0 80px rgba(255,107,157,0.3)',
                      '0 0 60px rgba(217,122,58,0.8), 0 0 120px rgba(255,107,157,0.5)',
                      '0 0 40px rgba(217,122,58,0.5), 0 0 80px rgba(255,107,157,0.3)'
                    ],
                    scale: [1, 1.02, 1]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  style={{ display: 'inline-block' }}
                >
                  Workspace
                </motion.span>
              </motion.span>
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-xl md:text-2xl text-white/95 mb-12 max-w-3xl mx-auto leading-relaxed drop-shadow-lg"
            >
              Premium workspace solutions designed to inspire productivity,
              foster collaboration, and elevate your corporate environment.
            </motion.p>

            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Button variant="primary" size="lg" className="group" onClick={() => scrollToSection('contact')}>
                Get Started
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="secondary" size="lg" onClick={() => scrollToSection('portfolio')} className="bg-white text-brand-teal hover:bg-white/90">
                View Our Work
              </Button>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 mt-16"
        >
          <motion.div
            className="flex flex-col items-center gap-2 text-white/90 cursor-pointer group"
            whileHover={{ scale: 1.1 }}
          >
            <span className="text-sm font-medium">Scroll to explore</span>
            <motion.div
              className="w-6 h-10 border-2 border-white/50 rounded-full p-1 group-hover:border-white transition-colors"
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              <motion.div
                className="w-1.5 h-1.5 bg-white rounded-full mx-auto"
                animate={{ y: [0, 12, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid lg:grid-cols-2 gap-16 items-center"
          >
            <motion.div variants={fadeInUp}>
              <span className="text-brand-orange font-semibold text-sm uppercase tracking-wider mb-4 block">About Vantage</span>
              <h2 className="text-4xl md:text-5xl font-bold text-brand-teal mb-6">
                Leading Workspace Innovation Since Day One
              </h2>
              <p className="text-lg text-neutral-600 mb-6 leading-relaxed">
                Vantage Workspace Solutions is a premier provider of comprehensive workspace design,
                furniture solutions, and corporate environment transformation services.
              </p>
              <p className="text-lg text-neutral-600 mb-8 leading-relaxed">
                We combine strategic insight with creative excellence to deliver spaces that
                enhance productivity, reflect brand identity, and inspire your teams to achieve more.
              </p>
              <div className="flex gap-4">
                <Button variant="primary">Learn More</Button>
                <Button variant="ghost">Our Story</Button>
              </div>
            </motion.div>

            <motion.div variants={scaleIn} className="grid grid-cols-2 gap-6">
              <GlassmorphicCard
                intensity="light"
                hover3D={true}
                className="p-6 glow-hover"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-brand-teal to-brand-green rounded-lg flex items-center justify-center mb-4">
                  <Award className="h-6 w-6 text-white" />
                </div>
                <div className="text-4xl font-bold gradient-text mb-2">500+</div>
                <div className="text-neutral-600 font-medium">Projects Completed</div>
              </GlassmorphicCard>

              <GlassmorphicCard
                intensity="light"
                hover3D={true}
                className="p-6 glow-hover mt-8"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-brand-orange to-brand-yellow rounded-lg flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-white" />
                </div>
                <div className="text-4xl font-bold gradient-text-warm mb-2">200+</div>
                <div className="text-neutral-600 font-medium">Happy Clients</div>
              </GlassmorphicCard>

              <GlassmorphicCard
                intensity="light"
                hover3D={true}
                className="p-6 glow-hover"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-brand-orange to-brand-yellow rounded-lg flex items-center justify-center mb-4">
                  <Globe className="h-6 w-6 text-white" />
                </div>
                <div className="text-4xl font-bold gradient-text-warm mb-2">15+</div>
                <div className="text-neutral-600 font-medium">Years Experience</div>
              </GlassmorphicCard>

              <GlassmorphicCard
                intensity="light"
                hover3D={true}
                className="p-6 glow-hover mt-8"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-brand-teal to-brand-green rounded-lg flex items-center justify-center mb-4">
                  <TrendingUp className="h-6 w-6 text-white" />
                </div>
                <div className="text-4xl font-bold gradient-text mb-2">98%</div>
                <div className="text-neutral-600 font-medium">Client Satisfaction</div>
              </GlassmorphicCard>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 lg:py-32 relative overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0 bg-gradient-to-br from-neutral-50 via-white to-teal-50/30" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-teal-100/40 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-orange-100/40 to-transparent rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <span className="text-brand-orange font-semibold text-sm uppercase tracking-wider mb-4 block">Our Services</span>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="gradient-text">Comprehensive</span> Workspace Solutions
            </h2>
            <p className="text-lg text-neutral-600 max-w-3xl mx-auto">
              From concept to completion, we deliver end-to-end workspace solutions tailored to your unique needs.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {[
              {
                icon: Building2,
                title: "Office Design & Planning",
                description: "Strategic space planning and interior design that maximizes efficiency and reflects your brand identity."
              },
              {
                icon: Briefcase,
                title: "Furniture Solutions",
                description: "Premium office furniture selection and procurement from leading global manufacturers."
              },
              {
                icon: Zap,
                title: "Project Management",
                description: "End-to-end project coordination ensuring on-time, on-budget delivery of your workspace transformation."
              },
              {
                icon: Target,
                title: "Space Optimization",
                description: "Data-driven analysis and redesign to maximize your existing space utilization and workflow."
              },
              {
                icon: Shield,
                title: "Workplace Strategy",
                description: "Comprehensive workplace consulting to align your physical environment with business objectives."
              },
              {
                icon: Users,
                title: "Change Management",
                description: "Support your teams through workspace transitions with our proven change management frameworks."
              }
            ].map((service, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <GlassmorphicCard
                  intensity="light"
                  hover3D={true}
                  className="h-full group relative overflow-hidden"
                >
                  {/* Gradient border effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-brand-teal/20 via-transparent to-brand-orange/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="p-8 relative z-10">
                    {/* Animated icon container */}
                    <motion.div
                      className="w-16 h-16 bg-gradient-to-br from-brand-teal to-brand-green rounded-2xl flex items-center justify-center mb-6 relative overflow-hidden"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      {/* Shine effect */}
                      <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/40 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                      <service.icon className="h-8 w-8 text-white relative z-10" />
                    </motion.div>

                    <h3 className="text-2xl font-bold text-brand-teal mb-4 group-hover:gradient-text transition-all duration-300">{service.title}</h3>
                    <p className="text-base text-neutral-600 leading-relaxed mb-6">
                      {service.description}
                    </p>

                    {/* Enhanced Learn More button */}
                    <motion.button
                      className="text-brand-orange font-semibold flex items-center gap-2 cursor-pointer group/btn"
                      whileHover={{ x: 5 }}
                    >
                      <span>Learn More</span>
                      <motion.div
                        animate={{ x: [0, 5, 0] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                      >
                        <ArrowRight className="h-5 w-5" />
                      </motion.div>
                    </motion.button>
                  </div>

                  {/* Corner accent */}
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-brand-yellow/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </GlassmorphicCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Office Accessories Slider Section */}
      <section className="py-24 lg:py-32 relative overflow-hidden">
        {/* Animated gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-white via-teal-50/20 to-orange-50/20" />
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-gradient-to-br from-teal-200/30 to-transparent rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-gradient-to-tl from-orange-200/30 to-transparent rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }} />

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <motion.span
              className="text-brand-orange font-semibold text-sm uppercase tracking-wider mb-4 block"
              whileHover={{ scale: 1.05 }}
            >
              Premium Products
            </motion.span>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="gradient-text">Office Accessories</span> & Furniture
            </h2>
            <p className="text-lg text-neutral-600 max-w-3xl mx-auto leading-relaxed">
              Discover our curated collection of premium office accessories and furniture designed to enhance your workspace.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={scaleIn}
            className="relative"
          >
            {/* Glassmorphic container for slider */}
            <div className="glass-strong rounded-3xl p-2 shadow-2xl">
              <Slider
                slides={[
                  {
                    image: "https://images.unsplash.com/photo-1593062096033-9a26b09da705?w=1600&h=900&fit=crop&q=80",
                    title: "Modern Desk Setup",
                    description: "Premium workspace essentials for maximum productivity"
                  },
                  {
                    image: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=1600&h=900&fit=crop&q=80",
                    title: "Ergonomic Seating",
                    description: "Comfort-focused chairs designed for all-day support"
                  },
                  {
                    image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=1600&h=900&fit=crop&q=80",
                    title: "Smart Storage Solutions",
                    description: "Organize your workspace with elegant storage systems"
                  },
                  {
                    image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=1600&h=900&fit=crop&q=80",
                    title: "Technology Accessories",
                    description: "Cutting-edge tech to power your modern office"
                  },
                  {
                    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&h=900&fit=crop&q=80",
                    title: "Collaborative Spaces",
                    description: "Meeting room essentials for effective teamwork"
                  }
                ]}
                autoPlayInterval={4000}
                className="shadow-2xl"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Industries Section */}
      <section id="industries" className="py-24 lg:py-32 relative overflow-hidden">
        {/* Animated gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-white via-orange-50/20 to-teal-50/20" />
        <div className="absolute top-1/3 right-0 w-96 h-96 bg-gradient-to-bl from-orange-100/40 to-transparent rounded-full blur-3xl animate-pulse" style={{ animationDelay: '0.5s' }} />
        <div className="absolute bottom-1/3 left-0 w-96 h-96 bg-gradient-to-tr from-teal-100/40 to-transparent rounded-full blur-3xl animate-pulse" />

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <span className="text-brand-orange font-semibold text-sm uppercase tracking-wider mb-4 block">Industries We Serve</span>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="gradient-text">Tailored Solutions</span> for Every Sector
            </h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              { name: "Corporate Offices", count: "150+ Projects" },
              { name: "Financial Services", count: "80+ Projects" },
              { name: "Technology & Startups", count: "120+ Projects" },
              { name: "Healthcare", count: "45+ Projects" },
              { name: "Education", count: "60+ Projects" },
              { name: "Retail & Hospitality", count: "70+ Projects" },
              { name: "Government", count: "35+ Projects" },
              { name: "Manufacturing", count: "40+ Projects" }
            ].map((industry, index) => (
              <motion.div key={index} variants={scaleIn}>
                <GlassmorphicCard
                  intensity="light"
                  hover3D={true}
                  className="h-full group relative overflow-hidden cursor-pointer"
                >
                  {/* Gradient border on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-brand-orange/20 via-transparent to-brand-teal/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="p-6 text-center relative z-10">
                    <h3 className="text-lg font-bold mb-2 group-hover:gradient-text transition-all duration-300">
                      {industry.name}
                    </h3>
                    <p className="text-brand-teal font-semibold group-hover:text-brand-orange transition-colors duration-300">
                      {industry.count}
                    </p>
                  </div>

                  {/* Corner glow */}
                  <div className="absolute bottom-0 left-0 w-16 h-16 bg-gradient-to-tr from-brand-teal/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </GlassmorphicCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-24 lg:py-32 bg-gradient-to-br from-brand-teal to-brand-green text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMSkiLz48L2c+PC9zdmc+')] opacity-20" />

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <span className="text-brand-yellow font-semibold text-sm uppercase tracking-wider mb-4 block">Why Choose Vantage</span>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              The Vantage Advantage
            </h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-8 mb-16"
          >
            {[
              {
                icon: Star,
                title: "Proven Excellence",
                description: "Award-winning designs and consistently high client satisfaction ratings."
              },
              {
                icon: Zap,
                title: "Rapid Delivery",
                description: "Streamlined processes ensure your project is completed on time, every time."
              },
              {
                icon: Shield,
                title: "Quality Assurance",
                description: "Rigorous quality control and premium materials guarantee lasting results."
              }
            ].map((item, index) => (
              <motion.div key={index} variants={fadeInUp} className="text-center">
                <GlassmorphicCard
                  intensity="dark"
                  hover3D={true}
                  className="p-8 glow-hover"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-brand-yellow to-brand-orange rounded-2xl flex items-center justify-center mx-auto mb-6 float">
                    <item.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-white drop-shadow-lg">{item.title}</h3>
                  <p className="text-white/90 text-lg leading-relaxed">{item.description}</p>
                </GlassmorphicCard>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="grid md:grid-cols-4 gap-8 text-center"
          >
            {[
              { value: "15+", label: "Years in Business" },
              { value: "500+", label: "Completed Projects" },
              { value: "200+", label: "Corporate Clients" },
              { value: "98%", label: "Satisfaction Rate" }
            ].map((stat, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <div className="text-5xl md:text-6xl font-bold gradient-text-warm mb-2">{stat.value}</div>
                <div className="text-white/80 text-lg">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Portfolio/Case Studies Section */}
      <section id="portfolio" className="py-24 lg:py-32 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <span className="text-brand-orange font-semibold text-sm uppercase tracking-wider mb-4 block">Our Work</span>
            <h2 className="text-4xl md:text-5xl font-bold text-brand-teal mb-6">
              Featured Projects
            </h2>
            <p className="text-lg text-neutral-600 max-w-3xl mx-auto">
              Explore our portfolio of transformative workspace solutions across diverse industries.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 gap-8"
          >
            {[
              {
                title: "Tech Hub Headquarters",
                category: "Technology",
                description: "15,000 sq ft modern workspace designed for collaboration and innovation.",
                metrics: ["300 Workstations", "20 Meeting Rooms", "3 Months Delivery"]
              },
              {
                title: "Financial District Office",
                category: "Finance",
                description: "Premium executive offices with state-of-the-art conference facilities.",
                metrics: ["25,000 sq ft", "Executive Suites", "LEED Certified"]
              },
              {
                title: "Healthcare Innovation Center",
                category: "Healthcare",
                description: "Specialized workspace combining clinical and administrative functions.",
                metrics: ["12,000 sq ft", "Hybrid Spaces", "Smart Technology"]
              },
              {
                title: "Creative Agency Studio",
                category: "Creative",
                description: "Dynamic, flexible workspace fostering creativity and collaboration.",
                metrics: ["8,000 sq ft", "Open Plan", "Breakout Zones"]
              }
            ].map((project, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <Card className="h-full hover:shadow-2xl transition-all duration-300 group overflow-hidden">
                  <div className="h-64 bg-gradient-to-br from-brand-teal to-brand-green relative overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_70%)]" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <span className="inline-block px-3 py-1 bg-brand-yellow text-brand-teal rounded-full text-sm font-semibold">
                        {project.category}
                      </span>
                    </div>
                  </div>
                  <CardHeader>
                    <CardTitle className="text-2xl mb-3 group-hover:text-brand-orange transition-colors">
                      {project.title}
                    </CardTitle>
                    <CardDescription className="text-base mb-4">
                      {project.description}
                    </CardDescription>
                    <div className="flex flex-wrap gap-2">
                      {project.metrics.map((metric, i) => (
                        <span key={i} className="text-xs px-3 py-1 bg-neutral-100 text-neutral-700 rounded-full">
                          {metric}
                        </span>
                      ))}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <button className="text-brand-orange font-semibold flex items-center gap-2 group-hover:gap-3 transition-all">
                      View Case Study
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <span className="text-brand-orange font-semibold text-sm uppercase tracking-wider mb-4 block">Testimonials</span>
            <h2 className="text-4xl md:text-5xl font-bold text-brand-teal mb-6">
              What Our Clients Say
            </h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-8"
          >
            {[
              {
                quote: "Vantage transformed our workspace beyond expectations. The attention to detail and professionalism was outstanding.",
                author: "Sarah Johnson",
                position: "CEO, TechCorp",
                rating: 5
              },
              {
                quote: "From concept to completion, the team delivered exceptional results. Our employees love the new environment.",
                author: "Michael Chen",
                position: "Operations Director, FinanceHub",
                rating: 5
              },
              {
                quote: "Professional, efficient, and creative. Vantage understood our vision and brought it to life perfectly.",
                author: "Emily Rodriguez",
                position: "HR Manager, HealthPlus",
                rating: 5
              }
            ].map((testimonial, index) => (
              <motion.div key={index} variants={scaleIn}>
                <Card className="h-full hover:shadow-lg transition-shadow duration-300">
                  <CardHeader>
                    <div className="flex gap-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-brand-yellow text-brand-yellow" />
                      ))}
                    </div>
                    <CardDescription className="text-base text-neutral-700 italic mb-6 leading-relaxed">
                      "{testimonial.quote}"
                    </CardDescription>
                    <div className="border-t border-neutral-200 pt-4">
                      <CardTitle className="text-lg mb-1">{testimonial.author}</CardTitle>
                      <CardDescription>{testimonial.position}</CardDescription>
                    </div>
                  </CardHeader>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Contact Section with Consultation Form */}
      <section id="contact" className="py-24 lg:py-32 bg-gradient-to-br from-neutral-50 via-white to-neutral-100 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(29,95,95,0.03),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(217,122,58,0.03),transparent_50%)]" />

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <span className="text-brand-orange font-semibold text-sm uppercase tracking-wider mb-4 block">Get In Touch</span>
            <h2 className="text-4xl md:text-6xl font-bold text-brand-teal mb-6">
              Ready to Transform Your Workspace?
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto leading-relaxed">
              Let&apos;s discuss how we can elevate your business environment and create a workspace that inspires success.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={scaleIn}
          >
            <ConsultationForm />
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brand-teal text-white py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <Image src="/logo.svg" alt="Vantage" width={180} height={54} className="h-10 w-auto mb-6 brightness-0 invert" />
              <p className="text-white/70 leading-relaxed">
                Elevating your business environment through innovative workspace solutions.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-4">Services</h3>
              <ul className="space-y-2 text-white/70">
                <li><a href="#" className="hover:text-white transition-colors">Office Design</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Furniture Solutions</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Project Management</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Space Planning</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-4">Company</h3>
              <ul className="space-y-2 text-white/70">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Our Work</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-4">Contact</h3>
              <ul className="space-y-2 text-white/70">
                <li>info@vantageworkspace.com</li>
                <li>+92 (21) 1234-5678</li>
                <li>Karachi, Pakistan</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/70 text-sm">
              © 2026 Vantage Workspace Solutions. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-white/70">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
