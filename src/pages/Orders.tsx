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
import { Plus, Edit, Trash2, Package, DollarSign, Clock, AlertTriangle } from "lucide-react";

interface Order {
  id: string;
  orderNumber: string;
  valueRs: number;
  routeName: string;
  driverName?: string;
  status: "pending" | "assigned" | "in_transit" | "delivered" | "late";
  createdAt: string;
  deliveryTime?: string;
}

const mockOrders: Order[] = [
  {
    id: "1",
    orderNumber: "ORD001",
    valueRs: 1250.00,
    routeName: "Central Business District",
    driverName: "Raj Kumar",
    status: "delivered",
    createdAt: "2024-01-15",
    deliveryTime: "2024-01-15 14:30"
  },
  {
    id: "2",
    orderNumber: "ORD002",
    valueRs: 850.00,
    routeName: "Tech Park Area",
    driverName: "Priya Sharma",
    status: "in_transit",
    createdAt: "2024-01-15"
  },
  {
    id: "3",
    orderNumber: "ORD003",
    valueRs: 1450.00,
    routeName: "Residential Zone A",
    status: "pending",
    createdAt: "2024-01-15"
  },
  {
    id: "4",
    orderNumber: "ORD004",
    valueRs: 950.00,
    routeName: "Industrial Area",
    driverName: "Sneha Patel",
    status: "late",
    createdAt: "2024-01-14",
    deliveryTime: "2024-01-15 16:45"
  },
  {
    id: "5",
    orderNumber: "ORD005",
    valueRs: 750.00,
    routeName: "Suburban Mall Route",
    status: "assigned",
    driverName: "Rohit Gupta",
    createdAt: "2024-01-15"
  },
  {
    id: "6",
    orderNumber: "ORD006",
    valueRs: 1650.00,
    routeName: "Airport Express",
    status: "pending",
    createdAt: "2024-01-15"
  }
];

export default function Orders() {
  const [orders, setOrders] = useState<Order[]>(mockOrders);
  const [editingOrder, setEditingOrder] = useState<Order | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const getStatusBadge = (status: Order["status"]) => {
    const variants = {
      pending: "outline",
      assigned: "secondary",
      in_transit: "default",
      delivered: "default",
      late: "destructive"
    } as const;

    const labels = {
      pending: "Pending",
      assigned: "Assigned",
      in_transit: "In Transit",
      delivered: "Delivered",
      late: "Late"
    };

    const colors = {
      pending: "text-yellow-600",
      assigned: "text-blue-600",
      in_transit: "text-purple-600", 
      delivered: "text-green-600",
      late: "text-red-600"
    };

    return (
      <Badge variant={variants[status]} className={colors[status]}>
        {labels[status]}
      </Badge>
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission logic here
    setIsDialogOpen(false);
    setEditingOrder(null);
  };

  const totalValue = orders.reduce((sum, order) => sum + order.valueRs, 0);
  const deliveredCount = orders.filter(o => o.status === "delivered").length;
  const pendingCount = orders.filter(o => o.status === "pending").length;
  const lateCount = orders.filter(o => o.status === "late").length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Order Management</h1>
          <p className="text-muted-foreground">
            Track and manage delivery orders and their status
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Order
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>
                {editingOrder ? "Edit Order" : "Add New Order"}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="orderNumber">Order Number</Label>
                <Input
                  id="orderNumber"
                  placeholder="ORD001"
                  defaultValue={editingOrder?.orderNumber || ""}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="value">Order Value (₹)</Label>
                <Input
                  id="value"
                  type="number"
                  step="0.01"
                  min="0"
                  placeholder="1000.00"
                  defaultValue={editingOrder?.valueRs || ""}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="route">Route</Label>
                <Select defaultValue={editingOrder?.routeName || ""}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select route" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Central Business District">Central Business District</SelectItem>
                    <SelectItem value="Tech Park Area">Tech Park Area</SelectItem>
                    <SelectItem value="Residential Zone A">Residential Zone A</SelectItem>
                    <SelectItem value="Industrial Area">Industrial Area</SelectItem>
                    <SelectItem value="Suburban Mall Route">Suburban Mall Route</SelectItem>
                    <SelectItem value="Airport Express">Airport Express</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <Select defaultValue={editingOrder?.status || "pending"}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="assigned">Assigned</SelectItem>
                    <SelectItem value="in_transit">In Transit</SelectItem>
                    <SelectItem value="delivered">Delivered</SelectItem>
                    <SelectItem value="late">Late</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit">
                  {editingOrder ? "Update" : "Add"} Order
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
                <Package className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Orders</p>
                <p className="text-2xl font-bold">{orders.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/10">
                <DollarSign className="h-5 w-5 text-success" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Value</p>
                <p className="text-2xl font-bold">₹{totalValue.toLocaleString()}</p>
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
                <p className="text-sm text-muted-foreground">Pending</p>
                <p className="text-2xl font-bold">{pendingCount}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-destructive/10">
                <AlertTriangle className="h-5 w-5 text-destructive" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Late Orders</p>
                <p className="text-2xl font-bold">{lateCount}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Orders Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Orders</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order #</TableHead>
                <TableHead>Value</TableHead>
                <TableHead>Route</TableHead>
                <TableHead>Driver</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Created</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">{order.orderNumber}</TableCell>
                  <TableCell>₹{order.valueRs.toLocaleString()}</TableCell>
                  <TableCell>{order.routeName}</TableCell>
                  <TableCell>{order.driverName || "Unassigned"}</TableCell>
                  <TableCell>{getStatusBadge(order.status)}</TableCell>
                  <TableCell>{new Date(order.createdAt).toLocaleDateString()}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setEditingOrder(order);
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