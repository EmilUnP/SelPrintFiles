import React from 'react';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  Star, 
  Heart, 
  ArrowRight
} from 'lucide-react';

const CreatorStream = () => {
  const featuredCreators = [
    {
      id: 1,
      name: "Sarah Chen",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      specialty: "Ocean Art",
      followers: "12.5K",
      rating: 4.9,
      totalSales: "2.3K",
      featured: true,
      badge: "Top Creator"
    },
    {
      id: 2,
      name: "Marcus Rodriguez",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      specialty: "Urban Photography",
      followers: "8.9K",
      rating: 4.8,
      totalSales: "1.8K",
      featured: false,
      badge: "Rising Star"
    },
    {
      id: 3,
      name: "Emma Thompson",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      specialty: "Mountain Landscapes",
      followers: "15.2K",
      rating: 4.9,
      totalSales: "3.1K",
      featured: true,
      badge: "Featured"
    },
    {
      id: 4,
      name: "Alex Kim",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      specialty: "Abstract Art",
      followers: "6.7K",
      rating: 4.7,
      totalSales: "1.2K",
      featured: false,
      badge: "New Creator"
    }
  ];

  return (
    <section className="relative py-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-400/2 via-purple-500/2 to-blue-400/2" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(14,165,233,0.05),transparent_50%)]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-400/15 to-purple-500/15 backdrop-blur-md rounded-full border border-blue-400/20 mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Sparkles className="w-5 h-5 text-blue-400" />
            <span className="text-blue-400 font-semibold text-sm">Creator Spotlight</span>
          </motion.div>

          <motion.h2
            className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
          >
            <span className="text-white">The </span>
            <span className="elegant-gradient-text">Creator Stream</span>
          </motion.h2>

          <motion.p
            className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            viewport={{ once: true }}
          >
            Meet the talented creators behind our most popular prints. 
            Discover their stories, explore their collections, and find your next favorite artist.
          </motion.p>
        </motion.div>

        {/* Featured Creators Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
        >
          {featuredCreators.map((creator, index) => (
            <motion.div
              key={creator.id}
              className="group relative"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
            >
              {/* Creator Card */}
              <div className="relative overflow-hidden rounded-2xl glass-strong border border-white/10 shadow-xl hover:shadow-2xl transition-all duration-500">
                
                {/* Background Pattern */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400/5 to-purple-500/5" />
                
                {/* Content */}
                <div className="relative p-6">
                  {/* Avatar and Badge */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="relative">
                      <img
                        src={creator.avatar}
                        alt={creator.name}
                        className="w-16 h-16 rounded-full object-cover border-2 border-white/20"
                      />
                      {creator.featured && (
                        <motion.div
                          className="absolute -top-1 -right-1 w-6 h-6 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center"
                          initial={{ scale: 0 }}
                          whileInView={{ scale: 1 }}
                          transition={{ delay: 0.8 + index * 0.1 }}
                          viewport={{ once: true }}
                        >
                          <Star className="w-3 h-3 text-white fill-white" />
                        </motion.div>
                      )}
                    </div>
                    
                    <motion.div
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        creator.badge === "Top Creator" 
                          ? "bg-gradient-to-r from-blue-400 to-purple-500 text-white"
                          : creator.badge === "Rising Star"
                          ? "bg-gradient-to-r from-yellow-400 to-orange-500 text-white"
                          : "bg-white/10 backdrop-blur-md text-blue-400 border border-blue-400/30"
                      }`}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.9 + index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      {creator.badge}
                    </motion.div>
                  </div>

                  {/* Creator Info */}
                  <div className="mb-4">
                    <h3 className="text-xl font-bold text-white mb-1 group-hover:text-blue-400 transition-colors duration-300">
                      {creator.name}
                    </h3>
                    <p className="text-gray-400 text-sm mb-3">{creator.specialty}</p>
                    
                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-3 text-center">
                      <div>
                        <div className="text-lg font-bold text-white">{creator.followers}</div>
                        <div className="text-xs text-gray-400">Followers</div>
                      </div>
                      <div>
                        <div className="text-lg font-bold text-white">{creator.rating}</div>
                        <div className="text-xs text-gray-400">Rating</div>
                      </div>
                      <div>
                        <div className="text-lg font-bold text-white">{creator.totalSales}</div>
                        <div className="text-xs text-gray-400">Sales</div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex space-x-2">
                    <motion.button
                      className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-400 to-purple-500 text-white font-semibold rounded-xl hover:shadow-lg transition-all duration-300 text-sm"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      View Profile
                    </motion.button>
                    <motion.button
                      className="px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-xl hover:bg-white/20 transition-all duration-300"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Heart className="w-4 h-4" />
                    </motion.button>
                  </div>
                </div>

                {/* Glow Effect */}
                <motion.div
                  className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-400/10 to-purple-500/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ zIndex: -1 }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          viewport={{ once: true }}
        >
          <motion.button
            className="group px-10 py-4 bg-gradient-to-r from-blue-400 to-purple-500 text-white font-bold rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center space-x-3 mx-auto"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <span>Join the Creator Community</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
          </motion.button>
          <p className="text-gray-400 mt-4">Start sharing your creativity with the world</p>
        </motion.div>
      </div>
    </section>
  );
};

export default CreatorStream;
