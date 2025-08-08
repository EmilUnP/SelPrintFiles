import React from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, ArrowRight, Play, Sparkles } from "lucide-react";

const heroProducts = [
  { 
    id: 1, 
    src: 'https://images.unsplash.com/photo-1574169208507-84376144848b?w=400&h=600&fit=crop&q=80', 
    y: -120,     x: -320,     r: -15,    scale: 0.9,    delay: 0.1,    zIndex: 1
  },
  { 
    id: 2, 
    src: 'https://images.unsplash.com/photo-1574169208507-84376144848b?w=400&h=600&fit=crop&q=80', 
    y: -80,     x: 280,     r: 12,    scale: 0.85,    delay: 0.2,    zIndex: 2
  },
  { 
    id: 3, 
    src: 'https://images.unsplash.com/photo-1620121692029-d088224ddc74?w=400&h=600&fit=crop&q=80', 
    y: 200,     x: -280,     r: 8,    scale: 0.8,    delay: 0.3,    zIndex: 1
  },
  { 
    id: 4, 
    src: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=600&fit=crop&q=80', 
    y: 160,     x: 320,     r: -10,    scale: 0.9,    delay: 0.4,    zIndex: 2
  },
  { 
    id: 5, 
    src: 'https://images.unsplash.com/photo-1604079628040-94301bb21b91?w=400&h=600&fit=crop&q=80', 
    y: 40,     x: -80,     r: 5,    scale: 1.1,    delay: 0.5,    zIndex: 3
  },
  { 
    id: 6, 
    src: 'https://images.unsplash.com/photo-1574169208507-84376144848b?w=400&h=600&fit=crop&q=80', 
    y: -200,     x: 0,     r: -8,    scale: 0.75,    delay: 0.6,    zIndex: 1
  },
  { 
    id: 7, 
    src: 'https://images.unsplash.com/photo-1574169208507-84376144848b?w=400&h=600&fit=crop&q=80', 
    y: 280,     x: 0,     r: 15,    scale: 0.7,    delay: 0.7,    zIndex: 1
  }
];

