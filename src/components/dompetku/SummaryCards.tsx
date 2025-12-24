"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { formatCurrency } from "@/lib/utils";
import { cn } from "@/lib/utils";
import { TrendingDown, TrendingUp, Wallet } from "lucide-react";

type SummaryCardsProps = {
  totalIncome: number;
  totalExpenses: number;
  remainingBalance: number;
};

export function SummaryCards({
  totalIncome,
  totalExpenses,
  remainingBalance,
}: SummaryCardsProps) {
  const percentage = totalIncome > 0 ? (totalExpenses / totalIncome) * 100 : 0;
  const progressColor =
    percentage > 90
      ? "bg-destructive"
      : percentage > 70
      ? "bg-yellow-500"
      : "bg-primary";

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Sisa Uang</CardTitle>
          <Wallet className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div
            className={cn(
              "text-2xl font-bold",
              remainingBalance >= 0 ? "text-accent-foreground" : "text-destructive"
            )}
          >
            {formatCurrency(remainingBalance)}
          </div>
          <p className="text-xs text-muted-foreground">
            {remainingBalance >= 0 ? "Bagus, tetap terkendali!" : "Pengeluaran melebihi pemasukan!"}
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Pengeluaran</CardTitle>
          {remainingBalance >= 0 ? (
             <TrendingDown className="h-4 w-4 text-muted-foreground" />
          ) : (
            <TrendingUp className="h-4 w-4 text-destructive" />
          )}
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{formatCurrency(totalExpenses)}</div>
          <p className="text-xs text-muted-foreground">
            Dari total pemasukan {formatCurrency(totalIncome)}
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Persentase Pengeluaran</CardTitle>
           <span className="h-4 w-4 text-muted-foreground font-bold">%</span>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{percentage.toFixed(1)}%</div>
           <Progress value={percentage} className="h-2 mt-2" indicatorClassName={progressColor} />
        </CardContent>
      </Card>
    </div>
  );
}
