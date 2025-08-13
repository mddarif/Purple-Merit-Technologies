import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Plus, Edit, Trash2, MapPin, Clock, Fuel } from "lucide-react";

interface Route {
  id: string;
  routeName: string;
  distanceKm: number;
  trafficLevel: "low" | "medium" | "high";
  baseTimeMinutes: number;
}

const mockRoutes: Route[] = [
  {
    id: "1",
    routeName: "Central Business District",
    distanceKm: 15.5,
    trafficLevel: "high",
    baseTimeMinutes: 45
  },
  {
    id: "2",
    routeName: "Tech Park Area",
    distanceKm: 22.0,
    trafficLevel: "medium",
    baseTimeMinutes: 35
  },
  {
    id: "3",
    routeName: "Residential Zone A",
    distanceKm: 12.8,
    trafficLevel: "low",
    baseTimeMinutes: 25
  },
  {
    id: "4",
    routeName: "Industrial Area",
    distanceKm: 28.5,
    trafficLevel: "high",
    baseTimeMinutes: 55
  },
  {
    id: "5",
    routeName: "Suburban Mall Route",
    distanceKm: 18.0,
    trafficLevel: "medium",
    baseTimeMinutes: 40
  },
  {
    id: "6",
    routeName: "Airport Express",
    distanceKm: 35.0,
    trafficLevel: "low",
    baseTimeMinutes: 50
  }
];

export default function Routes() {
  const [routes, setRoutes] = useState<Route[]>(mockRoutes);
  const [editingRoute, setEditingRoute] = useState<Route | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const getTrafficBadge = (level: Route["trafficLevel"]) => {
    const variants = {
      low: "default",
      medium: "secondary",
      high: "destructive"
    } as const;

    const labels = {
      low: "Low Traffic",
      medium: "Medium Traffic",
      high: "High Traffic"
    };

    return <Badge variant={variants[level]}>{labels[level]}</Badge>;
  };

  const calculateFuelCost = (route: Route) => {
    const baseCost = route.distanceKm * 5; // ₹5/km base
    const surcharge = route.trafficLevel === "high" ? route.distanceKm * 2 : 0; // +₹2/km for high traffic
    return baseCost + surcharge;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission logic here
    setIsDialogOpen(false);
    setEditingRoute(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Route Management</h1>
          <p className="text-muted-foreground">
            Manage delivery routes, distances, and traffic conditions
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Route
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>
                {editingRoute ? "Edit Route" : "Add New Route"}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="routeName">Route Name</Label>
                <Input
                  id="routeName"
                  placeholder="Enter route name"
                  defaultValue={editingRoute?.routeName || ""}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="distance">Distance (km)</Label>
                <Input
                  id="distance"
                  type="number"
                  step="0.1"
                  min="0"
                  placeholder="0.0"
                  defaultValue={editingRoute?.distanceKm || ""}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="trafficLevel">Traffic Level</Label>
                <Select defaultValue={editingRoute?.trafficLevel || "medium"}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select traffic level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low Traffic</SelectItem>
                    <SelectItem value="medium">Medium Traffic</SelectItem>
                    <SelectItem value="high">High Traffic</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="baseTime">Base Time (minutes)</Label>
                <Input
                  id="baseTime"
                  type="number"
                  min="1"
                  placeholder="30"
                  defaultValue={editingRoute?.baseTimeMinutes || ""}
                />
              </div>

              <div className="flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit">
                  {editingRoute ? "Update" : "Add"} Route
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <MapPin className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Routes</p>
                <p className="text-2xl font-bold">{routes.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/10">
                <MapPin className="h-5 w-5 text-success" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Avg Distance</p>
                <p className="text-2xl font-bold">
                  {(routes.reduce((acc, r) => acc + r.distanceKm, 0) / routes.length).toFixed(1)} km
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-warning/10">
                <Clock className="h-5 w-5 text-warning" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Avg Time</p>
                <p className="text-2xl font-bold">
                  {Math.round(routes.reduce((acc, r) => acc + r.baseTimeMinutes, 0) / routes.length)} min
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-destructive/10">
                <Fuel className="h-5 w-5 text-destructive" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">High Traffic</p>
                <p className="text-2xl font-bold">
                  {routes.filter(r => r.trafficLevel === "high").length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Routes Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Routes</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Route Name</TableHead>
                <TableHead>Distance</TableHead>
                <TableHead>Traffic Level</TableHead>
                <TableHead>Base Time</TableHead>
                <TableHead>Fuel Cost</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {routes.map((route) => (
                <TableRow key={route.id}>
                  <TableCell className="font-medium">{route.routeName}</TableCell>
                  <TableCell>{route.distanceKm} km</TableCell>
                  <TableCell>{getTrafficBadge(route.trafficLevel)}</TableCell>
                  <TableCell>{route.baseTimeMinutes} min</TableCell>
                  <TableCell>₹{calculateFuelCost(route).toFixed(0)}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setEditingRoute(route);
                          setIsDialogOpen(true);
                        }}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}