export default function HeroSection() {
  const { scrollYProgress } = useScroll();
  
  const scale = useSpring(useTransform(scrollYProgress, [0, 1], [1, 0.8]), { stiffness: 100, damping: 30 });
  const opacity = useSpring(useTransform(scrollYProgress, [0, 0.5], [1, 0]), { stiffness: 100, damping: 30 });

  return (
    <section className="relative min-h-screen w-full flex flex-col justify-center items-center overflow-hidden py-20 px-4 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Mobile Background Cards */}
      <div className="absolute inset-0 z-0 lg:hidden">
        {heroProducts.slice(0, 3).map((p, index) => (
          <motion.div
            key={`mobile-${p.id}`}
            className="absolute"
            style={{ 
              left: `${20 + index * 30}%`,
              top: `${30 + index * 20}%`,
              zIndex: p.zIndex
            }}
            initial={{ opacity: 0, scale: 0, rotate: p.r }}
            animate={{ 
              opacity: 0.6, 
              scale: p.scale * 0.6, 
              rotate: p.r,
            }}
            transition={{ 
              delay: p.delay * 0.5, 
              duration: 1, 
              type: "spring",
              stiffness: 100 
            }}
            whileHover={{
              scale: p.scale * 0.7,
              rotate: p.r + 5,
              opacity: 0.8,
              transition: { duration: 0.3 }
            }}
          >
                         <div className="w-32 h-48 rounded-2xl overflow-hidden shadow-xl shadow-black/50 border border-slate-600/50">
              <motion.img 
                src={p.src} 
                alt={`art-${p.id}`} 
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.3 }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
            </div>
          </motion.div>
        ))}
      </div>
      {/* Background Interactive Cards */}
      <motion.div className="absolute inset-0 z-0 hidden lg:block" style={{ scale }}>
        {heroProducts.map((p, index) => (
          <motion.div
            key={p.id}
            className="absolute hidden lg:block"
            style={{ 
              zIndex: p.zIndex,
              left: '50%',
              top: '50%',
              transform: 'translate(-50%, -50%)'
            }}
            initial={{ 
              opacity: 0, 
              scale: 0, 
              rotate: p.r + 90,
              x: 0,
              y: 0
            }}
            animate={{ 
              opacity: 0.8, 
              scale: p.scale, 
              rotate: p.r,
              y: p.y,
              x: p.x,
            }}
            transition={{ 
              delay: p.delay, 
              duration: 1.2, 
              type: "spring",
              stiffness: 80,
              damping: 15
            }}
            whileHover={{
              scale: p.scale * 1.15,
              rotate: p.r + 8,
              opacity: 1,
              transition: { duration: 0.4, type: "spring" }
            }}
            whileInView={{
              y: [p.y, p.y - 20, p.y],
              transition: { 
                duration: 6, 
                repeat: Infinity, 
                ease: "easeInOut",
                delay: p.delay * 2
              }
            }}
          >
                         <div className="relative w-48 h-72 rounded-3xl overflow-hidden shadow-2xl shadow-black/50 border border-slate-600/50 backdrop-blur-sm">
              <motion.img 
                src={p.src} 
                alt={`art-${p.id}`} 
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.4 }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
              
              {/* Glow effect */}
              <motion.div
                className="absolute inset-0 rounded-3xl"
                style={{
                  background: `radial-gradient(circle at 50% 50%, rgba(255, 56, 222, 0.1) 0%, transparent 70%)`
                }}
                animate={{
                  opacity: [0.3, 0.6, 0.3],
                  scale: [1, 1.1, 1]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: p.delay
                }}
              />
              
              {/* Floating particles */}
              <motion.div
                className="absolute inset-0 pointer-events-none"
                animate={{
                  background: [
                    "radial-gradient(circle at 20% 30%, rgba(76, 0, 255, 0.1) 0%, transparent 50%)",
                    "radial-gradient(circle at 80% 70%, rgba(255, 56, 222, 0.1) 0%, transparent 50%)",
                    "radial-gradient(circle at 20% 30%, rgba(76, 0, 255, 0.1) 0%, transparent 50%)"
                  ]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: p.delay * 0.5
                }}
              />
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Floating Elements */}
      <div className="absolute inset-0 pointer-events-none hidden lg:block">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={`floating-${i}`}
                         className="absolute w-2 h-2 bg-gradient-to-r from-violet-400 to-pink-400 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.3, 0.8, 0.3],
              scale: [1, 1.5, 1]
            }}
            transition={{
              duration: 4 + Math.random() * 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.5
            }}
          />
        ))}
      </div>
      
      <motion.div 
        className="relative z-10 text-center w-full max-w-6xl mx-auto"
        style={{ opacity }}
      >
        <motion.h1 
          className="text-4xl sm:text-6xl lg:text-8xl font-black text-white mb-8 uppercase tracking-tight leading-none"
          initial={{ opacity: 0, scale: 0.8, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, ease: "backOut", delay: 0.2 }}
        >
          <motion.span 
            className="block mb-4"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            Create
          </motion.span>
          <motion.span 
            className="block kinetic-gradient-text"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            Beyond Reality
          </motion.span>
        </motion.h1>

        <motion.p 
          className="text-lg md:text-xl text-gray-200 mb-12 max-w-3xl mx-auto leading-relaxed px-4 font-medium"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          Enter a dimension where digital art transcends boundaries. 
          <br /> 
          <span className="text-violet-400 font-semibold">Instantly downloadable. Infinitely inspiring.</span>
        </motion.p>
        
        <motion.div 
          className="max-w-3xl mx-auto mb-12 px-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          <div className="relative group">
            <motion.div
              className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-full opacity-20 group-hover:opacity-40 blur transition-all duration-300"
              whileHover={{ scale: 1.05 }}
            />
            <div className="relative flex">
              <Search className="absolute left-6 top-1/2 transform -translate-y-1/2 text-gray-400 w-6 h-6 z-10" /> 
              <Input 
                placeholder="Search for 'kinetic wallpapers', 'abstract posters'..." 
                className="pl-16 pr-4 sm:pr-32 w-full text-lg rounded-full border-2 border-slate-700 bg-slate-900/80 backdrop-blur-sm h-16 text-white placeholder-gray-400 focus:border-violet-500/50 focus:bg-slate-900/90 transition-all"
              />
              
              <Button 
                className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-violet-500 to-pink-500 hover:from-violet-600 hover:to-pink-600 rounded-full h-12 px-6 sm:px-8 text-white font-bold hidden sm:flex items-center shadow-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <ArrowRight className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="flex flex-col sm:flex-row items-center justify-center gap-6 px-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          <Button 
            size="lg"
            className="bg-gradient-to-r from-violet-500 to-pink-500 hover:from-violet-600 hover:to-pink-600 text-white font-bold rounded-full px-8 py-4 text-lg group w-full sm:w-auto shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <motion.div
              whileHover={{ x: 5 }}
              className="flex items-center justify-center"
            >
              Explore Universe
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </motion.div>
          </Button>
          
          <Button 
            size="lg"
            variant="outline"
            className="border-slate-600 text-gray-200 hover:bg-slate-800/50 hover:border-slate-500 rounded-full px-8 py-4 text-lg group w-full sm:w-auto transition-all duration-300"
          >
            <Play className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
            Watch Demo
          </Button>
        </motion.div>

        {/* Stats */}
        <motion.div 
          className="grid grid-cols-3 gap-6 sm:gap-12 mt-20 max-w-3xl mx-auto px-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          {[
            { number: "50K+", label: "Downloads" },
            { number: "2K+", label: "Creators" },
            { number: "15K+", label: "Designs" }
          ].map((stat, index) => (
            <motion.div 
              key={stat.label}
              className="text-center p-6 rounded-2xl bg-slate-800/30 backdrop-blur-sm border border-slate-700/50"
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div 
                className="text-3xl sm:text-4xl md:text-5xl font-bold kinetic-gradient-text mb-3"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1.2 + index * 0.1, duration: 0.5, type: "spring" }}
              >
                {stat.number}
              </motion.div>
              <div className="text-gray-300 text-sm sm:text-base font-medium uppercase tracking-wider">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
                 <div className="w-6 h-10 border-2 border-slate-600 rounded-full flex justify-center">
           <motion.div 
             className="w-1 h-3 bg-violet-500 rounded-full mt-2"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
}