import React, { useState, useEffect, useMemo } from 'react';
import Layout from '@/components/Layout';
import ExpenseForm from '@/components/ExpenseForm';
import ExpenseList, { Expense } from '@/components/ExpenseList';
import MonthlySummary from '@/components/MonthlySummary';
import CalendarWithExpenses from '@/components/CalendarWithExpenses';
import { v4 as uuidv4 } from 'uuid';
import { showSuccess, showError } from '@/utils/toast';
import { isSameMonth, startOfMonth, endOfMonth, isWithinInterval } from 'date-fns';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const Index = () => {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [monthlySalary, setMonthlySalary] = useState<number>(0);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());

  const handleAddExpense = (newExpense: Omit<Expense, 'id' | 'date'>) => {
    const expenseWithIdAndDate: Expense = {
      ...newExpense,
      id: uuidv4(),
      date: new Date(), // Store as Date object
    };
    setExpenses((prevExpenses) => [...prevExpenses, expenseWithIdAndDate]);
    showSuccess('Expense added!');
  };

  const handleDeleteExpense = (id: string) => {
    setExpenses((prevExpenses) => prevExpenses.filter((expense) => expense.id !== id));
    showSuccess('Expense deleted!');
  };

  const handleSalaryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.target.value);
    setMonthlySalary(isNaN(value) ? 0 : value);
  };

  const currentMonthExpenses = useMemo(() => {
    if (!selectedDate) return [];
    const monthStart = startOfMonth(selectedDate);
    const monthEnd = endOfMonth(selectedDate);
    return expenses.filter(expense =>
      isWithinInterval(expense.date, { start: monthStart, end: monthEnd })
    );
  }, [expenses, selectedDate]);

  const totalMonthlyExpenses = useMemo(() => {
    return currentMonthExpenses.reduce((sum, expense) => sum + expense.amount, 0);
  }, [currentMonthExpenses]);

  useEffect(() => {
    if (monthlySalary > 0 && totalMonthlyExpenses > monthlySalary) {
      showError('Warning: Your total monthly expenses exceed your monthly salary!');
    }
  }, [totalMonthlyExpenses, monthlySalary]);

  return (
    <Layout>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 flex flex-col gap-8">
          <ExpenseForm onAddExpense={handleAddExpense} />
          <MonthlySummary
            monthlySalary={monthlySalary}
            totalMonthlyExpenses={totalMonthlyExpenses}
          />
          <div className="w-full max-w-md mx-auto">
            <Label htmlFor="monthly-salary">Monthly Salary</Label>
            <Input
              id="monthly-salary"
              type="number"
              placeholder="0.00"
              value={monthlySalary === 0 ? '' : monthlySalary}
              onChange={handleSalaryChange}
              className="mt-1"
            />
          </div>
        </div>
        <div className="lg:col-span-2 flex flex-col gap-8">
          <CalendarWithExpenses
            expenses={expenses}
            selectedDate={selectedDate}
            onDateSelect={setSelectedDate}
          />
          <ExpenseList expenses={currentMonthExpenses} onDeleteExpense={handleDeleteExpense} />
        </div>
      </div>
    </Layout>
  );
};

export default Index;