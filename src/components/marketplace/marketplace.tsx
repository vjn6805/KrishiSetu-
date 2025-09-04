import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CropListing } from "./crop-listing";
import { Search, Filter, Plus } from "lucide-react";

const cropListings = [
  {
    id: "1",
    name: "Wheat",
    variety: "HD-2967 (High Yield)",
    price: 2150,
    unit: "quintal",
    quantity: 25,
    farmer: "Ramlal Singh",
    location: "Meerut, UP",
    rating: 4.8,
    image: "",
    quality: "premium" as const
  },
  {
    id: "2", 
    name: "Rice",
    variety: "Basmati 1121",
    price: 4500,
    unit: "quintal",
    quantity: 15,
    farmer: "Pradeep Kumar",
    location: "Panipat, Haryana",
    rating: 4.9,
    image: "",
    quality: "organic" as const
  },
  {
    id: "3",
    name: "Mustard",
    variety: "Varuna Variety",
    price: 5200,
    unit: "quintal", 
    quantity: 8,
    farmer: "Suresh Yadav",
    location: "Bharatpur, Rajasthan",
    rating: 4.6,
    image: "",
    quality: "standard" as const
  },
  {
    id: "4",
    name: "Sugarcane",
    variety: "Co-0238",
    price: 350,
    unit: "quintal",
    quantity: 50,
    farmer: "Ramesh Chandra",
    location: "Saharanpur, UP", 
    rating: 4.7,
    image: "",
    quality: "premium" as const
  },
  {
    id: "5",
    name: "Cotton",
    variety: "Bt Cotton Hybrid",
    price: 6800,
    unit: "quintal",
    quantity: 12,
    farmer: "Vijay Patel",
    location: "Ahmedabad, Gujarat",
    rating: 4.5,
    image: "",
    quality: "organic" as const
  },
  {
    id: "6",
    name: "Maize",
    variety: "NK-6240",
    price: 1850,
    unit: "quintal",
    quantity: 30,
    farmer: "Mahesh Singh",
    location: "Karnal, Haryana", 
    rating: 4.4,
    image: "",
    quality: "standard" as const
  }
];

export function Marketplace() {
  const [searchTerm, setSearchTerm] = useState("");
  const [cropFilter, setCropFilter] = useState("");
  const [qualityFilter, setQualityFilter] = useState("");

  const filteredListings = cropListings.filter(listing => {
    const matchesSearch = listing.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         listing.variety.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         listing.farmer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCrop = !cropFilter || listing.name === cropFilter;
    const matchesQuality = !qualityFilter || listing.quality === qualityFilter;
    
    return matchesSearch && matchesCrop && matchesQuality;
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Marketplace</h2>
          <p className="text-muted-foreground">Buy directly from farmers in your region</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          List Your Crop
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 p-4 rounded-lg bg-card border border-border shadow-soft">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search crops, varieties, or farmers..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        
        <Select value={cropFilter} onValueChange={setCropFilter}>
          <SelectTrigger className="w-full sm:w-40">
            <SelectValue placeholder="Crop Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="">All Crops</SelectItem>
            <SelectItem value="Wheat">Wheat</SelectItem>
            <SelectItem value="Rice">Rice</SelectItem>
            <SelectItem value="Cotton">Cotton</SelectItem>
            <SelectItem value="Sugarcane">Sugarcane</SelectItem>
            <SelectItem value="Mustard">Mustard</SelectItem>
            <SelectItem value="Maize">Maize</SelectItem>
          </SelectContent>
        </Select>
        
        <Select value={qualityFilter} onValueChange={setQualityFilter}>
          <SelectTrigger className="w-full sm:w-40">
            <SelectValue placeholder="Quality" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="">All Quality</SelectItem>
            <SelectItem value="premium">Premium</SelectItem>
            <SelectItem value="organic">Organic</SelectItem>
            <SelectItem value="standard">Standard</SelectItem>
          </SelectContent>
        </Select>
        
        <Button variant="outline" size="icon">
          <Filter className="h-4 w-4" />
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredListings.map((listing) => (
          <CropListing key={listing.id} {...listing} />
        ))}
      </div>

      {filteredListings.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No crops found matching your search criteria.</p>
          <Button variant="outline" className="mt-4" onClick={() => {
            setSearchTerm("");
            setCropFilter("");
            setQualityFilter("");
          }}>
            Clear Filters
          </Button>
        </div>
      )}
    </div>
  );
}