"use client";

import { useMemo } from "react";
import { useDompetKuStore } from "@/hooks/use-dompetku-store";
import { AppHeader } from "@/components/dompetku/AppHeader";
import { SummaryCards } from "@/components/dompetku/SummaryCards";
import { SalaryCard } from "@/components/dompetku/SalaryCard";
import { ExpenseCard } from "@/components/dompetku/ExpenseCard";
import { OtherIncomeCard } from "@/components/dompetku/OtherIncomeCard";
import { Loader2 } from "lucide-react";

export default function DompetKuPage() {
  const {
    isLoaded,
    salary,
    otherIncomes,
    fixedExpenses,
    variableExpenses,
    setSalary,
    addOtherIncome,
    removeOtherIncome,
    addExpense,
    removeExpense,
    resetData,
  } = useDompetKuStore();

  const { totalIncome, totalExpenses, totalFixed, totalVariable, remainingBalance, totalOtherIncomes } = useMemo(() => {
    const fixed = fixedExpenses.reduce((sum, e) => sum + e.amount, 0);
    const variable = variableExpenses.reduce((sum, e) => sum + e.amount, 0);
    const totalExp = fixed + variable;
    const totalOther = otherIncomes.reduce((sum, i) => sum + i.amount, 0);
    const totalInc = salary + totalOther;

    return {
      totalIncome: totalInc,
      totalOtherIncomes: totalOther,
      totalFixed: fixed,
      totalVariable: variable,
      totalExpenses: totalExp,
      remainingBalance: totalInc - totalExp,
    };
  }, [salary, otherIncomes, fixedExpenses, variableExpenses]);

  if (!isLoaded) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background text-foreground">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-12 w-12 animate-spin text-primary" />
          <p className="text-lg font-medium">Memuat data DompetKu...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <AppHeader resetData={resetData} />
      <main className="container mx-auto max-w-4xl p-4 md:p-6 lg:p-8">
        <div className="space-y-6">
          <SummaryCards
            totalIncome={totalIncome}
            totalExpenses={totalExpenses}
            remainingBalance={remainingBalance}
          />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-start">
            <div className="space-y-6">
              <SalaryCard salary={salary} setSalary={setSalary} />
              <ExpenseCard
                title="Pengeluaran Tetap"
                type="fixed"
                expenses={fixedExpenses}
                addExpense={addExpense}
                removeExpense={removeExpense}
                salary={totalIncome}
                totalCategoryExpenses={totalFixed}
              />
            </div>
            <div className="space-y-6">
               <OtherIncomeCard
                incomes={otherIncomes}
                addIncome={addOtherIncome}
                removeIncome={removeOtherIncome}
                totalOtherIncomes={totalOtherIncomes}
               />
               <ExpenseCard
                title="Pengeluaran Variabel"
                type="variable"
                expenses={variableExpenses}
                addExpense={addExpense}
                removeExpense={removeExpense}
                salary={totalIncome}
                totalCategoryExpenses={totalVariable}
              />
            </div>
          </div>
        </div>
      </main>
      <footer className="py-6 text-center text-sm text-muted-foreground">
        <p>Dibuat dengan ❤️ untuk pengelolaan keuangan yang lebih baik.</p>
      </footer>
    </div>
  );
}
