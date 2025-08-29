import { AppLayout } from '@/components/app-layout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const activeLoans = [
  {
    id: 1,
    type: 'Personal Loan',
    amount: '₹50,000',
    status: 'In Progress',
    progress: 60,
    dueDate: '15 Jul, 2024'
  },
  {
    id: 2,
    type: 'Credit Line',
    amount: '₹25,000 used',
    status: 'Active',
    progress: 100,
    dueDate: '20 Jul, 2024'
  },
];

const completedLoans = [
  {
    id: 3,
    type: 'Short-Term Loan',
    amount: '₹10,000',
    status: 'Paid',
    paidOn: '10 May, 2024'
  },
];

export default function LoansPage() {
  return (
    <AppLayout title="My Loans">
      <Tabs defaultValue="active" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="active">Active</TabsTrigger>
          <TabsTrigger value="completed">History</TabsTrigger>
        </TabsList>
        <TabsContent value="active">
          <div className="space-y-4 mt-4">
            {activeLoans.map((loan) => (
              <Card key={loan.id} className="shadow-md">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle>{loan.type}</CardTitle>
                      <CardDescription>{loan.amount}</CardDescription>
                    </div>
                    <Badge variant={loan.status === 'Active' ? 'default' : 'secondary'}>{loan.status}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Progress value={loan.progress} aria-label={`${loan.progress}% progress`} />
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>Progress</span>
                    <span>Next EMI due: {loan.dueDate}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
        <TabsContent value="completed">
          <div className="space-y-4 mt-4">
            {completedLoans.map((loan) => (
              <Card key={loan.id} className="shadow-md">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle>{loan.type}</CardTitle>
                      <CardDescription>{loan.amount}</CardDescription>
                    </div>
                    <Badge variant="outline" className="bg-green-100 text-green-800 border-green-200">
                      {loan.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground">Paid on: {loan.paidOn}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </AppLayout>
  );
}
