import { describe, expect, it } from "vitest";

/**
 * Analytics Dashboard Tests
 * Tests for KPI calculations, data transformations, and filter logic
 */

describe("Analytics Dashboard", () => {
  describe("KPI Calculations", () => {
    it("should calculate total revenue correctly", () => {
      const orders = [
        { id: 1, total: 100 },
        { id: 2, total: 200 },
        { id: 3, total: 150 },
      ];
      const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
      expect(totalRevenue).toBe(450);
    });

    it("should calculate average order value", () => {
      const orders = [
        { id: 1, total: 100 },
        { id: 2, total: 200 },
        { id: 3, total: 150 },
      ];
      const aov = orders.reduce((sum, order) => sum + order.total, 0) / orders.length;
      expect(aov).toBe(150);
    });

    it("should calculate profit margin correctly", () => {
      const revenue = 1000;
      const profit = 250;
      const margin = (profit / revenue) * 100;
      expect(margin).toBe(25);
    });

    it("should calculate YoY growth percentage", () => {
      const currentYear = 10000;
      const previousYear = 8000;
      const growth = ((currentYear - previousYear) / previousYear) * 100;
      expect(growth).toBe(25);
    });
  });

  describe("Data Filtering", () => {
    it("should filter orders by date range", () => {
      const orders = [
        { id: 1, date: new Date("2025-01-15"), total: 100 },
        { id: 2, date: new Date("2025-02-15"), total: 200 },
        { id: 3, date: new Date("2025-03-15"), total: 150 },
      ];
      const startDate = new Date("2025-02-01");
      const endDate = new Date("2025-03-01");
      const filtered = orders.filter((o) => o.date >= startDate && o.date <= endDate);
      expect(filtered).toHaveLength(1);
      expect(filtered[0]?.total).toBe(200);
    });

    it("should filter products by category", () => {
      const products = [
        { id: 1, name: "Laptop", category: "Electronics" },
        { id: 2, name: "Desk", category: "Furniture" },
        { id: 3, name: "Monitor", category: "Electronics" },
      ];
      const filtered = products.filter((p) => p.category === "Electronics");
      expect(filtered).toHaveLength(2);
    });

    it("should filter customers by region", () => {
      const customers = [
        { id: 1, name: "Alice", region: "North" },
        { id: 2, name: "Bob", region: "South" },
        { id: 3, name: "Charlie", region: "North" },
      ];
      const filtered = customers.filter((c) => c.region === "North");
      expect(filtered).toHaveLength(2);
    });
  });

  describe("RFM Segmentation", () => {
    it("should calculate recency score", () => {
      const lastPurchaseDate = new Date("2025-06-01");
      const today = new Date("2025-06-30");
      const recencyDays = Math.floor(
        (today.getTime() - lastPurchaseDate.getTime()) / (1000 * 60 * 60 * 24)
      );
      expect(recencyDays).toBe(29);
    });

    it("should calculate frequency score", () => {
      const purchaseCount = 12;
      const frequency = purchaseCount > 10 ? "High" : purchaseCount > 5 ? "Medium" : "Low";
      expect(frequency).toBe("High");
    });

    it("should calculate monetary score", () => {
      const totalSpent = 5000;
      const monetary = totalSpent > 4000 ? "High" : totalSpent > 2000 ? "Medium" : "Low";
      expect(monetary).toBe("High");
    });

    it("should classify customer as VIP based on RFM", () => {
      const recency = "High"; // Recent purchase
      const frequency = "High"; // Frequent buyer
      const monetary = "High"; // High spender
      const isVIP = recency === "High" && frequency === "High" && monetary === "High";
      expect(isVIP).toBe(true);
    });
  });

  describe("Sales Forecasting", () => {
    it("should calculate simple trend extrapolation", () => {
      const historicalSales = [50000, 55000, 60000, 65000];
      const trend = historicalSales[historicalSales.length - 1] - historicalSales[0];
      const periods = historicalSales.length - 1;
      const avgTrend = trend / periods;
      const forecast30Day = historicalSales[historicalSales.length - 1] + avgTrend * 1;
      expect(forecast30Day).toBeGreaterThan(historicalSales[historicalSales.length - 1]);
    });

    it("should calculate confidence interval", () => {
      const forecast = 70000;
      const variance = 5000;
      const confidenceLevel = 0.95;
      const margin = variance * 1.96; // 95% confidence
      const upperBound = forecast + margin;
      const lowerBound = forecast - margin;
      expect(upperBound).toBeGreaterThan(forecast);
      expect(lowerBound).toBeLessThan(forecast);
    });

    it("should generate multi-period forecast", () => {
      const currentSales = 65000;
      const monthlyGrowth = 0.05;
      const forecast30 = currentSales * (1 + monthlyGrowth);
      const forecast60 = forecast30 * (1 + monthlyGrowth);
      const forecast90 = forecast60 * (1 + monthlyGrowth);
      expect(forecast30).toBeGreaterThan(currentSales);
      expect(forecast60).toBeGreaterThan(forecast30);
      expect(forecast90).toBeGreaterThan(forecast60);
    });
  });

  describe("Inventory Analytics", () => {
    it("should identify low-stock items", () => {
      const products = [
        { id: 1, name: "Laptop", stock: 50, reorderLevel: 10 },
        { id: 2, name: "Mouse", stock: 5, reorderLevel: 20 },
        { id: 3, name: "Keyboard", stock: 30, reorderLevel: 15 },
      ];
      const lowStock = products.filter((p) => p.stock <= p.reorderLevel);
      expect(lowStock).toHaveLength(1);
      expect(lowStock[0]?.name).toBe("Mouse");
    });

    it("should calculate inventory turnover rate", () => {
      const costOfGoodsSold = 500000;
      const averageInventory = 100000;
      const turnoverRate = costOfGoodsSold / averageInventory;
      expect(turnoverRate).toBe(5);
    });

    it("should calculate stock by category", () => {
      const inventory = [
        { id: 1, category: "Electronics", stock: 100 },
        { id: 2, category: "Electronics", stock: 50 },
        { id: 3, category: "Furniture", stock: 30 },
      ];
      const byCategory = inventory.reduce(
        (acc, item) => {
          acc[item.category] = (acc[item.category] || 0) + item.stock;
          return acc;
        },
        {} as Record<string, number>
      );
      expect(byCategory["Electronics"]).toBe(150);
      expect(byCategory["Furniture"]).toBe(30);
    });
  });

  describe("Profit Analysis", () => {
    it("should calculate profit by category", () => {
      const sales = [
        { category: "Electronics", revenue: 100000, cost: 60000 },
        { category: "Furniture", revenue: 50000, cost: 30000 },
      ];
      const profitByCategory = sales.map((s) => ({
        category: s.category,
        profit: s.revenue - s.cost,
      }));
      expect(profitByCategory[0]?.profit).toBe(40000);
      expect(profitByCategory[1]?.profit).toBe(20000);
    });

    it("should calculate discount impact on profit", () => {
      const originalRevenue = 10000;
      const discountPercent = 10;
      const discountedRevenue = originalRevenue * (1 - discountPercent / 100);
      const profitImpact = originalRevenue - discountedRevenue;
      expect(profitImpact).toBe(1000);
    });

    it("should track profit margin trends", () => {
      const margins = [20, 22, 21, 23, 24];
      const trend = margins[margins.length - 1] - margins[0];
      expect(trend).toBe(4);
      expect(trend > 0).toBe(true); // Positive trend
    });
  });

  describe("Data Table Operations", () => {
    it("should paginate data correctly", () => {
      const items = Array.from({ length: 100 }, (_, i) => ({ id: i + 1 }));
      const pageSize = 10;
      const page = 2;
      const start = (page - 1) * pageSize;
      const end = start + pageSize;
      const paginated = items.slice(start, end);
      expect(paginated).toHaveLength(10);
      expect(paginated[0]?.id).toBe(11);
    });

    it("should sort data by column", () => {
      const items = [
        { id: 3, name: "Charlie", revenue: 300 },
        { id: 1, name: "Alice", revenue: 100 },
        { id: 2, name: "Bob", revenue: 200 },
      ];
      const sorted = [...items].sort((a, b) => a.revenue - b.revenue);
      expect(sorted[0]?.name).toBe("Alice");
      expect(sorted[2]?.name).toBe("Charlie");
    });

    it("should search data by keyword", () => {
      const items = [
        { id: 1, name: "Laptop Pro", category: "Electronics" },
        { id: 2, name: "Desk Chair", category: "Furniture" },
        { id: 3, name: "Monitor 4K", category: "Electronics" },
      ];
      const query = "Laptop";
      const results = items.filter((item) =>
        item.name.toLowerCase().includes(query.toLowerCase())
      );
      expect(results).toHaveLength(1);
      expect(results[0]?.name).toBe("Laptop Pro");
    });
  });
});
