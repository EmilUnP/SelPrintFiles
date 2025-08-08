import React from 'react';
import HeroSection from '@/components/home/HeroSection';
import CategoryGrid from '@/components/home/CategoryGrid';
import FeaturedProducts from '@/components/home/FeaturedProducts';
import CreatorStream from '@/components/home/CreatorStream';

const Home = () => {
  return (
    <div className="relative">
      <HeroSection />
      <CategoryGrid />
      <FeaturedProducts />
      <CreatorStream />
    </div>
  );
};

export default Home;