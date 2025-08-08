import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { createPageUrl, formatPrice } from "@/utils";
import { Heart, Star } from "lucide-react";

export default function ProductCard({ product, className = "" }) {
  const ref = useRef(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { stiffness: 150, damping: 20 };
  const xSpring = useSpring(x, springConfig);
  const ySpring = useSpring(y, springConfig);

  const rotateX = useTransform(ySpring, [-0.5, 0.5], ['10deg', '-10deg']);
  const rotateY = useTransform(xSpring, [-0.5, 0.5], ['-10deg', '10deg']);

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  
  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <Link to={`${createPageUrl("Product")}?id=${product.id}`}>
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className={`relative aspect-[3/4] rounded-3xl bg-white/5 backdrop-blur-md border border-white/10 transition-all duration-300 hover:border-violet-500/50 hover:shadow-xl ${className}`}
      >
        <div style={{ transform: "translateZ(50px)", transformStyle: "preserve-3d" }} className="absolute inset-5">
          {/* Product Image */}
          <div className="absolute inset-0 overflow-hidden rounded-2xl">
            {product.preview_images && product.preview_images.length > 0 ? (
              <motion.img
                src={product.preview_images[0]}
                alt={product.title}
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-black/50">
                <span className="text-gray-400">No Preview</span>
              </div>
            )}
            {/* Image overlay glow */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          </div>

          {/* Info Overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <motion.h3 style={{ transform: "translateZ(40px)" }} className="font-bold text-lg text-white mb-2 line-clamp-1 drop-shadow-lg">
              {product.title}
            </motion.h3>
            
            <motion.div style={{ transform: "translateZ(30px)" }} className="flex items-center justify-between text-sm text-gray-200">
              <div className="flex items-center">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400 mr-1" />
                <span className="font-medium">{product.rating || 5.0}</span>
              </div>
              <div className="font-bold text-base text-white bg-gradient-to-r from-violet-500 to-pink-500 px-3 py-1 rounded-full shadow-lg">
                {formatPrice(product.price)}
              </div>
            </motion.div>
          </div>
          
          <motion.div 
            style={{ transform: "translateZ(60px)" }} 
            className="absolute top-3 right-3"
            whileHover={{ scale: 1.1 }}
          >
            <button
              className="bg-black/50 backdrop-blur-md hover:bg-violet-500/80 transition-all duration-200 rounded-full w-10 h-10 flex items-center justify-center border border-white/20 shadow-lg hover:shadow-xl"
              onClick={(e) => { e.preventDefault(); console.log('Favorited!'); }}
            >
              <Heart className="w-4 h-4 text-white" />
            </button>
          </motion.div>
        </div>
      </motion.div>
    </Link>
  );
}