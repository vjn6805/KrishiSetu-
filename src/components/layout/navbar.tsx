import { Button } from "@/components/ui/button";
import { Menu, Bell, User, Sprout } from "lucide-react";

interface NavbarProps {
  onMenuClick?: () => void;
  userName?: string;
}

export function Navbar({ onMenuClick, userName = "Ramlal Singh" }: NavbarProps) {
  return (
    <nav className="bg-card border-b border-border px-4 h-16 flex items-center justify-between shadow-soft">
      <div className="flex items-center space-x-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={onMenuClick}
          className="md:hidden"
        >
          <Menu className="h-5 w-5" />
        </Button>
        
        <div className="flex items-center space-x-2">
          <div className="p-2 rounded-lg gradient-earth">
            <Sprout className="h-6 w-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-primary">KrishiSetu</h1>
            <p className="text-xs text-muted-foreground hidden sm:block">Digital Farming Solutions</p>
          </div>
        </div>
      </div>
      
      <div className="flex items-center space-x-3">
        <Button variant="ghost" size="sm" className="relative">
          <Bell className="h-5 w-5" />
          <span className="absolute -top-1 -right-1 h-3 w-3 bg-destructive rounded-full"></span>
        </Button>
        
        <div className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-secondary">
          <User className="h-4 w-4 text-secondary-foreground" />
          <span className="text-sm font-medium text-secondary-foreground hidden sm:inline">
            {userName}
          </span>
        </div>
      </div>
    </nav>
  );
}