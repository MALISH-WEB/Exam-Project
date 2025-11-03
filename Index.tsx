import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Wheat, Package, TrendingUp, BarChart3 } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-primary rounded-2xl mb-6">
              <Wheat className="w-12 h-12 text-primary-foreground" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
              Golden Crop Distributors
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Comprehensive Inventory Management System for Wholesale Produce Distribution
            </p>
            <Button 
              size="lg" 
              onClick={() => navigate("/auth")}
              className="text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-all"
            >
              Get Started
            </Button>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            <div className="bg-card border-2 rounded-xl p-6 hover:shadow-lg transition-shadow">
              <Package className="w-10 h-10 text-primary mb-4" />
              <h3 className="text-lg font-semibold mb-2">Procurement Management</h3>
              <p className="text-sm text-muted-foreground">
                Track purchases from dealers and farms with detailed records
              </p>
            </div>

            <div className="bg-card border-2 rounded-xl p-6 hover:shadow-lg transition-shadow">
              <BarChart3 className="w-10 h-10 text-secondary mb-4" />
              <h3 className="text-lg font-semibold mb-2">Sales Tracking</h3>
              <p className="text-sm text-muted-foreground">
                Record sales and generate receipts for every transaction
              </p>
            </div>

            <div className="bg-card border-2 rounded-xl p-6 hover:shadow-lg transition-shadow">
              <TrendingUp className="w-10 h-10 text-accent mb-4" />
              <h3 className="text-lg font-semibold mb-2">Stock Management</h3>
              <p className="text-sm text-muted-foreground">
                Real-time inventory tracking across multiple branches
              </p>
            </div>

            <div className="bg-card border-2 rounded-xl p-6 hover:shadow-lg transition-shadow">
              <Wheat className="w-10 h-10 text-success mb-4" />
              <h3 className="text-lg font-semibold mb-2">Analytics Dashboard</h3>
              <p className="text-sm text-muted-foreground">
                Insights into sales trends, profit margins, and performance
              </p>
            </div>
          </div>

          {/* Product Info */}
          <div className="bg-card border-2 rounded-xl p-8 text-center">
            <h2 className="text-2xl font-bold mb-4">Our Produce</h2>
            <p className="text-muted-foreground mb-6">
              We specialize in high-quality cereals and grains
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {["Beans", "Grain Maize", "Cowpeas", "Groundnuts", "Rice", "Soybeans"].map((produce) => (
                <span key={produce} className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium">
                  {produce}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
