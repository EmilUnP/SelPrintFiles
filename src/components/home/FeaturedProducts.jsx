import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Product } from "@/entities/Product";
import ProductCard from "../shared/ProductCard";
import { Sparkles, Star, TrendingUp, Eye, Heart, ArrowRight } from "lucide-react";

const FeaturedProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Enhanced product data with real internet images
  const featuredProductsData = [
    {
      id: 1,
      name: "Ocean Serenity Collection",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&h=600&fit=crop&crop=center",
      price: 24.99,
      original_price: 34.99,
      rating: 4.9,
      reviews_count: 128,
      category: "Ocean Art",
      description: "Breathtaking ocean landscapes that bring tranquility to any space"
    },
    {
      id: 2,
      name: "Urban Dreams Photography",
      image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=600&fit=crop&crop=center",
      price: 19.99,
      original_price: null,
      rating: 4.8,
      reviews_count: 95,
      category: "Urban",
      description: "Modern cityscapes that capture the energy of urban life"
    },
    {
      id: 3,
      name: "Mountain Majesty Prints",
      image: "https://images.unsplash.com/photo-1464822759844-d150baec0134?w=800&h=600&fit=crop&crop=center",
      price: 29.99,
      original_price: 39.99,
      rating: 4.9,
      reviews_count: 156,
      category: "Mountain",
      description: "Stunning mountain vistas that inspire adventure and wonder"
    },
    {
      id: 4,
      name: "Forest Whispers Art",
      image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=600&fit=crop&crop=center",
      price: 34.99,
      original_price: null,
      rating: 4.7,
      reviews_count: 87,
      category: "Forest",
      description: "Enchanting forest scenes that connect you with nature"
    },
    {
      id: 5,
      name: "Desert Mirage Collection",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop&crop=center",
      price: 22.99,
      original_price: 32.99,
      rating: 4.6,
      reviews_count: 73,
      category: "Desert",
      description: "Mesmerizing desert landscapes with golden hour magic"
    },
    {
      id: 6,
      name: "Aurora Borealis Dreams",
      image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800&h=600&fit=crop&crop=center",
      price: 27.99,
      original_price: null,
      rating: 4.9,
      reviews_count: 142,
      category: "Aurora",
      description: "Magical northern lights that dance across the night sky"
    },
    {
      id: 7,
      name: "Cosmic Harmony Series",
      image: "https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?w=800&h=600&fit=crop&crop=center",
      price: 39.99,
      original_price: 49.99,
      rating: 4.8,
      reviews_count: 98,
      category: "Cosmic",
      description: "Stellar space art that brings the universe to your walls"
    },
    {
      id: 8,
      name: "Sunset Boulevard Collection",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop&crop=center",
      price: 31.99,
      original_price: null,
      rating: 4.7,
      reviews_count: 84,
      category: "Sunset",
      description: "Golden hour moments that warm your heart and home"
    }
  ];

  useEffect(() => {
    // Use the enhanced data instead of API call
    setProducts(featuredProductsData);
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <section className="py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-pulse">
              <div className="h-8 bg-white/10 rounded-full w-48 mx-auto mb-6"></div>
              <div className="h-16 bg-white/10 rounded w-96 mx-auto mb-4"></div>
              <div className="h-6 bg-white/10 rounded w-80 mx-auto"></div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative py-20 overflow-hidden">
      {/* Enhanced Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-400/3 via-purple-500/3 to-blue-400/3" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(14,165,233,0.08),transparent_40%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(168,85,247,0.08),transparent_40%)]" />
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-gradient-to-r from-blue-400/40 to-purple-500/40 rounded-full"
            style={{
              left: `${15 + (i * 15)}%`,
              top: `${20 + (i % 2) * 30}%`,
            }}
            animate={{
              y: [0, -40, 0],
              opacity: [0.3, 0.8, 0.3],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 6 + Math.random() * 4,
              repeat: Infinity,
              delay: i * 0.8,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Enhanced Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >

          <motion.h2
            className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
          >
            <span className="text-white">Featured </span>
            <span className="elegant-gradient-text">Collection</span>
          </motion.h2>

          <motion.p
            className="text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed mb-10"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            viewport={{ once: true }}
          >
            Discover our handpicked selection of exceptional prints from talented creators worldwide. 
            Each piece tells a unique story and brings beauty to your space.
          </motion.p>

          {/* Stats Row */}
          <motion.div
            className="flex flex-wrap justify-center items-center gap-6 mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            viewport={{ once: true }}
          >
            {[
              { icon: Star, label: "Premium Quality", value: "4.9★" },
              { icon: TrendingUp, label: "Trending Now", value: "2.1K+" },
              { icon: Eye, label: "Views Today", value: "15.3K" },
              { icon: Heart, label: "Favorites", value: "8.7K" }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                className="flex items-center space-x-3 px-5 py-3 bg-white/5 backdrop-blur-md rounded-full border border-white/10"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -2 }}
              >
                <stat.icon className="w-5 h-5 text-blue-400" />
                <div className="text-center">
                  <div className="text-white font-bold text-lg">{stat.value}</div>
                  <div className="text-gray-400 text-xs">{stat.label}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Smooth Continuous Carousel */}
        <div className="relative mb-12 overflow-hidden">
          <div className="flex space-x-6">
            {/* Duplicate products for seamless loop */}
            {[...products, ...products, ...products].map((product, index) => (
              <motion.div
                key={`${product.id}-${index}`}
                className="flex-shrink-0 w-72"
                animate={{
                  x: [0, -100 * (products.length * 12)], // Move left continuously with more distance
                }}
                transition={{
                  duration: 90, // 90 seconds for full cycle (slower)
                  ease: "linear",
                  repeat: Infinity,
                }}
                whileHover={{ 
                  y: -8,
                  scale: 1.02,
                  transition: { duration: 0.3, ease: "easeOut" }
                }}
              >
                {/* Enhanced Product Card */}
                <div className="relative overflow-hidden rounded-xl bg-white/8 backdrop-blur-md border border-white/15 shadow-lg hover:shadow-xl transition-all duration-300 h-full group">
                  
                  {/* Product Image Container */}
                  <div className="relative h-44 overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    
                    {/* Simple Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
                    {/* Category Badge */}
                    <div className="absolute top-3 left-3">
                      <span className="px-2 py-1 bg-blue-500/80 backdrop-blur-sm rounded-lg text-white text-xs font-medium">
                        {product.category}
                      </span>
                    </div>

                    {/* Price Badge */}
                    <div className="absolute top-3 right-3">
                      <div className="px-2 py-1 bg-white/90 backdrop-blur-sm rounded-lg shadow-sm">
                        <div className="text-sm font-bold text-gray-800">${product.price}</div>
                      </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300">
                      <div className="flex space-x-2">
                        <button className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center text-white hover:bg-white/30 transition-colors">
                          <Heart className="w-4 h-4" />
                        </button>
                        <button className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center text-white hover:bg-white/30 transition-colors">
                          <Eye className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Product Info - Compact */}
                  <div className="p-4">
                    <h3 className="text-sm font-semibold text-white mb-2 line-clamp-1 group-hover:text-blue-300 transition-colors">
                      {product.name}
                    </h3>
                    
                    <p className="text-gray-300 text-xs mb-3 line-clamp-2 leading-relaxed">
                      {product.description}
                    </p>

                    {/* Rating and Reviews */}
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-1">
                        <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                        <span className="text-white text-xs font-medium">{product.rating}</span>
                        <span className="text-gray-400 text-xs">({product.reviews_count})</span>
                      </div>
                      {product.original_price && product.original_price > product.price && (
                        <span className="text-gray-400 text-xs line-through">${product.original_price}</span>
                      )}
                    </div>

                    {/* Action Button */}
                    <button className="w-full py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-medium rounded-lg hover:shadow-lg transition-all duration-300 flex items-center justify-center space-x-2 text-sm">
                      <span>View Details</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Subtle Glow Effect */}
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-400/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Enhanced CTA Section */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.button
            className="group px-10 py-4 bg-gradient-to-r from-blue-400 to-purple-500 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center space-x-3 mx-auto"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <span>Explore All Collections</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
          </motion.button>
          <p className="text-gray-400 mt-4 text-sm">Discover thousands of amazing prints from talented creators</p>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedProducts;