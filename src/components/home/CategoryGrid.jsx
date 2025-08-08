
import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { 
  Palette, Calendar, BookOpen, FileText, ArrowRight, Sparkles
} from "lucide-react";

const categories = [
  { 
    id: "wall_art", 
    name: "Wall Art", 
    icon: Palette, 
    color: "#FF38DE",
    description: "Transform spaces with stunning visuals",
    count: "2,450+"
  },
  { 
    id: "planners", 
    name: "Planners", 
    icon: BookOpen, 
    color: "#00FFD1",
    description: "Organize life beautifully",
    count: "1,200+"
  },
  { 
    id: "calendars", 
    name: "Calendars", 
    icon: Calendar, 
    color: "#4C00FF",
    description: "Time reimagined in style",
    count: "890+"
  },
  { 
    id: "templates", 
    name: "Templates", 
    icon: FileText, 
    color: "#FFD700",
    description: "Professional designs made simple",
    count: "3,100+"
  },
];

export default function CategoryGrid() {
  return (
    <section className="py-32 px-4 sm:px-6 lg:px-8 relative">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 right-20 w-64 h-64 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-full blur-3xl"
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute bottom-20 left-20 w-96 h-96 bg-gradient-to-r from-secondary/10 to-primary/10 rounded-full blur-3xl"
          animate={{ 
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        />
      </div>

      <div className="max-w-screen-xl mx-auto relative">
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-violet-500/20 to-pink-500/20 px-6 py-3 rounded-full border border-violet-500/30 mb-6 backdrop-blur-sm"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            viewport={{ once: true }}
          >
            <Sparkles className="w-5 h-5 text-violet-400" />
            <span className="text-sm font-semibold text-gray-200">Popular Collections</span>
          </motion.div>
          
          <h2 className="text-5xl sm:text-7xl font-black text-white mb-6 tracking-tight leading-none">
            <motion.span 
              className="block"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              Creative
            </motion.span>
            <motion.span 
              className="block kinetic-gradient-text"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              Dimensions
            </motion.span>
          </h2>
          <motion.p 
            className="text-xl text-gray-200 max-w-2xl mx-auto font-medium"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            viewport={{ once: true }}
          >
            Step through portals to curated universes of creativity. Each category is a gateway to infinite possibilities.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 50, rotateY: -45 }}
              whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.2,
                type: "spring",
                stiffness: 100
              }}
              viewport={{ once: true }}
              whileHover={{ 
                y: -10,
                scale: 1.02,
                transition: { duration: 0.3 }
              }}
            >
              <Link 
                to={`${createPageUrl("Browse")}?category=${category.id}`}
                className="block group"
              >
                <motion.div 
                  className="relative p-8 rounded-3xl h-80 flex flex-col justify-between bg-white/5 backdrop-blur-md border border-white/10 overflow-hidden shadow-lg"
                  whileHover={{ 
                    borderColor: category.color + "80",
                    transition: { duration: 0.3 }
                  }}
                >
                  {/* Background Glow */}
                  <motion.div 
                    className="absolute -right-16 -top-16 w-48 h-48 rounded-full opacity-0 group-hover:opacity-30 transition-all duration-500"
                    style={{ backgroundColor: category.color }}
                    whileHover={{ 
                      scale: 1.5,
                      opacity: 0.2,
                      transition: { duration: 0.5 }
                    }}
                  />
                  
                  {/* Animated Particles */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    {[...Array(6)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute w-1 h-1 rounded-full"
                        style={{ backgroundColor: category.color }}
                        initial={{ 
                          x: Math.random() * 100 + "%", 
                          y: Math.random() * 100 + "%" 
                        }}
                        animate={{ 
                          x: Math.random() * 100 + "%", 
                          y: Math.random() * 100 + "%",
                          scale: [0, 1, 0],
                        }}
                        transition={{ 
                          duration: 2, 
                          repeat: Infinity,
                          delay: i * 0.2
                        }}
                      />
                    ))}
                  </div>
                  
                  <div className="relative z-10">
                    <motion.div 
                      className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4 border border-white/10"
                      style={{ backgroundColor: `${category.color}15` }}
                      whileHover={{ 
                        rotate: 360,
                        scale: 1.1,
                        transition: { duration: 0.6 }
                      }}
                    >
                      <category.icon 
                        className="w-8 h-8" 
                        style={{ color: category.color }} 
                      />
                    </motion.div>
                  </div>

                  <div className="relative z-10">
                    <h3 className="font-bold text-2xl text-white mb-2 group-hover:text-white transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-gray-200 text-sm mb-2 group-hover:text-gray-100 transition-colors font-medium">
                      {category.description}
                    </p>
                    <p className="text-xs text-gray-400 mb-4 font-medium">
                      {category.count} items
                    </p>
                    <motion.div 
                      className="flex items-center text-white transition-all duration-300 group-hover:translate-x-2"
                      style={{ color: category.color }}
                    >
                      <span className="font-semibold">Explore Portal</span>
                      <motion.div
                        className="ml-2"
                        whileHover={{ x: 5 }}
                      >
                        <ArrowRight className="w-4 h-4" />
                      </motion.div>
                    </motion.div>
                  </div>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="text-center mt-16"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
        >
          <Link to={createPageUrl("Browse")}>
            <Button 
              size="lg"
              className="bg-gradient-to-r from-violet-500 to-pink-500 hover:from-violet-600 hover:to-pink-600 text-white font-bold rounded-full px-12 py-4 text-lg shadow-lg hover:shadow-xl transition-all duration-200"
            >
              <motion.div
                className="flex items-center"
                whileHover={{ x: 5 }}
              >
                View All Dimensions
                <ArrowRight className="w-5 h-5 ml-2" />
              </motion.div>
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
