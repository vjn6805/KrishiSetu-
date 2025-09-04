import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Thermometer, 
  Droplets, 
  Wind, 
  AlertCircle,
  TrendingUp,
  Package
} from "lucide-react";

interface StorageData {
  id: string;
  name: string;
  cropType: string;
  quantity: number;
  capacity: number;
  temperature: number;
  humidity: number;
  airflow: number;
  status: "optimal" | "warning" | "critical";
  lastUpdated: string;
}

const storageUnits: StorageData[] = [
  {
    id: "WH001",
    name: "Main Warehouse",
    cropType: "Wheat",
    quantity: 1200,
    capacity: 1500,
    temperature: 24,
    humidity: 45,
    airflow: 85,
    status: "optimal",
    lastUpdated: "2 minutes ago"
  },
  {
    id: "WH002", 
    name: "Secondary Storage",
    cropType: "Rice",
    quantity: 800,
    capacity: 1000,
    temperature: 26,
    humidity: 52,
    airflow: 78,
    status: "warning",
    lastUpdated: "5 minutes ago"
  },
  {
    id: "CS001",
    name: "Cold Storage Unit",
    cropType: "Vegetables",
    quantity: 300,
    capacity: 500,
    temperature: 4,
    humidity: 65,
    airflow: 92,
    status: "optimal",
    lastUpdated: "1 minute ago"
  }
];

export function StorageMonitor() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "optimal": return "bg-success text-success-foreground";
      case "warning": return "bg-warning text-warning-foreground";
      case "critical": return "bg-destructive text-destructive-foreground";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Storage Monitoring</h2>
          <p className="text-muted-foreground">Real-time IoT monitoring of your crop storage facilities</p>
        </div>
        <Button>
          <TrendingUp className="mr-2 h-4 w-4" />
          View Analytics
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {storageUnits.map((storage) => (
          <Card key={storage.id} className="p-6 shadow-soft">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-semibold text-foreground flex items-center">
                  <Package className="mr-2 h-4 w-4" />
                  {storage.name}
                </h3>
                <p className="text-sm text-muted-foreground">{storage.id}</p>
              </div>
              <Badge className={getStatusColor(storage.status)}>
                {storage.status}
              </Badge>
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-muted-foreground">Capacity</span>
                  <span className="font-medium">{storage.quantity} / {storage.capacity} kg</span>
                </div>
                <Progress 
                  value={(storage.quantity / storage.capacity) * 100} 
                  className="h-2"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <Thermometer className="h-4 w-4 text-destructive" />
                  <div>
                    <p className="text-xs text-muted-foreground">Temperature</p>
                    <p className="font-medium">{storage.temperature}°C</p>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Droplets className="h-4 w-4 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Humidity</p>
                    <p className="font-medium">{storage.humidity}%</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Wind className="h-4 w-4 text-accent" />
                <div className="flex-1">
                  <p className="text-xs text-muted-foreground">Airflow</p>
                  <div className="flex items-center space-x-2">
                    <Progress value={storage.airflow} className="flex-1 h-2" />
                    <span className="text-sm font-medium">{storage.airflow}%</span>
                  </div>
                </div>
              </div>

              {storage.status === "warning" && (
                <div className="flex items-center space-x-2 p-2 rounded-md bg-warning/10 border border-warning/20">
                  <AlertCircle className="h-4 w-4 text-warning" />
                  <p className="text-sm text-warning">Humidity levels need attention</p>
                </div>
              )}

              <div className="pt-2 border-t border-border">
                <p className="text-xs text-muted-foreground">
                  Crop: {storage.cropType} • Updated {storage.lastUpdated}
                </p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card className="p-6 shadow-soft">
        <h3 className="text-lg font-semibold mb-4">Storage Analytics</h3>
        <div className="h-64 bg-gradient-field rounded-lg flex items-center justify-center">
          <p className="text-muted-foreground">Temperature & Humidity Charts (IoT Data Visualization)</p>
        </div>
      </Card>
    </div>
  );
}