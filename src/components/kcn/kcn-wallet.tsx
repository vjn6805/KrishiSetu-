import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Coins, 
  TrendingUp, 
  Gift, 
  ShoppingCart,
  Users,
  Star,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react";

interface Transaction {
  id: string;
  type: "earned" | "spent" | "reward";
  amount: number;
  description: string;
  date: string;
}

const recentTransactions: Transaction[] = [
  {
    id: "1",
    type: "earned",
    amount: 15,
    description: "AgriGPT consultation",
    date: "2024-01-20"
  },
  {
    id: "2",
    type: "earned", 
    amount: 25,
    description: "Marketplace sale bonus",
    date: "2024-01-19"
  },
  {
    id: "3",
    type: "spent",
    amount: -10,
    description: "Premium weather alerts",
    date: "2024-01-18"
  },
  {
    id: "4",
    type: "reward",
    amount: 50,
    description: "Monthly farming achievement",
    date: "2024-01-15"
  },
  {
    id: "5",
    type: "earned",
    amount: 20,
    description: "Storage monitoring data",
    date: "2024-01-12"
  }
];

const rewards = [
  {
    name: "Premium AgriGPT Access",
    cost: 100,
    description: "Unlock advanced AI features for 30 days",
    icon: <Star className="h-5 w-5" />
  },
  {
    name: "Free Storage Monitoring",
    cost: 75,
    description: "1 month of IoT monitoring services",
    icon: <Gift className="h-5 w-5" />
  },
  {
    name: "Market Analytics Pro",
    cost: 150,
    description: "Advanced price prediction tools",
    icon: <TrendingUp className="h-5 w-5" />
  },
  {
    name: "Community Premium",
    cost: 50,
    description: "Join premium farmer community",
    icon: <Users className="h-5 w-5" />
  }
];

export function KCNWallet() {
  const balance = 1250;
  const monthlyEarned = 285;
  const totalEarned = 2150;
  const nextMilestone = 1500;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground flex items-center">
          <Coins className="mr-2 h-6 w-6 text-accent" />
          KCN Coin Wallet
        </h2>
        <p className="text-muted-foreground">Earn and spend KrishiSetu Network coins</p>
      </div>

      {/* Balance Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="p-6 gradient-harvest text-accent-foreground shadow-crop">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90">Current Balance</p>
              <p className="text-3xl font-bold">{balance.toLocaleString()}</p>
              <p className="text-xs opacity-75">KCN Coins</p>
            </div>
            <Coins className="h-8 w-8 opacity-80" />
          </div>
        </Card>

        <Card className="p-6 shadow-soft">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">This Month</p>
              <p className="text-2xl font-bold text-success">+{monthlyEarned}</p>
              <p className="text-xs text-muted-foreground">Coins earned</p>
            </div>
            <TrendingUp className="h-6 w-6 text-success" />
          </div>
        </Card>

        <Card className="p-6 shadow-soft">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Earned</p>
              <p className="text-2xl font-bold text-foreground">{totalEarned.toLocaleString()}</p>
              <p className="text-xs text-muted-foreground">All time</p>
            </div>
            <Gift className="h-6 w-6 text-accent" />
          </div>
        </Card>

        <Card className="p-6 shadow-soft">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Next Milestone</p>
              <p className="text-2xl font-bold text-foreground">{nextMilestone - balance}</p>
              <p className="text-xs text-muted-foreground">Coins needed</p>
            </div>
            <div className="w-full">
              <Progress value={(balance / nextMilestone) * 100} className="mt-2" />
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Transactions */}
        <Card className="p-6 shadow-soft">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-foreground">Recent Activity</h3>
            <Button variant="outline" size="sm">View All</Button>
          </div>
          
          <div className="space-y-3">
            {recentTransactions.map((transaction) => (
              <div key={transaction.id} className="flex items-center justify-between p-3 rounded-lg bg-muted">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-full ${
                    transaction.type === "earned" || transaction.type === "reward"
                      ? "bg-success/10 text-success" 
                      : "bg-destructive/10 text-destructive"
                  }`}>
                    {transaction.type === "earned" || transaction.type === "reward" 
                      ? <ArrowUpRight className="h-4 w-4" />
                      : <ArrowDownRight className="h-4 w-4" />
                    }
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{transaction.description}</p>
                    <p className="text-xs text-muted-foreground">{transaction.date}</p>
                  </div>
                </div>
                
                <div className={`font-bold ${
                  transaction.amount > 0 ? "text-success" : "text-destructive"
                }`}>
                  {transaction.amount > 0 ? "+" : ""}{transaction.amount} KCN
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Rewards Store */}
        <Card className="p-6 shadow-soft">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-foreground">Rewards Store</h3>
            <Button variant="outline" size="sm">
              <ShoppingCart className="mr-2 h-4 w-4" />
              Browse All
            </Button>
          </div>
          
          <div className="space-y-4">
            {rewards.map((reward, index) => (
              <div key={index} className="p-4 rounded-lg border border-border hover:bg-muted/50 transition-smooth">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    <div className="p-2 rounded-lg bg-accent/10 text-accent">
                      {reward.icon}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-foreground">{reward.name}</h4>
                      <p className="text-sm text-muted-foreground mt-1">{reward.description}</p>
                      <div className="flex items-center space-x-2 mt-2">
                        <Badge variant="outline" className="text-xs">
                          <Coins className="mr-1 h-3 w-3" />
                          {reward.cost} KCN
                        </Badge>
                      </div>
                    </div>
                  </div>
                  
                  <Button 
                    size="sm" 
                    disabled={balance < reward.cost}
                    variant={balance >= reward.cost ? "default" : "outline"}
                  >
                    {balance >= reward.cost ? "Redeem" : "Insufficient"}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Earning Opportunities */}
      <Card className="p-6 shadow-soft">
        <h3 className="text-lg font-semibold text-foreground mb-4">Ways to Earn KCN Coins</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg bg-gradient-field border border-border">
            <div className="flex items-center space-x-3 mb-2">
              <div className="p-2 rounded-lg bg-primary/10">
                <Coins className="h-4 w-4 text-primary" />
              </div>
              <h4 className="font-medium">Daily Activities</h4>
            </div>
            <p className="text-sm text-muted-foreground mb-3">
              Use AgriGPT, update storage data, participate in marketplace
            </p>
            <Badge className="bg-success text-success-foreground">+5-25 KCN daily</Badge>
          </div>
          
          <div className="p-4 rounded-lg bg-gradient-field border border-border">
            <div className="flex items-center space-x-3 mb-2">
              <div className="p-2 rounded-lg bg-primary/10">
                <Users className="h-4 w-4 text-primary" />
              </div>
              <h4 className="font-medium">Community Help</h4>
            </div>
            <p className="text-sm text-muted-foreground mb-3">
              Answer farmer questions, share farming tips, mentor others
            </p>
            <Badge className="bg-success text-success-foreground">+10-50 KCN per help</Badge>
          </div>
          
          <div className="p-4 rounded-lg bg-gradient-field border border-border">
            <div className="flex items-center space-x-3 mb-2">
              <div className="p-2 rounded-lg bg-primary/10">
                <TrendingUp className="h-4 w-4 text-primary" />
              </div>
              <h4 className="font-medium">Achievements</h4>
            </div>
            <p className="text-sm text-muted-foreground mb-3">
              Complete farming milestones, sell crops successfully
            </p>
            <Badge className="bg-success text-success-foreground">+25-100 KCN per goal</Badge>
          </div>
        </div>
      </Card>
    </div>
  );
}