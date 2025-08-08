// Mock product data
const mockProducts = [
  {
    id: 1,
    title: "Abstract Kinetic Wallpaper",
    description: "A stunning abstract wallpaper with dynamic kinetic elements",
    price: 12.99,
    rating: 4.8,
    is_featured: true,
    category: "wall_art",
    downloads_count: 1250,
    tags: ["abstract", "kinetic", "wallpaper", "modern"],
    preview_images: [
      "https://images.unsplash.com/photo-1617791160536-595a72402c6d?w=400&h=600&fit=crop&q=80"
    ],
    created_date: "2024-01-15"
  },
  {
    id: 2,
    title: "Minimalist Calendar Design",
    description: "Clean and modern calendar design for any year",
    price: 8.99,
    rating: 4.6,
    is_featured: true,
    category: "calendars",
    downloads_count: 890,
    tags: ["minimalist", "calendar", "clean", "modern"],
    preview_images: [
      "https://images.unsplash.com/photo-1574169208507-84376144848b?w=400&h=600&fit=crop&q=80"
    ],
    created_date: "2024-01-10"
  },
  {
    id: 3,
    title: "Digital Planner Template",
    description: "Comprehensive digital planner with customizable sections",
    price: 15.99,
    rating: 4.9,
    is_featured: true,
    category: "planners",
    downloads_count: 2100,
    tags: ["planner", "digital", "template", "productivity"],
    preview_images: [
      "https://images.unsplash.com/photo-1620121692029-d088224ddc74?w=400&h=600&fit=crop&q=80"
    ],
    created_date: "2024-01-08"
  },
  {
    id: 4,
    title: "Geometric Poster Collection",
    description: "Modern geometric poster designs for contemporary spaces",
    price: 19.99,
    rating: 4.7,
    is_featured: true,
    category: "posters",
    downloads_count: 1560,
    tags: ["geometric", "poster", "modern", "design"],
    preview_images: [
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=600&fit=crop&q=80"
    ],
    created_date: "2024-01-05"
  },
  {
    id: 5,
    title: "Creative Logo Templates",
    description: "Professional logo templates for businesses and brands",
    price: 24.99,
    rating: 4.5,
    is_featured: true,
    category: "templates",
    downloads_count: 980,
    tags: ["logo", "template", "business", "brand"],
    preview_images: [
      "https://images.unsplash.com/photo-1604079628040-94301bb21b91?w=400&h=600&fit=crop&q=80"
    ],
    created_date: "2024-01-03"
  },
  {
    id: 6,
    title: "Modern Business Cards",
    description: "Sleek business card designs for professionals",
    price: 9.99,
    rating: 4.4,
    is_featured: true,
    category: "templates",
    downloads_count: 750,
    tags: ["business", "cards", "professional", "modern"],
    preview_images: [
      "https://images.unsplash.com/photo-1617791160536-595a72402c6d?w=400&h=600&fit=crop&q=80"
    ],
    created_date: "2024-01-01"
  },
  {
    id: 7,
    title: "Social Media Templates",
    description: "Eye-catching social media templates for all platforms",
    price: 14.99,
    rating: 4.6,
    is_featured: true,
    category: "templates",
    downloads_count: 3200,
    tags: ["social", "media", "template", "marketing"],
    preview_images: [
      "https://images.unsplash.com/photo-1574169208507-84376144848b?w=400&h=600&fit=crop&q=80"
    ],
    created_date: "2023-12-28"
  },
  {
    id: 8,
    title: "Artistic Wall Art",
    description: "Beautiful artistic wall art pieces for home decoration",
    price: 29.99,
    rating: 4.8,
    is_featured: true,
    category: "wall_art",
    downloads_count: 890,
    tags: ["artistic", "wall", "art", "decoration"],
    preview_images: [
      "https://images.unsplash.com/photo-1620121692029-d088224ddc74?w=400&h=600&fit=crop&q=80"
    ],
    created_date: "2023-12-25"
  }
];

export class Product {
  static async filter(filters = {}, sortBy = "-created_date", limit = 10) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 100));
    
    let filteredProducts = [...mockProducts];
    
    // Apply filters
    if (filters.is_featured !== undefined) {
      filteredProducts = filteredProducts.filter(p => p.is_featured === filters.is_featured);
    }
    
    if (filters.category && filters.category !== "all") {
      filteredProducts = filteredProducts.filter(p => p.category === filters.category);
    }
    
    if (filters.price_min !== undefined) {
      filteredProducts = filteredProducts.filter(p => p.price >= filters.price_min);
    }
    
    if (filters.price_max !== undefined) {
      filteredProducts = filteredProducts.filter(p => p.price <= filters.price_max);
    }
    
    // Apply sorting
    if (sortBy === "-created_date") {
      filteredProducts.sort((a, b) => new Date(b.created_date) - new Date(a.created_date));
    } else if (sortBy === "created_date") {
      filteredProducts.sort((a, b) => new Date(a.created_date) - new Date(b.created_date));
    } else if (sortBy === "price") {
      filteredProducts.sort((a, b) => a.price - b.price);
    } else if (sortBy === "-price") {
      filteredProducts.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      filteredProducts.sort((a, b) => a.rating - b.rating);
    } else if (sortBy === "-rating") {
      filteredProducts.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === "-downloads_count") {
      filteredProducts.sort((a, b) => b.downloads_count - a.downloads_count);
    }
    
    // Apply limit
    if (limit) {
      filteredProducts = filteredProducts.slice(0, limit);
    }
    
    return filteredProducts;
  }
  
  static async getById(id) {
    await new Promise(resolve => setTimeout(resolve, 50));
    return mockProducts.find(p => p.id === parseInt(id)) || null;
  }
  
  static async search(query, limit = 10) {
    await new Promise(resolve => setTimeout(resolve, 100));
    
    const searchTerm = query.toLowerCase();
    const results = mockProducts.filter(p => 
      p.title.toLowerCase().includes(searchTerm) ||
      p.description?.toLowerCase().includes(searchTerm)
    );
    
    return results.slice(0, limit);
  }
}
