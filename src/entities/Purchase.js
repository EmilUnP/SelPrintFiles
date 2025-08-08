// Mock purchase data
const mockPurchases = [
  {
    id: 1,
    productId: 1,
    productName: "Abstract Kinetic Wallpaper",
    amount: 12.99,
    date: "2024-01-15",
    status: "completed",
    downloadUrl: "#"
  },
  {
    id: 2,
    productId: 3,
    productName: "Digital Planner Template",
    amount: 15.99,
    date: "2024-01-12",
    status: "completed",
    downloadUrl: "#"
  },
  {
    id: 3,
    productId: 4,
    productName: "Geometric Poster Collection",
    amount: 19.99,
    date: "2024-01-10",
    status: "completed",
    downloadUrl: "#"
  },
  {
    id: 4,
    productId: 2,
    productName: "Minimalist Calendar Design",
    amount: 8.99,
    date: "2024-01-08",
    status: "completed",
    downloadUrl: "#"
  },
  {
    id: 5,
    productId: 5,
    productName: "Creative Logo Templates",
    amount: 24.99,
    date: "2024-01-05",
    status: "completed",
    downloadUrl: "#"
  }
];

export class Purchase {
  static async getHistory(limit = 10) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 100));
    return mockPurchases.slice(0, limit);
  }
  
  static async getAnalytics() {
    await new Promise(resolve => setTimeout(resolve, 50));
    
    const totalSpent = mockPurchases.reduce((sum, p) => sum + p.amount, 0);
    const thisMonth = mockPurchases.filter(p => {
      const purchaseDate = new Date(p.date);
      const now = new Date();
      return purchaseDate.getMonth() === now.getMonth() && 
             purchaseDate.getFullYear() === now.getFullYear();
    });
    
    return {
      totalPurchases: mockPurchases.length,
      totalSpent: totalSpent,
      thisMonth: thisMonth.length,
      thisMonthSpent: thisMonth.reduce((sum, p) => sum + p.amount, 0),
      averageOrderValue: totalSpent / mockPurchases.length
    };
  }
  
  static async getById(id) {
    await new Promise(resolve => setTimeout(resolve, 50));
    return mockPurchases.find(p => p.id === parseInt(id)) || null;
  }
}
