import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { User } from "@/entities/User";
import { Product } from "@/entities/Product";
import { Purchase } from "@/entities/Purchase";
import { 
  User as UserIcon, 
  Settings, 
  Upload, 
  ShoppingBag, 
  Heart,
  BarChart3,
  DollarSign,
  Download,
  Star,
  Zap
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import ProductCard from "../components/shared/ProductCard";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [userProducts, setUserProducts] = useState([]);
  const [userPurchases, setUserPurchases] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const currentUser = await User.me();
      setUser(currentUser);

      if (currentUser.is_seller) {
        const products = await Product.filter({ seller_id: currentUser.id }, "-created_date");
        setUserProducts(products);
      }

      // Mock purchased products for display
      const purchases = await Purchase.filter({ buyer_id: currentUser.id }, "-created_date");
      if (purchases.length > 0) {
        const productIds = purchases.map(p => p.product_id);
        // This is a simplified approach. In a real scenario, you might need a more efficient way to fetch products.
        const allProducts = await Product.list();
        const purchasedProducts = allProducts.filter(p => productIds.includes(p.id));
        
        const purchasesWithProducts = purchases.map(purchase => ({
            ...purchase,
            product: purchasedProducts.find(p => p.id === purchase.product_id)
        }));
        setUserPurchases(purchasesWithProducts);
      }

    } catch (error) {
      console.error("Error loading dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  const becomeSeller = async () => {
    try {
      await User.updateMyUserData({ 
        is_seller: true,
        shop_name: user.display_name ? `${user.display_name}'s Shop` : "My Shop",
        shop_description: "Welcome to my creative corner on PrintVerse!",
        profile_image: user.profile_image || `https://api.dicebear.com/7.x/bottts/svg?seed=${user.email}`,
        cover_image: user.cover_image || 'https://images.unsplash.com/photo-1554189097-90d8360ae8df?w=800&q=80',
        location: user.location || 'The Digital Cosmos',
        display_name: user.display_name || user.full_name,
        bio: user.bio || 'A creator exploring the digital frontier.',
        social_links: user.social_links || {}
      });
      loadDashboardData();
    } catch (error) {
      console.error("Error becoming seller:", error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="animate-pulse space-y-8">
            <div className="h-10 bg-surface/50 rounded w-1/3"></div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="h-32 bg-surface/50 rounded-3xl"></div>
              <div className="h-32 bg-surface/50 rounded-3xl"></div>
              <div className="h-32 bg-surface/50 rounded-3xl"></div>
              <div className="h-32 bg-surface/50 rounded-3xl"></div>
            </div>
            <div className="h-12 bg-surface/50 rounded-full w-full"></div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="h-96 bg-surface/50 rounded-3xl"></div>
              <div className="h-96 bg-surface/50 rounded-3xl"></div>
              <div className="h-96 bg-surface/50 rounded-3xl"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        {/* Header */}
        <motion.div 
          className="mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-4xl sm:text-5xl font-black kinetic-gradient-text mb-2">
                Welcome, {user?.display_name || user?.full_name || "Creator"}
              </h1>
              <p className="text-lg text-gray-200 font-medium">
                {user?.is_seller ? "This is your command center. Let's create something amazing." : "Your personal collection of digital treasures."}
              </p>
            </div>
            
            {!user?.is_seller && (
              <Button
                onClick={becomeSeller}
                className="bg-gradient-to-r from-violet-500 to-pink-500 text-white font-bold rounded-full px-8 py-3 shadow-lg hover:shadow-xl transition-all duration-200"
              >
                <Zap className="w-5 h-5 mr-2" />
                Become a Seller
              </Button>
            )}
          </div>
        </motion.div>

        {/* Stats Cards */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, staggerChildren: 0.1 }}
        >
          {user?.is_seller ? (
            <>
              <StatCard icon={ShoppingBag} title="Total Products" value={userProducts.length} change="+2 this week" gradient="from-pink-500 to-orange-500" />
              <StatCard icon={BarChart3} title="Total Sales" value={user.total_sales || 0} change="+5 this week" gradient="from-green-400 to-blue-500" />
              <StatCard icon={Star} title="Shop Rating" value={user.rating || 5.0} change="Excellent" gradient="from-yellow-400 to-orange-500" />
              <StatCard icon={Heart} title="Followers" value={user.followers_count || 0} change="+12 this month" gradient="from-red-500 to-pink-500" />
            </>
          ) : (
            <>
              <StatCard icon={Download} title="Purchases" value={userPurchases.length} change="Total downloads" gradient="from-blue-400 to-purple-500" />
              <StatCard icon={Heart} title="Favorites" value={0} change="Saved items" gradient="from-red-500 to-pink-500" />
              <StatCard icon={DollarSign} title="Total Spent" value={`$${userPurchases.reduce((sum, p) => sum + (p.amount || 0), 0).toFixed(2)}`} change="This month" gradient="from-green-400 to-teal-500" />
              <StatCard icon={ShoppingBag} title="Available" value={userPurchases.length} change="Ready to download" gradient="from-sky-400 to-cyan-400" />
            </>
          )}
        </motion.div>

        {/* Content Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Tabs defaultValue={user?.is_seller ? "products" : "purchases"} className="w-full">
            <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 mb-8 bg-white/5 backdrop-blur-md p-2 rounded-full border border-white/10 shadow-lg">
              {user?.is_seller ? (
                <>
                  <TabTrigger value="products" icon={ShoppingBag}>My Products</TabTrigger>
                  <TabTrigger value="analytics" icon={BarChart3}>Analytics</TabTrigger>
                  <TabTrigger value="profile" icon={UserIcon}>Shop Profile</TabTrigger>
                  <TabTrigger value="settings" icon={Settings}>Settings</TabTrigger>
                </>
              ) : (
                <>
                  <TabTrigger value="purchases" icon={Download}>My Downloads</TabTrigger>
                  <TabTrigger value="favorites" icon={Heart}>Favorites</TabTrigger>
                  <TabTrigger value="profile" icon={UserIcon}>Profile</TabTrigger>
                  <TabTrigger value="settings" icon={Settings}>Settings</TabTrigger>
                </>
              )}
            </TabsList>

            {user?.is_seller ? (
              <>
                <TabsContent value="products" className="space-y-8">
                  <div className="flex flex-wrap justify-between items-center gap-4">
                    <h2 className="text-3xl font-bold text-white">My Products</h2>
                    <Button className="bg-gradient-to-r from-violet-500 to-pink-500 text-white font-bold rounded-full shadow-lg hover:shadow-xl transition-all duration-200">
                      <Upload className="w-4 h-4 mr-2" />
                      Upload New Product
                    </Button>
                  </div>
                  
                  {userProducts.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                      {userProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                      ))}
                    </div>
                  ) : (
                    <EmptyState 
                      icon={Upload} 
                      title="Your gallery is empty"
                      description="Start uploading your incredible designs to build your shop."
                      buttonText="Upload Your First Product"
                    />
                  )}
                </TabsContent>

                <TabsContent value="analytics">
                  <EmptyState icon={BarChart3} title="Analytics Coming Soon" description="We're building a powerful analytics dashboard to track your success." />
                </TabsContent>
              </>
            ) : (
              <>
                <TabsContent value="purchases" className="space-y-6">
                  <h2 className="text-3xl font-bold text-white">My Downloads</h2>
                  
                  {userPurchases.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                      {userPurchases.map((purchase) => 
                        purchase.product ? <ProductCard key={purchase.id} product={purchase.product} /> : null
                      )}
                    </div>
                  ) : (
                     <EmptyState 
                        icon={Download} 
                        title="No Downloads Yet"
                        description="Your creative journey starts now. Explore the universe and find your next inspiration."
                        buttonText="Browse Printables"
                      />
                  )}
                </TabsContent>

                <TabsContent value="favorites">
                   <EmptyState 
                      icon={Heart} 
                      title="No Favorites Yet"
                      description="Heart the designs you love to save them for later."
                    />
                </TabsContent>
              </>
            )}

            <TabsContent value="profile">
               <EmptyState icon={UserIcon} title="Profile Management Coming Soon" description="Soon you'll be able to customize your entire public profile from here." />
            </TabsContent>

            <TabsContent value="settings">
              <EmptyState icon={Settings} title="Settings Panel Coming Soon" description="Fine-tune your account and notification preferences here." />
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </div>
  );
}

const StatCard = ({ icon: Icon, title, value, change, gradient }) => (
  <motion.div 
    className={`relative p-6 rounded-3xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-md shadow-lg`}
    whileHover={{ y: -5, scale: 1.02 }}
    transition={{ type: 'spring', stiffness: 300 }}
  >
    <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${gradient}`} />
    <div className="flex items-center justify-between mb-2">
      <p className="text-sm font-medium text-gray-300">{title}</p>
      <Icon className="w-5 h-5 text-gray-400" />
    </div>
    <p className="text-3xl font-black text-white">{value}</p>
    <p className="text-xs text-gray-400">{change}</p>
  </motion.div>
);

const TabTrigger = ({ value, children, icon: Icon }) => (
  <TabsTrigger 
    value={value} 
    className="flex items-center gap-2 text-gray-300 data-[state=active]:text-white data-[state=active]:bg-gradient-to-r data-[state=active]:from-violet-500/20 data-[state=active]:to-pink-500/20 rounded-full transition-all duration-200"
  >
    <Icon className="w-4 h-4" />
    {children}
  </TabsTrigger>
);

const EmptyState = ({ icon: Icon, title, description, buttonText }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.5 }}
    className="text-center py-20 px-6 rounded-3xl bg-white/5 backdrop-blur-md border border-white/10 shadow-lg"
  >
    <div className="w-20 h-20 bg-gradient-to-br from-violet-500/20 to-pink-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
      <Icon className="w-10 h-10 text-violet-400" />
    </div>
    <h3 className="text-2xl font-bold text-white mb-2">{title}</h3>
    <p className="text-gray-200 mb-6 max-w-md mx-auto font-medium">{description}</p>
    {buttonText && (
      <Button className="bg-gradient-to-r from-violet-500 to-pink-500 text-white font-bold rounded-full shadow-lg hover:shadow-xl transition-all duration-200">
        {buttonText}
      </Button>
    )}
  </motion.div>
);