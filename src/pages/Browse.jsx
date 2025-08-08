
import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Product } from "@/entities/Product";
import ProductCard from "../components/shared/ProductCard";
import { Search, Filter, SlidersHorizontal, Grid, List, Sparkles, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";


const categories = [
  { id: "all", name: "All Categories" },
  { id: "wall_art", name: "Wall Art" },
  { id: "planners", name: "Planners" },
  { id: "calendars", name: "Calendars" },
  { id: "templates", name: "Templates" },
  { id: "posters", name: "Posters" },
  { id: "stickers", name: "Stickers" },
  { id: "invitations", name: "Invitations" },
  { id: "educational", name: "Educational" }
];

const priceRanges = [
  { id: "all", name: "All Prices", min: 0, max: Infinity },
  { id: "free", name: "Free", min: 0, max: 0 },
  { id: "under_5", name: "Under $5", min: 0, max: 5 },
  { id: "5_to_15", name: "$5 - $15", min: 5, max: 15 },
  { id: "15_to_30", name: "$15 - $30", min: 15, max: 30 },
  { id: "over_30", name: "Over $30", min: 30, max: Infinity }
];

export default function Browse() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedPriceRange, setSelectedPriceRange] = useState("all");
  const [sortBy, setSortBy] = useState("newest");
  const [viewMode, setViewMode] = useState("grid"); // Added viewMode state
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    loadProducts();
  }, [selectedCategory, selectedPriceRange, sortBy]);

  useEffect(() => {
    // Check URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const categoryParam = urlParams.get('category');
    if (categoryParam && categories.some(cat => cat.id === categoryParam)) {
      setSelectedCategory(categoryParam);
    }
  }, []);

  const loadProducts = useCallback(async () => {
    setLoading(true);
    try {
      let filters = {};
      let sortOrder = "-created_date";
      
      if (selectedCategory !== "all") {
        filters.category = selectedCategory;
      }
      
      switch (sortBy) {
        case "newest":
          sortOrder = "-created_date";
          break;
        case "oldest":
          sortOrder = "created_date";
          break;
        case "price_low":
          sortOrder = "price";
          break;
        case "price_high":
          sortOrder = "-price";
          break;
        case "popular":
          sortOrder = "-downloads_count";
          break;
        case "rating":
          sortOrder = "-rating";
          break;
        default:
          sortOrder = "-created_date";
      }

      const allProducts = await Product.filter(filters, sortOrder, 50);
      
      // Apply price filter
      let filteredProducts = allProducts;
      if (selectedPriceRange !== "all") {
        const priceRange = priceRanges.find(range => range.id === selectedPriceRange);
        if (priceRange) {
          filteredProducts = allProducts.filter(product => 
            product.price >= priceRange.min && product.price <= priceRange.max
          );
        }
      }
      
      setProducts(filteredProducts);
    } catch (error) {
      console.error("Error loading products:", error);
    } finally {
      setLoading(false);
    }
  }, [selectedCategory, selectedPriceRange, sortBy]);

  const filteredProducts = products.filter(product =>
    product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (product.tags && product.tags.some(tag => 
      tag.toLowerCase().includes(searchTerm.toLowerCase())
    ))
  );

  const clearFilters = () => {
    setSelectedCategory("all");
    setSelectedPriceRange("all");
    setSortBy("newest");
    setSearchTerm("");
  };

  const hasActiveFilters = selectedCategory !== "all" || selectedPriceRange !== "all" || searchTerm;

  console.log("Browse component rendering, products:", products.length, "loading:", loading);
  
  return (
    <div className="min-h-screen relative bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-40 right-10 w-96 h-96 bg-gradient-to-r from-violet-500/10 to-pink-500/10 rounded-full blur-3xl"
          animate={{ 
            scale: [1, 1.3, 1],
            rotate: [0, 90, 180, 270, 360],
          }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute bottom-20 left-10 w-80 h-80 bg-gradient-to-l from-violet-500/10 to-cyan-500/10 rounded-full blur-3xl"
          animate={{ 
            scale: [1, 0.8, 1],
            rotate: [360, 270, 180, 90, 0],
          }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear", delay: 5 }}
        />
      </div>

      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-20">
        {/* Header */}
        <motion.div 
          className="mb-12 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-violet-500/20 to-pink-500/20 px-6 py-3 rounded-full border border-violet-500/30 mb-6 backdrop-blur-sm"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
          >
            <Sparkles className="w-5 h-5 text-violet-400" />
            <span className="text-sm font-semibold text-gray-200">Discovery Mode</span>
          </motion.div>

          <h1 className="text-4xl sm:text-6xl font-black text-white mb-6 uppercase tracking-tight leading-none">
            <motion.span 
              className="block"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              Explore the
            </motion.span>
            <motion.span 
              className="block kinetic-gradient-text"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              Creative Cosmos
            </motion.span>
          </h1>
          <motion.p 
            className="text-lg text-gray-200 max-w-2xl mx-auto font-medium"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            Navigate through galaxies of inspiration. Find exactly what resonates with your vision.
          </motion.p>
        </motion.div>

        {/* Search and Filters */}
        <motion.div 
          className="mb-12 space-y-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {/* Search Bar */}
          <div className="relative max-w-3xl mx-auto">
            <motion.div
              className="absolute -inset-1 bg-gradient-to-r from-violet-500 to-pink-500 rounded-full opacity-20 blur-xl transition-all duration-300 group-hover:opacity-40"
              whileHover={{ scale: 1.02 }}
            />
            <div className="relative flex group">
              <Search className="absolute left-6 top-1/2 transform -translate-y-1/2 text-gray-400 w-6 h-6 z-10 group-focus-within:text-violet-400 transition-colors" />
              <Input 
                placeholder="Search the universe... Try 'abstract', 'minimalist', 'vibrant'" 
                className="pl-16 pr-4 w-full text-lg rounded-full border-2 border-slate-700 bg-slate-900/80 backdrop-blur-sm h-16 text-white placeholder-gray-400 focus:border-violet-500/50 focus:bg-slate-900/90 transition-all"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {/* Filter Controls */}
          <div className="flex flex-wrap items-center justify-center gap-6">
            {/* Desktop Filters */}
            <motion.div 
              className="hidden lg:flex items-center gap-4 p-4 bg-slate-800/50 rounded-full border border-slate-700/50 backdrop-blur-sm"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
            >
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-white hover:bg-white/10 transition-all duration-200 shadow-lg min-w-[140px]">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent className="bg-gray-900/95 backdrop-blur-md border border-white/10 shadow-xl">
                  {categories.map((category) => (
                    <SelectItem key={category.id} value={category.id} className="text-white hover:bg-white/10 focus:bg-white/10">
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <div className="w-px h-6 bg-white/10" />

              <Select value={selectedPriceRange} onValueChange={setSelectedPriceRange}>
                <SelectTrigger className="rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-white hover:bg-white/10 transition-all duration-200 shadow-lg min-w-[120px]">
                  <SelectValue placeholder="Price" />
                </SelectTrigger>
                <SelectContent className="bg-gray-900/95 backdrop-blur-md border border-white/10 shadow-xl">
                  {priceRanges.map((range) => (
                    <SelectItem key={range.id} value={range.id} className="text-white hover:bg-white/10 focus:bg-white/10">
                      {range.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              
              <div className="w-px h-6 bg-white/10" />
              
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-white hover:bg-white/10 transition-all duration-200 shadow-lg min-w-[140px]">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent className="bg-gray-900/95 backdrop-blur-md border border-white/10 shadow-xl">
                  <SelectItem value="newest" className="text-white hover:bg-white/10 focus:bg-white/10">Newest First</SelectItem>
                  <SelectItem value="popular" className="text-white hover:bg-white/10 focus:bg-white/10">Most Popular</SelectItem>
                  <SelectItem value="rating" className="text-white hover:bg-white/10 focus:bg-white/10">Highest Rated</SelectItem>
                  <SelectItem value="price_low" className="text-white hover:bg-white/10 focus:bg-white/10">Price: Low to High</SelectItem>
                  <SelectItem value="price_high" className="text-white hover:bg-white/10 focus:bg-white/10">Price: High to Low</SelectItem>
                </SelectContent>
              </Select>
            </motion.div>

            {/* Mobile Filters Button */}
            <Button 
              variant="outline" 
              className="rounded-full border-white/20 text-white bg-white/5 backdrop-blur-md hover:bg-white/10 transition-all duration-200 shadow-lg lg:hidden"
              onClick={() => setMobileFiltersOpen(true)}
            >
              <SlidersHorizontal className="w-4 h-4 mr-2" />
              Filters
            </Button>

            {/* View Toggle */}
            <div className="flex items-center bg-white/5 border border-white/10 rounded-full p-1 backdrop-blur-md shadow-lg">
              <Button
                variant={viewMode === "grid" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("grid")}
                className={`rounded-full transition-all duration-200 ${viewMode === "grid" ? 'bg-gradient-to-r from-violet-500 to-pink-500 text-white shadow-lg' : 'text-gray-400 hover:text-white hover:bg-white/10'}`}
              >
                <Grid className="w-4 h-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("list")}
                className={`rounded-full transition-all duration-200 ${viewMode === "list" ? 'bg-gradient-to-r from-violet-500 to-pink-500 text-white shadow-lg' : 'text-gray-400 hover:text-white hover:bg-white/10'}`}
              >
                <List className="w-4 h-4" />
              </Button>
            </div>

            {/* Clear Filters */}
            {hasActiveFilters && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
              >
                <Button 
                  variant="ghost" 
                  onClick={clearFilters}
                  className="text-violet-400 hover:text-violet-300 rounded-full transition-all duration-200 hover:bg-white/5"
                >
                  Clear All Filters
                </Button>
              </motion.div>
            )}
          </div>

          {/* Active Filters Display */}
          {hasActiveFilters && (
            <motion.div 
              className="flex flex-wrap justify-center gap-2"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {searchTerm && (
                <Badge className="bg-violet-500/20 text-violet-300 border-violet-500/30 rounded-full">
                  Search: "{searchTerm}"
                </Badge>
              )}
              {selectedCategory !== "all" && (
                <Badge className="bg-pink-500/20 text-pink-300 border-pink-500/30 rounded-full">
                  {categories.find(cat => cat.id === selectedCategory)?.name}
                </Badge>
              )}
              {selectedPriceRange !== "all" && (
                <Badge className="bg-violet-500/20 text-violet-300 border-violet-500/30 rounded-full">
                  {priceRanges.find(range => range.id === selectedPriceRange)?.name}
                </Badge>
              )}
            </motion.div>
          )}
        </motion.div>

        {/* Results Count */}
        <motion.div 
          className="mb-8 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <p className="text-gray-400 text-lg">
            {loading ? (
              <motion.span
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                Scanning the universe...
              </motion.span>
            ) : (
              `${filteredProducts.length} creative discoveries found`
            )}
          </p>
        </motion.div>

        {/* Products Grid */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {Array(12).fill(0).map((_, i) => (
                <motion.div 
                  key={i} 
                  className="bg-surface/50 rounded-3xl h-96 border border-white/10"
                  animate={{ opacity: [0.3, 0.7, 0.3] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.1 }}
                />
              ))}
            </div>
          ) : filteredProducts.length > 0 ? (
            <div className={viewMode === "grid" 
              ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
              : "space-y-6"
            }>
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 30, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ 
                    duration: 0.6, 
                    delay: index * 0.05,
                    type: "spring",
                    stiffness: 100
                  }}
                >
                  <ProductCard 
                    product={product} 
                    className={viewMode === "list" ? "flex flex-col md:flex-row items-start md:items-center p-4 rounded-xl border border-border bg-surface/50" : ""}
                  />
                </motion.div>
              ))}
            </div>
          ) : (
            <motion.div 
              className="text-center py-20"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
            >
              <motion.div
                className="w-32 h-32 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-full flex items-center justify-center mx-auto mb-8"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <Search className="w-12 h-12 text-gray-400" />
              </motion.div>
              <h3 className="text-3xl font-bold text-white mb-4">No discoveries in this dimension</h3>
              <p className="text-gray-400 mb-8 text-lg">Try adjusting your cosmic coordinates</p>
              {hasActiveFilters && (
                <Button 
                  onClick={clearFilters} 
                  className="bg-gradient-to-r from-violet-500 to-pink-500 text-white font-bold rounded-full px-8 py-3 shadow-lg hover:shadow-xl transition-all duration-200"
                >
                  Reset Navigation
                </Button>
              )}
            </motion.div>
          )}
        </motion.div>
      </div>

      {/* Mobile Filter Overlay */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 lg:hidden"
            onClick={() => setMobileFiltersOpen(false)}
          >
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute left-0 top-0 h-full w-80 bg-surface/95 backdrop-blur-xl border-r border-border text-white"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-white">Filter Options</h2>
                  <Button 
                    variant="ghost" 
                    size="icon"
                    onClick={() => setMobileFiltersOpen(false)}
                    className="text-gray-400 hover:text-white"
                  >
                    <X className="w-5 h-5" />
                  </Button>
                </div>
                
                <div className="space-y-6">
                  <div>
                    <h3 className="font-medium mb-3">Category</h3>
                    <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                      <SelectTrigger className="rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-white hover:bg-white/10 transition-all duration-200 shadow-lg">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-900/95 backdrop-blur-md border border-white/10 shadow-xl">
                        {categories.map((category) => (
                          <SelectItem key={category.id} value={category.id} className="text-white hover:bg-white/10 focus:bg-white/10">
                            {category.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <h3 className="font-medium mb-3">Price Range</h3>
                    <Select value={selectedPriceRange} onValueChange={setSelectedPriceRange}>
                      <SelectTrigger className="rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-white hover:bg-white/10 transition-all duration-200 shadow-lg">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-900/95 backdrop-blur-md border border-white/10 shadow-xl">
                        {priceRanges.map((range) => (
                          <SelectItem key={range.id} value={range.id} className="text-white hover:bg-white/10 focus:bg-white/10">
                            {range.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <h3 className="font-medium mb-3">Sort By</h3>
                    <Select value={sortBy} onValueChange={setSortBy}>
                      <SelectTrigger className="rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-white hover:bg-white/10 transition-all duration-200 shadow-lg">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-900/95 backdrop-blur-md border border-white/10 shadow-xl">
                        <SelectItem value="newest" className="text-white hover:bg-white/10 focus:bg-white/10">Newest</SelectItem>
                        <SelectItem value="popular" className="text-white hover:bg-white/10 focus:bg-white/10">Most Popular</SelectItem>
                        <SelectItem value="rating" className="text-white hover:bg-white/10 focus:bg-white/10">Highest Rated</SelectItem>
                        <SelectItem value="price_low" className="text-white hover:bg-white/10 focus:bg-white/10">Price: Low to High</SelectItem>
                        <SelectItem value="price_high" className="text-white hover:bg-white/10 focus:bg-white/10">Price: High to Low</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="pt-4 border-t border-border">
                                      <Button 
                    onClick={() => setMobileFiltersOpen(false)}
                    className="w-full bg-gradient-to-r from-violet-500 to-pink-500 text-white font-bold rounded-full shadow-lg hover:shadow-xl transition-all duration-200"
                  >
                    Apply Filters
                  </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
