import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Music, Disc, Megaphone, DollarSign, CheckCircle2, Star, ArrowRight } from 'lucide-react';

const DIYMusicianPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const features = [
    {
      icon: <Music className="w-6 h-6" />,
      title: "Create Music",
      description: "Learn how to write, record, and produce songs.",
      emoji: "🎵"
    },
    {
      icon: <Disc className="w-6 h-6" />,
      title: "Release Your Music",
      description: "Distribute your music to platforms like Spotify and Apple Music.",
      emoji: "📀"
    },
    {
      icon: <Megaphone className="w-6 h-6" />,
      title: "Promote Your Brand",
      description: "Build an audience using platforms like TikTok and Instagram.",
      emoji: "📣"
    },
    {
      icon: <DollarSign className="w-6 h-6" />,
      title: "Monetize Your Art",
      description: "Learn strategies to earn from streams, shows, and fan support.",
      emoji: "💰"
    }
  ];

  const testimonials = [
    {
      name: "Alex R.",
      role: "Indie Producer",
      content: "DIY Musician helped me understand how to release and promote my music properly. My first single reached over 10,000 streams."
    },
    {
      name: "Tasha K.",
      role: "Singer/Songwriter",
      content: "Before this platform, I had no idea how to market my music. Now I have a growing fanbase and consistent listeners."
    },
    {
      name: "Marcus L.",
      role: "Bedroom Producer",
      content: "The resources here made it possible for me to turn my home studio into a real music business."
    },
    {
      name: "Jayden M.",
      role: "Rap Artist",
      content: "If you're serious about doing music independently, this is the place to start."
    }
  ];

  const steps = [
    {
      number: "1️⃣",
      title: "Join the Community",
      description: "Access guides and resources for independent musicians."
    },
    {
      number: "2️⃣",
      title: "Learn the Process",
      description: "Understand how to create, release, and promote music."
    },
    {
      number: "3️⃣",
      title: "Launch Your Music",
      description: "Start building your fanbase and career."
    }
  ];

  return (
    <div className="bg-[#121110] text-[#EAE9E5] selection:bg-[#A68A64] selection:text-white">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=2000&auto=format&fit=crop" 
            alt="Musician recording in a home studio" 
            className="w-full h-full object-cover opacity-30"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#121110] via-transparent to-[#121110]" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center space-y-8">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-heading font-bold tracking-tight leading-tight"
          >
            Build Your Music <br className="hidden md:block" />
            <span className="text-[#A68A64]">Career—Your Way</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed"
          >
            DIY Musician helps independent artists create, release, and promote their music without relying on major labels.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <button className="w-full sm:w-auto px-8 py-4 bg-[#A68A64] text-white font-heading font-bold uppercase tracking-widest hover:bg-[#8B7355] transition-colors rounded-sm">
              Start Your Music Journey
            </button>
            <button className="w-full sm:w-auto px-8 py-4 border border-white/20 text-white font-heading font-bold uppercase tracking-widest hover:bg-white/5 transition-colors rounded-sm">
              Learn More
            </button>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/20"
        >
          <Music className="w-6 h-6" />
        </motion.div>
      </section>

      {/* About Section */}
      <section className="py-24 md:py-32 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold uppercase leading-tight">
              Empowering <br />
              <span className="text-[#A68A64]">Independent Artists</span>
            </h2>
            <div className="space-y-6 text-gray-400 text-lg font-light leading-relaxed">
              <p>
                DIY Musician is built for musicians who want full control of their careers. We provide tools, resources, and guidance to help artists write, produce, distribute, and promote their music independently.
              </p>
              <p>
                Whether you're just starting or looking to grow your fanbase, we help you turn your passion into a sustainable music career.
              </p>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-8 bg-[#1a1917] border border-white/5 hover:border-[#A68A64]/30 transition-all group"
              >
                <div className="text-[#A68A64] mb-4 text-2xl">{feature.emoji}</div>
                <h3 className="text-xl font-heading font-bold mb-2 group-hover:text-[#A68A64] transition-colors">{feature.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 md:py-32 px-6 bg-[#161513] border-y border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <div className="flex justify-center text-[#A68A64] mb-2">
              <Star className="w-6 h-6 fill-current" />
            </div>
            <h2 className="text-3xl md:text-5xl font-heading font-bold uppercase tracking-tight">
              What Independent <span className="text-[#A68A64]">Artists Are Saying</span>
            </h2>
          </div>

          {/* Desktop Grid */}
          <div className="hidden md:grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((t, index) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-10 bg-[#121110] border border-white/5 relative"
              >
                <div className="absolute top-0 left-0 w-1 h-full bg-[#A68A64]/30" />
                <p className="text-lg text-gray-300 italic mb-8 leading-relaxed">"{t.content}"</p>
                <div>
                  <h4 className="font-heading font-bold text-[#EAE9E5]">{t.name}</h4>
                  <p className="text-[#A68A64] text-xs font-mono uppercase tracking-widest mt-1">{t.role}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Mobile Carousel */}
          <div className="md:hidden flex overflow-x-auto snap-x snap-mandatory gap-6 pb-8 no-scrollbar -mx-6 px-6">
            {testimonials.map((t, index) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="snap-center shrink-0 w-[85vw] p-8 bg-[#121110] border border-white/5 relative"
              >
                <div className="absolute top-0 left-0 w-1 h-full bg-[#A68A64]/30" />
                <p className="text-base text-gray-300 italic mb-6 leading-relaxed">"{t.content}"</p>
                <div>
                  <h4 className="font-heading font-bold text-[#EAE9E5]">{t.name}</h4>
                  <p className="text-[#A68A64] text-[10px] font-mono uppercase tracking-widest mt-1">{t.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 md:py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-heading font-bold uppercase tracking-tight">How It Works</h2>
          </div>

          {/* Desktop Grid */}
          <div className="hidden md:grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            {/* Connector Line (Desktop) */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-px bg-white/5 -translate-y-1/2 z-0" />
            
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="relative z-10 text-center space-y-6"
              >
                <div className="text-5xl mb-6">{step.number}</div>
                <h3 className="text-2xl font-heading font-bold text-[#EAE9E5]">{step.title}</h3>
                <p className="text-gray-500 max-w-xs mx-auto leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>

          {/* Mobile Carousel */}
          <div className="md:hidden flex overflow-x-auto snap-x snap-mandatory gap-8 pb-8 no-scrollbar -mx-6 px-6">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="snap-center shrink-0 w-[70vw] text-center space-y-4"
              >
                <div className="text-4xl mb-4">{step.number}</div>
                <h3 className="text-xl font-heading font-bold text-[#EAE9E5]">{step.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-24 md:py-40 px-6 bg-[#A68A64] text-white overflow-hidden relative">
        {/* Decorative Element */}
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        
        <div className="max-w-4xl mx-auto text-center space-y-10 relative z-10">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-heading font-bold leading-tight"
          >
            Ready to Start Your <br /> DIY Music Journey?
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl opacity-90 max-w-2xl mx-auto"
          >
            Join thousands of independent artists building their careers on their own terms.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <button className="px-12 py-5 bg-white text-[#A68A64] font-heading font-bold uppercase tracking-[0.2em] hover:bg-gray-100 transition-all shadow-2xl rounded-sm">
              Get Started Today
            </button>
          </motion.div>
        </div>
      </section>

      {/* Page Footer (Local) */}
      <div className="py-12 text-center border-t border-white/5 bg-[#0f0e0d]">
        <p className="text-gray-600 text-xs font-mono uppercase tracking-widest">
          DIY Musician © 2026
        </p>
      </div>
    </div>
  );
};

export default DIYMusicianPage;
