import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Product } from "@/entities/Product";
import ProductCard from "../shared/ProductCard";
import { Sparkles } from "lucide-react";

const Marquee = ({ children, speed = 20 }) => {
  return (
    <div className="w-full overflow-hidden">
      <motion.div
        className="flex"
        animate={{
          x: ['0%', '-100%'],
          transition: {
            ease: 'linear',
            duration: speed,
            repeat: Infinity,
          }
        }}
      >
        {children}
      </motion.div>
    </div>
  );
};

export default function FeaturedProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFeaturedProducts();
  }, []);

  const loadFeaturedProducts = async () => {
    try {
      const featuredProducts = await Product.filter({ is_featured: true }, "-created_date", 8);
      // Duplicate for seamless loop
      setProducts([...featuredProducts, ...featuredProducts]);
    } catch (error) {
      console.error("Error loading featured products:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return null;

  return (
    <section className="py-20 overflow-hidden">
      <div className="max-w-screen-2xl mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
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
            <span className="text-sm font-semibold text-gray-200">Featured Collection</span>
          </motion.div>
          
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-4 tracking-tight leading-none">
            <motion.span 
              className="block"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              The Creator
            </motion.span>
            <motion.span 
              className="block kinetic-gradient-text"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              Stream
            </motion.span>
          </h2>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto font-medium">
            A continuous flow of featured designs from our most innovative creators.
          </p>
        </motion.div>

        <div 
          className="[mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-200px),transparent_100%)]"
        >
          <Marquee speed={40}>
            {products.map((product, index) => (
              <div key={`${product.id}-${index}`} className="flex-shrink-0 w-80 mx-4">
                <ProductCard product={product} />
              </div>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
}