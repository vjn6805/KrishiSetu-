import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  CreditCard, 
  TrendingUp, 
  IndianRupee,
  Clock,
  CheckCircle,
  AlertCircle,
  Calculator
} from "lucide-react";

export function CreditPortal() {
  const creditScore = 785;
  const maxScore = 900;
  
  const loanApplications = [
    {
      id: "LOAN001",
      amount: 50000,
      purpose: "Seed Purchase",
      status: "approved",
      interestRate: 8.5,
      appliedDate: "2024-01-15"
    },
    {
      id: "LOAN002", 
      amount: 25000,
      purpose: "Equipment Repair",
      status: "pending",
      interestRate: 9.2,
      appliedDate: "2024-01-10"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved": return "bg-success text-success-foreground";
      case "pending": return "bg-warning text-warning-foreground";
      case "rejected": return "bg-destructive text-destructive-foreground";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "approved": return <CheckCircle className="h-4 w-4" />;
      case "pending": return <Clock className="h-4 w-4" />;
      case "rejected": return <AlertCircle className="h-4 w-4" />;
      default: return null;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground">Credit & Loans</h2>
        <p className="text-muted-foreground">Manage your credit profile and loan applications</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="p-6 shadow-soft">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-foreground">Credit Score</h3>
            <TrendingUp className="h-5 w-5 text-success" />
          </div>
          
          <div className="space-y-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-1">{creditScore}</div>
              <div className="text-sm text-muted-foreground">out of {maxScore}</div>
            </div>
            
            <Progress value={(creditScore / maxScore) * 100} className="h-3" />
            
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Poor</span>
              <span className="text-success font-medium">Excellent</span>
            </div>
            
            <div className="pt-2 border-t border-border">
              <p className="text-xs text-muted-foreground">
                Your score improved by +15 points this month
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-6 shadow-soft">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-foreground">Loan Calculator</h3>
            <Calculator className="h-5 w-5 text-accent" />
          </div>
          
          <div className="space-y-4">
            <div>
              <Label htmlFor="loan-amount">Loan Amount (₹)</Label>
              <Input id="loan-amount" placeholder="50,000" />
            </div>
            
            <div>
              <Label htmlFor="loan-tenure">Tenure (months)</Label>
              <Input id="loan-tenure" placeholder="12" />
            </div>
            
            <div className="pt-2 bg-muted rounded-lg p-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Monthly EMI</span>
                <span className="font-semibold text-primary">₹4,580</span>
              </div>
              <div className="flex justify-between items-center mt-1">
                <span className="text-sm text-muted-foreground">Interest Rate</span>
                <span className="text-sm font-medium">8.5% p.a.</span>
              </div>
            </div>
            
            <Button className="w-full">Apply for Loan</Button>
          </div>
        </Card>

        <Card className="p-6 shadow-soft">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-foreground">Quick Stats</h3>
            <IndianRupee className="h-5 w-5 text-accent" />
          </div>
          
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Total Borrowed</span>
              <span className="font-medium">₹75,000</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Outstanding</span>
              <span className="font-medium">₹25,000</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Available Credit</span>
              <span className="font-medium text-success">₹1,25,000</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Next Payment</span>
              <span className="font-medium">₹4,580</span>
            </div>
            
            <div className="pt-2 border-t border-border">
              <Button variant="outline" size="sm" className="w-full">
                View Credit Report
              </Button>
            </div>
          </div>
        </Card>
      </div>

      <Card className="p-6 shadow-soft">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-foreground">Loan Applications</h3>
          <Button>
            <CreditCard className="mr-2 h-4 w-4" />
            New Application
          </Button>
        </div>
        
        <div className="space-y-4">
          {loanApplications.map((loan) => (
            <div key={loan.id} className="flex items-center justify-between p-4 rounded-lg border border-border">
              <div className="flex items-center space-x-4">
                <div className="p-2 rounded-lg bg-primary/10">
                  <IndianRupee className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">{loan.purpose}</p>
                  <p className="text-sm text-muted-foreground">₹{loan.amount.toLocaleString()} • {loan.interestRate}% interest</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Badge className={getStatusColor(loan.status)}>
                  <span className="mr-1">{getStatusIcon(loan.status)}</span>
                  {loan.status}
                </Badge>
                <span className="text-xs text-muted-foreground">{loan.appliedDate}</span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}