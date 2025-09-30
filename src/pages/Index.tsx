import React, { useState } from 'react';
import Layout from '@/components/Layout';
import ExpenseForm from '@/components/ExpenseForm';
import ExpenseList, { Expense } from '@/components/ExpenseList';
import { v4 as uuidv4 } from 'uuid';
import { showSuccess } from '@/utils/toast';

const Index = () => {
  const [expenses, setExpenses] = useState<Expense[]>([]);

  const handleAddExpense = (newExpense: Omit<Expense, 'id' | 'date'>) => {
    const expenseWithIdAndDate: Expense = {
      ...newExpense,
      id: uuidv4(),
      date: new Date().toLocaleDateString(),
    };
    setExpenses((prevExpenses) => [...prevExpenses, expenseWithIdAndDate]);
    showSuccess('Expense added!');
  };

  const handleDeleteExpense = (id: string) => {
    setExpenses((prevExpenses) => prevExpenses.filter((expense) => expense.id !== id));
    showSuccess('Expense deleted!');
  };

  return (
    <Layout>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <ExpenseForm onAddExpense={handleAddExpense} />
        <ExpenseList expenses={expenses} onDeleteExpense={handleDeleteExpense} />
      </div>
    </Layout>
  );
};

export default Index;