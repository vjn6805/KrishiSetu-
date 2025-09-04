import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Star, IndianRupee } from "lucide-react";

interface CropListingProps {
  id: string;
  name: string;
  variety: string;
  price: number;
  unit: string;
  quantity: number;
  farmer: string;
  location: string;
  rating: number;
  image: string;
  quality: "premium" | "standard" | "organic";
}

export function CropListing({
  name,
  variety,
  price,
  unit,
  quantity,
  farmer,
  location,
  rating,
  image,
  quality
}: CropListingProps) {
  const qualityColors = {
    premium: "bg-accent text-accent-foreground",
    standard: "bg-secondary text-secondary-foreground", 
    organic: "bg-success text-success-foreground"
  };

  return (
    <Card className="overflow-hidden shadow-soft hover:shadow-crop transition-smooth">
      <div className="aspect-video bg-gradient-field relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 flex items-center justify-center">
          <span className="text-4xl">🌾</span>
        </div>
        <Badge className={`absolute top-3 right-3 ${qualityColors[quality]}`}>
          {quality.charAt(0).toUpperCase() + quality.slice(1)}
        </Badge>
      </div>
      
      <div className="p-4">
        <div className="flex justify-between items-start mb-3">
          <div>
            <h3 className="font-semibold text-foreground">{name}</h3>
            <p className="text-sm text-muted-foreground">{variety}</p>
          </div>
          <div className="flex items-center space-x-1">
            <Star className="h-4 w-4 fill-warning text-warning" />
            <span className="text-sm font-medium">{rating}</span>
          </div>
        </div>
        
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center text-primary font-semibold">
            <IndianRupee className="h-4 w-4" />
            <span>{price}</span>
            <span className="text-sm text-muted-foreground ml-1">/{unit}</span>
          </div>
          <span className="text-sm text-muted-foreground">{quantity} {unit} available</span>
        </div>
        
        <div className="flex items-center space-x-1 mb-4">
          <MapPin className="h-3 w-3 text-muted-foreground" />
          <span className="text-xs text-muted-foreground">{farmer}, {location}</span>
        </div>
        
        <div className="flex space-x-2">
          <Button className="flex-1" size="sm">
            Buy Now
          </Button>
          <Button variant="outline" size="sm">
            Contact Farmer
          </Button>
        </div>
      </div>
    </Card>
  );
}