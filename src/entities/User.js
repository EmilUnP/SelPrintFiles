// Mock user data
const mockUser = {
  id: 1,
  name: "Alex Johnson",
  email: "alex@example.com",
  avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
  joinDate: "2023-06-15",
  totalPurchases: 47,
  totalSpent: 1247.50,
  favoriteCategories: ["wall_art", "templates", "planners"],
  recentActivity: [
    {
      id: 1,
      type: "purchase",
      product: "Abstract Kinetic Wallpaper",
      date: "2024-01-15",
      amount: 12.99
    },
    {
      id: 2,
      type: "download",
      product: "Minimalist Calendar Design",
      date: "2024-01-14",
      amount: 0
    },
    {
      id: 3,
      type: "purchase",
      product: "Digital Planner Template",
      date: "2024-01-12",
      amount: 15.99
    }
  ]
};

export class User {
  static async getCurrentUser() {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 100));
    return mockUser;
  }
  
  static async getStats() {
    await new Promise(resolve => setTimeout(resolve, 50));
    return {
      totalPurchases: mockUser.totalPurchases,
      totalSpent: mockUser.totalSpent,
      averageRating: 4.7,
      downloadsThisMonth: 12,
      savingsThisMonth: 45.20
    };
  }
  
  static async getRecentActivity(limit = 5) {
    await new Promise(resolve => setTimeout(resolve, 50));
    return mockUser.recentActivity.slice(0, limit);
  }
}
