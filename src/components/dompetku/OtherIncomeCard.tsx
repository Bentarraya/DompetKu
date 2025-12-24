"use client";

import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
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
import { PlusCircle, Gift, Trash2 } from "lucide-react";
import type { OtherIncome } from "@/types/dompetku";

const formSchema = z.object({
  name: z.string().min(1, { message: "Nama tidak boleh kosong." }),
  amount: z.coerce.number().min(1, { message: "Jumlah harus lebih dari 0." }),
});

type OtherIncomeCardProps = {
  incomes: OtherIncome[];
  addIncome: (income: Omit<OtherIncome, "id">) => void;
  removeIncome: (incomeId: string) => void;
  totalOtherIncomes: number;
};

export function OtherIncomeCard({
  incomes,
  addIncome,
  removeIncome,
  totalOtherIncomes,
}: OtherIncomeCardProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      amount: "" as any,
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    addIncome(values);
    form.reset();
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Gift className="h-5 w-5 text-primary" />
          Pemasukan Lain
        </CardTitle>
        <CardDescription>
          Total Pemasukan Lain: {formatCurrency(totalOtherIncomes)}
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
                    <FormLabel className="sr-only">Nama Pemasukan</FormLabel>
                    <FormControl>
                      <Input placeholder="Cth: Bonus Proyek" {...field} />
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
              <PlusCircle className="mr-2 h-4 w-4" /> Tambah Pemasukan
            </Button>
          </form>
        </Form>
        <Separator className="my-6" />
        <div className="space-y-3">
          {incomes.length === 0 ? (
            <p className="text-center text-sm text-muted-foreground">
              Belum ada pemasukan lain.
            </p>
          ) : (
            [...incomes].reverse().map((income) => (
              <div
                key={income.id}
                className="flex items-center justify-between gap-4 rounded-md bg-muted/50 p-3"
              >
                <div className="flex-grow overflow-hidden">
                  <p className="truncate font-medium">{income.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {formatCurrency(income.amount)}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 flex-shrink-0 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                  onClick={() => removeIncome(income.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
}
