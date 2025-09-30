import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { DollarSign, AlertCircle } from 'lucide-react';

interface MonthlySummaryProps {
  monthlySalary: number;
  totalMonthlyExpenses: number;
}

const MonthlySummary: React.FC<MonthlySummaryProps> = ({ monthlySalary, totalMonthlyExpenses }) => {
  const expensesExceedSalary = monthlySalary > 0 && totalMonthlyExpenses > monthlySalary;

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <DollarSign className="h-5 w-5" /> Monthly Summary
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex justify-between">
          <span className="font-medium">Monthly Salary:</span>
          <span>${monthlySalary.toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span className="font-medium">Total Monthly Expenses:</span>
          <span className={expensesExceedSalary ? 'text-destructive' : ''}>
            ${totalMonthlyExpenses.toFixed(2)}
          </span>
        </div>
        {expensesExceedSalary && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Warning!</AlertTitle>
            <AlertDescription>
              Your total monthly expenses exceed your monthly salary!
            </AlertDescription>
          </Alert>
        )}
      </CardContent>
    </Card>
  );
};

export default MonthlySummary;