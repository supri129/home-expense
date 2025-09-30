import React from 'react';
import { Calendar } from '@/components/ui/calendar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Expense } from './ExpenseList';
import { format, isSameDay } from 'date-fns';

interface CalendarWithExpensesProps {
  expenses: Expense[];
  selectedDate: Date | undefined;
  onDateSelect: (date: Date | undefined) => void;
}

const CalendarWithExpenses: React.FC<CalendarWithExpensesProps> = ({
  expenses,
  selectedDate,
  onDateSelect,
}) => {
  const dailyExpenses = selectedDate
    ? expenses.filter((expense) => isSameDay(expense.date, selectedDate))
    : [];

  return (
    <div className="flex flex-col gap-8">
      <Card className="w-full max-w-md mx-auto">
        <CardHeader>
          <CardTitle>Select a Date</CardTitle>
        </CardHeader>
        <CardContent className="flex justify-center">
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={onDateSelect}
            className="rounded-md border"
          />
        </CardContent>
      </Card>

      <Card className="w-full max-w-md mx-auto">
        <CardHeader>
          <CardTitle>
            Expenses for {selectedDate ? format(selectedDate, 'PPP') : 'Selected Day'}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {dailyExpenses.length === 0 ? (
            <p className="text-center text-muted-foreground">No expenses for this day.</p>
          ) : (
            <ul className="space-y-2">
              {dailyExpenses.map((expense) => (
                <li key={expense.id} className="flex justify-between items-center border-b pb-2 last:border-b-0 last:pb-0">
                  <div>
                    <p className="font-medium">{expense.description}</p>
                    <p className="text-sm text-muted-foreground">{expense.category}</p>
                  </div>
                  <span className="font-semibold">${expense.amount.toFixed(2)}</span>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default CalendarWithExpenses;