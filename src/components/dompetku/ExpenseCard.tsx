"use client";

import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { formatCurrency } from "@/lib/utils";
import { PlusCircle, Repeat, ShoppingCart, Trash2 } from "lucide-react";
import type { Expense } from "@/types/dompetku";

const formSchema = z.object({
  name: z.string().min(1, { message: "Nama tidak boleh kosong." }),
  amount: z.coerce.number().min(1, { message: "Jumlah harus lebih dari 0." }),
});

type ExpenseCardProps = {
  title: string;
  type: "fixed" | "variable";
  expenses: Expense[];
  addExpense: (type: "fixed" | "variable", expense: Omit<Expense, "id">) => void;
  removeExpense: (type: "fixed" | "variable", expenseId: string) => void;
  salary: number; // Changed to totalIncome
  totalCategoryExpenses: number;
};

export function ExpenseCard({
  title,
  type,
  expenses,
  addExpense,
  removeExpense,
  salary,
  totalCategoryExpenses,
}: ExpenseCardProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      amount: "" as any,
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    addExpense(type, values);
    form.reset();
  }

  const Icon = type === "fixed" ? Repeat : ShoppingCart;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Icon className="h-5 w-5 text-primary" />
          {title}
        </CardTitle>
        <CardDescription>
          Total {title}: {formatCurrency(totalCategoryExpenses)}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="flex flex-col gap-4 sm:flex-row">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem className="flex-grow">
                    <FormLabel className="sr-only">Nama Pengeluaran</FormLabel>
                    <FormControl>
                      <Input placeholder="Cth: Bayar Kos" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="amount"
                render={({ field }) => (
                  <FormItem className="sm:w-40">
                    <FormLabel className="sr-only">Jumlah</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="Jumlah (Rp)" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <Button type="submit" className="w-full">
              <PlusCircle className="mr-2 h-4 w-4" /> Tambah Pengeluaran
            </Button>
          </form>
        </Form>
        <Separator className="my-6" />
        <div className="space-y-3">
          {expenses.length === 0 ? (
            <p className="text-center text-sm text-muted-foreground">
              Belum ada pengeluaran.
            </p>
          ) : (
            [...expenses].reverse().map((expense) => (
              <div
                key={expense.id}
                className="flex items-center justify-between gap-4 rounded-md bg-muted/50 p-3"
              >
                <div className="flex-grow overflow-hidden">
                  <p className="truncate font-medium">{expense.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {formatCurrency(expense.amount)}
                  </p>
                </div>
                <div className="flex flex-shrink-0 items-center gap-3">
                  {salary > 0 && (
                    <div className="text-right text-sm font-semibold text-primary">
                      {((expense.amount / salary) * 100).toFixed(1)}%
                    </div>
                  )}
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                    onClick={() => removeExpense(type, expense.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
}
