import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { 
  Home, 
  Search, 
  User, 
  ShoppingBag, 
  Heart,
  Sparkles,
  Menu,
  X,
  Zap,
  Star,
  Circle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";

const CursorFollower = () => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 30, stiffness: 200 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  useEffect(() => {
    const moveCursor = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };

    window.addEventListener("mousemove", moveCursor);
    return () => window.removeEventListener("mousemove", moveCursor);
  }, [x, y]);

  return (
    <motion.div
      className="pointer-events-none fixed top-0 left-0 w-full h-full z-0 opacity-40"
      style={{
        background: `radial-gradient(600px circle at ${springX.get()}px ${springY.get()}px, rgba(139, 92, 246, 0.12) 0%, rgba(236, 72, 153, 0.08) 40%, transparent 70%)`,
      }}
    />
  );
};

const AnimatedParticles = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-gradient-to-r from-violet-400 to-pink-400 rounded-full"
          initial={{
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
          }}
          animate={{
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
          }}
          transition={{
            duration: Math.random() * 10 + 20,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      ))}
    </div>
  );
};

export default function Layout({ children, currentPageName }) {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Home", path: createPageUrl("Home"), icon: Home },
    { name: "Browse", path: createPageUrl("Browse"), icon: Search },
    { name: "Dashboard", path: createPageUrl("Dashboard"), icon: User },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-gray-100 font-sans antialiased overflow-x-hidden">
      <style>{`
        :root {
          --background: #0a0a0f;
          --surface: #1a1a2e;
          --primary: #8b5cf6;
          --secondary: #ec4899;
          --text-primary: #ffffff;
          --text-secondary: #a1a1aa;
          --border: rgba(255, 255, 255, 0.08);
        }

        .kinetic-gradient-text {
          background: linear-gradient(135deg, #8b5cf6, #ec4899, #06b6d4, #8b5cf6);
          background-size: 300% 300%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: kinetic-text-flow 6s ease-in-out infinite;
        }

        @keyframes kinetic-text-flow {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        .glass-nav {
          background: rgba(10, 10, 15, 0.85);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        }

        .morphing-border {
          position: relative;
          overflow: hidden;
        }

        .morphing-border::before {
          content: '';
          position: absolute;
          inset: -1px;
          background: linear-gradient(135deg, #8b5cf6, #ec4899, #06b6d4, #8b5cf6);
          background-size: 300% 300%;
          border-radius: inherit;
          z-index: -1;
          animation: morph-border 4s ease infinite;
        }

        @keyframes morph-border {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        .hover-glow:hover {
          filter: drop-shadow(0 0 25px rgba(139, 92, 246, 0.4));
          transition: filter 0.3s ease;
        }

        .pulse-glow {
          animation: pulse-glow 3s ease-in-out infinite alternate;
        }

        @keyframes pulse-glow {
          from { filter: drop-shadow(0 0 8px rgba(139, 92, 246, 0.3)); }
          to { filter: drop-shadow(0 0 20px rgba(139, 92, 246, 0.6)); }
        }

        .modern-gradient {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        }

        .modern-gradient-hover:hover {
          background: linear-gradient(135deg, #764ba2 0%, #667eea 100%);
        }
      `}</style>
      
      <CursorFollower />
      <AnimatedParticles />

      {/* Header */}
      <motion.header 
        className={`sticky top-0 z-50 transition-all duration-500 ${
          isScrolled ? 'glass-nav' : 'bg-transparent'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Animated Logo */}
            <Link to={createPageUrl("Home")} className="flex items-center space-x-3 group">
              <motion.div 
                className="relative w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center morphing-border"
                whileHover={{ 
                  rotate: [0, -10, 10, -10, 0],
                  scale: 1.1 
                }}
                transition={{ duration: 0.5 }}
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                >
                  <Sparkles className="w-7 h-7 text-black" />
                </motion.div>
                
                {/* Orbiting elements */}
                <motion.div
                  className="absolute w-2 h-2 bg-primary rounded-full"
                  animate={{ 
                    rotate: 360,
                    x: [0, 20, 0, -20, 0],
                    y: [0, -20, 0, 20, 0]
                  }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                />
                <motion.div
                  className="absolute w-1.5 h-1.5 bg-secondary rounded-full"
                  animate={{ 
                    rotate: -360,
                    x: [0, -15, 0, 15, 0],
                    y: [0, 15, 0, -15, 0]
                  }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                />
              </motion.div>
              
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex flex-col"
              >
                <span className="text-2xl font-bold tracking-tighter kinetic-gradient-text">
                  PrintVerse
                </span>
                <motion.div 
                  className="flex items-center space-x-1 mt-1"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  {[...Array(3)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="w-1 h-1 bg-primary rounded-full"
                      animate={{ 
                        scale: [1, 1.5, 1],
                        opacity: [0.5, 1, 0.5]
                      }}
                      transition={{ 
                        duration: 1.5, 
                        repeat: Infinity,
                        delay: i * 0.2 
                      }}
                    />
                  ))}
                </motion.div>
              </motion.div>
            </Link>

            {/* Desktop Navigation with Special Effects */}
            <nav className="hidden md:flex items-center space-x-2">
              {navItems.map((item, index) => (
                <Link key={item.name} to={item.path}>
                  <motion.div
                                         className={`relative px-6 py-3 text-sm font-semibold rounded-2xl transition-all duration-300 ${
                       isActive(item.path) ? "text-white" : "text-gray-300 hover:text-white"
                     }`}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * index, duration: 0.5 }}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {isActive(item.path) && (
                      <motion.div
                        layoutId="active-nav-pill"
                        className="absolute inset-0 bg-gradient-to-r from-primary/30 to-secondary/30 rounded-2xl morphing-border"
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      />
                    )}
                    
                    <span className="relative z-10 flex items-center gap-2">
                      <motion.div
                        animate={isActive(item.path) ? { rotate: [0, 360] } : {}}
                        transition={{ duration: 0.5 }}
                      >
                        <item.icon className="w-4 h-4" />
                      </motion.div>
                      {item.name}
                    </span>
                    
                    {/* Hover effect particles */}
                    <motion.div
                      className="absolute inset-0 pointer-events-none"
                      whileHover={{
                        background: [
                          "radial-gradient(circle at 20% 50%, rgba(255, 56, 222, 0.1) 0%, transparent 50%)",
                          "radial-gradient(circle at 80% 50%, rgba(76, 0, 255, 0.1) 0%, transparent 50%)",
                          "radial-gradient(circle at 20% 50%, rgba(255, 56, 222, 0.1) 0%, transparent 50%)",
                        ]
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  </motion.div>
                </Link>
              ))}
            </nav>

            {/* Right Actions with Animations */}
            <div className="flex items-center space-x-4">
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, type: "spring" }}
              >
                <Button 
                  variant="ghost" 
                  size="icon"
                  className="hidden sm:flex relative hover:bg-white/10 rounded-full group hover-glow"
                >
                  <Heart className="w-5 h-5 group-hover:fill-primary transition-all" />
                  <motion.div 
                    className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full flex items-center justify-center"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <span className="text-xs text-black font-bold">3</span>
                  </motion.div>
                </Button>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4, type: "spring" }}
              >
                <Button 
                  variant="ghost" 
                  size="icon"
                  className="hidden sm:flex relative hover:bg-white/10 rounded-full group hover-glow"
                >
                  <ShoppingBag className="w-5 h-5 group-hover:text-primary transition-all" />
                  <motion.div 
                    className="absolute -top-1 -right-1 w-3 h-3 bg-secondary rounded-full"
                    animate={{ 
                      scale: [1, 1.3, 1],
                      rotate: [0, 180, 360]
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                  />
                </Button>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, type: "spring" }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                                 <Button className="hidden md:inline-flex bg-gradient-to-r from-violet-500 to-pink-500 hover:from-violet-600 hover:to-pink-600 text-white font-bold rounded-full px-6 py-3 shadow-lg hover:shadow-xl transition-all duration-300">
                  <motion.div
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="mr-2"
                  >
                    <Zap className="w-4 h-4" />
                  </motion.div>
                  Start Creating
                </Button>
              </motion.div>

              {/* Mobile Menu Button */}
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="md:hidden"
              >
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="hover:bg-white/10 rounded-full hover-glow"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                  {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </Button>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 md:hidden"
            onClick={() => setMobileMenuOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 h-full w-80 bg-surface/95 backdrop-blur-xl border-l border-border text-white"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-col space-y-4 mt-20 p-6">
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link
                      to={item.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
                        isActive(item.path)
                          ? "bg-gradient-to-r from-primary/20 to-secondary/20 text-white morphing-border"
                          : "text-gray-400 hover:text-white hover:bg-white/5"
                      }`}
                    >
                      <item.icon className="w-5 h-5" />
                      <span className="font-medium text-lg">{item.name}</span>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}

      {/* Main Content */}
      <main className="flex-1 relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="mt-32 border-t border-slate-800 relative">
        <div className="absolute inset-0 bg-gradient-to-t from-violet-500/5 to-transparent pointer-events-none" />
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative">
          <motion.div 
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold kinetic-gradient-text mb-4">Join the PrintVerse Revolution</h2>
            <p className="text-gray-400 max-w-xl mx-auto mb-8">
              Step into a universe where creativity knows no bounds. Your next masterpiece awaits.
            </p>
            <div className="flex justify-center gap-4">
              <Button 
                size="lg" 
                variant="outline" 
                className="border-violet-500 text-violet-400 hover:bg-violet-500/10 hover:text-violet-300 rounded-full transition-all duration-300"
              >
                Explore Designs
              </Button>
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-violet-500 to-pink-500 hover:from-violet-600 hover:to-pink-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Become a Creator
              </Button>
            </div>
          </motion.div>
          <div className="border-t border-slate-800 mt-16 pt-8 text-center text-gray-400 text-sm">
            <p>&copy; {new Date().getFullYear()} PrintVerse. Where digital art comes alive.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}