import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { 
  Home, 
  Warehouse, 
  ShoppingCart, 
  CreditCard, 
  MessageCircle,
  BarChart3,
  Settings,
  HelpCircle,
  Coins
} from "lucide-react";

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  isOpen?: boolean;
}

const navigationItems = [
  { id: "dashboard", label: "Dashboard", icon: Home },
  { id: "storage", label: "Storage Monitor", icon: Warehouse },
  { id: "marketplace", label: "Marketplace", icon: ShoppingCart },
  { id: "credit", label: "Credit & Loans", icon: CreditCard },
  { id: "agrigpt", label: "AgriGPT", icon: MessageCircle },
  { id: "kcn", label: "KCN Wallet", icon: Coins },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
];

const bottomItems = [
  { id: "settings", label: "Settings", icon: Settings },
  { id: "help", label: "Help & Support", icon: HelpCircle },
];

export function Sidebar({ activeTab, onTabChange, isOpen = true }: SidebarProps) {
  return (
    <aside className={cn(
      "bg-card border-r border-border flex flex-col shadow-soft transition-all duration-300",
      isOpen ? "w-64" : "w-0 overflow-hidden",
      "md:w-64 md:overflow-visible"
    )}>
      <div className="p-6 border-b border-border">
        <h2 className="text-lg font-semibold text-foreground">Farmer Portal</h2>
        <p className="text-sm text-muted-foreground mt-1">Manage your crops & sales</p>
      </div>
      
      <nav className="flex-1 p-4 space-y-2">
        {navigationItems.map((item) => (
          <Button
            key={item.id}
            variant={activeTab === item.id ? "secondary" : "ghost"}
            className={cn(
              "w-full justify-start transition-smooth",
              activeTab === item.id && "bg-accent text-accent-foreground shadow-soft"
            )}
            onClick={() => onTabChange(item.id)}
          >
            <item.icon className="mr-3 h-4 w-4" />
            {item.label}
          </Button>
        ))}
      </nav>
      
      <div className="p-4 border-t border-border space-y-2">
        {bottomItems.map((item) => (
          <Button
            key={item.id}
            variant="ghost"
            className="w-full justify-start transition-smooth"
            onClick={() => onTabChange(item.id)}
          >
            <item.icon className="mr-3 h-4 w-4" />
            {item.label}
          </Button>
        ))}
      </div>
    </aside>
  );
}