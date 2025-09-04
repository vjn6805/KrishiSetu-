import { StatCard } from "@/components/ui/stat-card";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Wheat, 
  IndianRupee, 
  TrendingUp, 
  AlertTriangle,
  Thermometer,
  Droplets,
  Package
} from "lucide-react";

export function DashboardOverview() {
  const stats = [
    {
      title: "Total Crops Stored",
      value: "2,450",
      subtitle: "kg",
      icon: <Package className="h-5 w-5" />,
      trend: "up" as const,
      trendValue: "12% from last month"
    },
    {
      title: "Monthly Revenue",
      value: "₹45,600",
      icon: <IndianRupee className="h-5 w-5" />,
      trend: "up" as const,
      trendValue: "8% increase"
    },
    {
      title: "Active Listings",
      value: "8",
      icon: <Wheat className="h-5 w-5" />,
      trend: "neutral" as const,
      trendValue: "No change"
    },
    {
      title: "Credit Score",
      value: "785",
      subtitle: "/900",
      icon: <TrendingUp className="h-5 w-5" />,
      trend: "up" as const,
      trendValue: "15 points up"
    }
  ];

  const storageConditions = [
    { name: "Warehouse A", temp: "24°C", humidity: "45%", status: "optimal" },
    { name: "Warehouse B", temp: "26°C", humidity: "52%", status: "warning" },
    { name: "Cold Storage", temp: "4°C", humidity: "65%", status: "optimal" }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Welcome back, Ramlal!</h2>
        <p className="text-muted-foreground">Here's what's happening with your farm today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6 shadow-soft">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-foreground">Storage Conditions</h3>
            <Button variant="outline" size="sm">View All</Button>
          </div>
          
          <div className="space-y-4">
            {storageConditions.map((storage, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted">
                <div className="flex items-center space-x-3">
                  <div className={`h-3 w-3 rounded-full ${
                    storage.status === 'optimal' ? 'bg-success' : 'bg-warning'
                  }`}></div>
                  <span className="font-medium text-foreground">{storage.name}</span>
                </div>
                
                <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                  <div className="flex items-center space-x-1">
                    <Thermometer className="h-4 w-4" />
                    <span>{storage.temp}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Droplets className="h-4 w-4" />
                    <span>{storage.humidity}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6 shadow-soft">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-foreground">Recent Alerts</h3>
            <Button variant="outline" size="sm">View All</Button>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-start space-x-3 p-3 rounded-lg bg-warning/10 border border-warning/20">
              <AlertTriangle className="h-5 w-5 text-warning mt-0.5" />
              <div>
                <p className="font-medium text-foreground">Humidity Alert</p>
                <p className="text-sm text-muted-foreground">Warehouse B humidity above optimal range</p>
                <p className="text-xs text-muted-foreground mt-1">2 hours ago</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3 p-3 rounded-lg bg-accent/10 border border-accent/20">
              <TrendingUp className="h-5 w-5 text-accent mt-0.5" />
              <div>
                <p className="font-medium text-foreground">Price Alert</p>
                <p className="text-sm text-muted-foreground">Wheat prices increased by 5% in nearby market</p>
                <p className="text-xs text-muted-foreground mt-1">6 hours ago</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}