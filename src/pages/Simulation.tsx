import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { StatCard } from "@/components/ui/stat-card";
import { useToast } from "@/hooks/use-toast";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
  Cell
} from "recharts";
import {
  PlayCircle,
  Clock,
  DollarSign,
  TrendingUp,
  Fuel,
  AlertTriangle,
  CheckCircle
} from "lucide-react";

interface SimulationResult {
  totalProfit: number;
  efficiencyScore: number;
  onTimeDeliveries: number;
  lateDeliveries: number;
  totalFuelCost: number;
  orderBreakdown: Array<{
    orderId: string;
    driverId: string;
    value: number;
    penalty: number;
    bonus: number;
    netProfit: number;
    isOnTime: boolean;
  }>;
}

const mockSimulationResult: SimulationResult = {
  totalProfit: 48750,
  efficiencyScore: 92.3,
  onTimeDeliveries: 24,
  lateDeliveries: 2,
  totalFuelCost: 6800,
  orderBreakdown: [
    { orderId: "ORD001", driverId: "Raj Kumar", value: 1250, penalty: 0, bonus: 125, netProfit: 1180, isOnTime: true },
    { orderId: "ORD002", driverId: "Priya Sharma", value: 850, penalty: 0, bonus: 0, netProfit: 720, isOnTime: true },
    { orderId: "ORD003", driverId: "Amit Singh", value: 1450, penalty: 0, bonus: 145, netProfit: 1380, isOnTime: true },
    { orderId: "ORD004", driverId: "Sneha Patel", value: 950, penalty: 50, bonus: 0, netProfit: 750, isOnTime: false },
  ]
};

export default function Simulation() {
  const [isRunning, setIsRunning] = useState(false);
  const [result, setResult] = useState<SimulationResult | null>(null);
  const [formData, setFormData] = useState({
    numDrivers: "5",
    startTime: "09:00",
    maxHours: "8"
  });
  const { toast } = useToast();

  const runSimulation = async () => {
    if (!formData.numDrivers || !formData.startTime || !formData.maxHours) {
      toast({
        title: "Validation Error",
        description: "Please fill in all simulation parameters",
        variant: "destructive"
      });
      return;
    }

    setIsRunning(true);
    
    // Simulate API call
    setTimeout(() => {
      setResult(mockSimulationResult);
      setIsRunning(false);
      toast({
        title: "Simulation Complete",
        description: "Successfully optimized delivery routes and calculated KPIs",
      });
    }, 3000);
  };

  const deliveryData = result ? [
    { name: "On Time", value: result.onTimeDeliveries, color: "#22c55e" },
    { name: "Late", value: result.lateDeliveries, color: "#ef4444" }
  ] : [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Delivery Simulation</h1>
        <p className="text-muted-foreground">
          Optimize delivery routes and calculate performance KPIs
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Simulation Form */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PlayCircle className="h-5 w-5" />
              Simulation Parameters
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="numDrivers">Number of Available Drivers</Label>
              <Select
                value={formData.numDrivers}
                onValueChange={(value) => setFormData({ ...formData, numDrivers: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select drivers" />
                </SelectTrigger>
                <SelectContent>
                  {[1,2,3,4,5,6,7,8].map(num => (
                    <SelectItem key={num} value={num.toString()}>{num} drivers</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="startTime">Route Start Time</Label>
              <Input
                id="startTime"
                type="time"
                value={formData.startTime}
                onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="maxHours">Max Hours per Driver</Label>
              <Input
                id="maxHours"
                type="number"
                min="1"
                max="12"
                step="0.5"
                value={formData.maxHours}
                onChange={(e) => setFormData({ ...formData, maxHours: e.target.value })}
              />
            </div>

            <Button 
              onClick={runSimulation} 
              disabled={isRunning}
              className="w-full"
            >
              {isRunning ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Running Simulation...
                </>
              ) : (
                <>
                  <PlayCircle className="h-4 w-4 mr-2" />
                  Run Simulation
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Results Overview */}
        <div className="lg:col-span-2 space-y-6">
          {result ? (
            <>
              {/* KPI Cards */}
              <div className="grid gap-4 md:grid-cols-2">
                <StatCard
                  title="Total Profit"
                  value={`₹${result.totalProfit.toLocaleString()}`}
                  icon={DollarSign}
                />
                <StatCard
                  title="Efficiency Score"
                  value={`${result.efficiencyScore}%`}
                  icon={TrendingUp}
                />
                <StatCard
                  title="On-Time Rate"
                  value={`${Math.round((result.onTimeDeliveries / (result.onTimeDeliveries + result.lateDeliveries)) * 100)}%`}
                  icon={Clock}
                />
                <StatCard
                  title="Fuel Cost"
                  value={`₹${result.totalFuelCost.toLocaleString()}`}
                  icon={Fuel}
                />
              </div>

              {/* Delivery Performance Chart */}
              <Card>
                <CardHeader>
                  <CardTitle>Delivery Performance</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={200}>
                    <PieChart>
                      <Pie
                        data={deliveryData}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        dataKey="value"
                        label={({ name, value }) => `${name}: ${value}`}
                      >
                        {deliveryData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </>
          ) : (
            <Card>
              <CardContent className="p-12 text-center">
                <PlayCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No Simulation Results</h3>
                <p className="text-muted-foreground">
                  Configure simulation parameters and click "Run Simulation" to see results
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Detailed Results */}
      {result && (
        <Card>
          <CardHeader>
            <CardTitle>Order Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {result.orderBreakdown.map((order, index) => (
                <div key={order.orderId} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      {order.isOnTime ? (
                        <CheckCircle className="h-5 w-5 text-success" />
                      ) : (
                        <AlertTriangle className="h-5 w-5 text-destructive" />
                      )}
                      <span className="font-medium">{order.orderId}</span>
                    </div>
                    <Badge variant="outline">{order.driverId}</Badge>
                  </div>
                  <div className="flex items-center gap-6 text-sm">
                    <div>Value: ₹{order.value}</div>
                    {order.bonus > 0 && <div className="text-success">Bonus: +₹{order.bonus}</div>}
                    {order.penalty > 0 && <div className="text-destructive">Penalty: -₹{order.penalty}</div>}
                    <div className="font-medium">Net: ₹{order.netProfit}</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}