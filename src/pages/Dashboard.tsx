import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatCard } from "@/components/ui/stat-card";
import { Button } from "@/components/ui/button";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  LineChart,
  Line
} from "recharts";
import {
  DollarSign,
  TrendingUp,
  Clock,
  Fuel,
  Truck,
  Package,
  Users,
  PlayCircle
} from "lucide-react";
import { Link } from "react-router-dom";

// Mock data for dashboard
const kpiData = {
  totalProfit: 45250,
  efficiencyScore: 87.5,
  onTimeDeliveries: 156,
  totalDeliveries: 178,
  fuelCost: 8450,
  activeDrivers: 12,
  pendingOrders: 24
};

const deliveryData = [
  { name: "Mon", onTime: 28, late: 4 },
  { name: "Tue", onTime: 32, late: 2 },
  { name: "Wed", onTime: 25, late: 6 },
  { name: "Thu", onTime: 29, late: 3 },
  { name: "Fri", onTime: 35, late: 1 },
  { name: "Sat", onTime: 22, late: 5 },
  { name: "Sun", onTime: 18, late: 3 }
];

const fuelBreakdown = [
  { name: "Base Cost", value: 5200, color: "#22c55e" },
  { name: "Traffic Surcharge", value: 2150, color: "#f59e0b" },
  { name: "Route Premium", value: 1100, color: "#ef4444" }
];

const profitTrend = [
  { month: "Jan", profit: 38500 },
  { month: "Feb", profit: 42300 },
  { month: "Mar", profit: 39800 },
  { month: "Apr", profit: 45250 },
  { month: "May", profit: 48900 },
  { month: "Jun", profit: 45250 }
];

export default function Dashboard() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate data loading
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-6">
                <div className="h-16 bg-muted rounded"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Operations Dashboard</h1>
          <p className="text-muted-foreground">
            Real-time logistics performance and KPI monitoring
          </p>
        </div>
        <Link to="/simulation">
          <Button className="gap-2">
            <PlayCircle className="h-4 w-4" />
            Run New Simulation
          </Button>
        </Link>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Profit"
          value={`₹${kpiData.totalProfit.toLocaleString()}`}
          change={{ value: 12.5, type: "increase" }}
          icon={DollarSign}
        />
        <StatCard
          title="Efficiency Score"
          value={`${kpiData.efficiencyScore}%`}
          change={{ value: 3.2, type: "increase" }}
          icon={TrendingUp}
        />
        <StatCard
          title="On-Time Rate"
          value={`${Math.round((kpiData.onTimeDeliveries / kpiData.totalDeliveries) * 100)}%`}
          change={{ value: 5.1, type: "increase" }}
          icon={Clock}
        />
        <StatCard
          title="Fuel Cost"
          value={`₹${kpiData.fuelCost.toLocaleString()}`}
          change={{ value: 2.3, type: "decrease" }}
          icon={Fuel}
        />
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Users className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Active Drivers</p>
                <p className="text-2xl font-bold">{kpiData.activeDrivers}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-warning/10">
                <Package className="h-5 w-5 text-warning" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Pending Orders</p>
                <p className="text-2xl font-bold">{kpiData.pendingOrders}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/10">
                <Truck className="h-5 w-5 text-success" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Deliveries</p>
                <p className="text-2xl font-bold">{kpiData.totalDeliveries}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Delivery Performance Chart */}
        <Card>
          <CardHeader>
            <CardTitle>On-time vs Late Deliveries</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={deliveryData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="onTime" fill="hsl(var(--success))" name="On Time" />
                <Bar dataKey="late" fill="hsl(var(--destructive))" name="Late" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Fuel Cost Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>Fuel Cost Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={fuelBreakdown}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {fuelBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `₹${value.toLocaleString()}`} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Profit Trend */}
      <Card>
        <CardHeader>
          <CardTitle>Profit Trend (Last 6 Months)</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={profitTrend}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value) => `₹${value.toLocaleString()}`} />
              <Line 
                type="monotone" 
                dataKey="profit" 
                stroke="hsl(var(--primary))" 
                strokeWidth={3}
                dot={{ fill: "hsl(var(--primary))", strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}