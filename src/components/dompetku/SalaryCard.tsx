"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Banknote } from "lucide-react";

type SalaryCardProps = {
  salary: number;
  setSalary: (salary: number) => void;
};

export function SalaryCard({ salary, setSalary }: SalaryCardProps) {
  const [localSalary, setLocalSalary] = useState(salary.toString());

  useEffect(() => {
    const handler = setTimeout(() => {
      const numericValue = parseFloat(localSalary.replace(/[^0-9]/g, ''));
      if (!isNaN(numericValue) && numericValue !== salary) {
        setSalary(numericValue);
      } else if (isNaN(numericValue) && salary !== 0) {
        setSalary(0);
      }
    }, 500); // 500ms debounce

    return () => {
      clearTimeout(handler);
    };
  }, [localSalary, salary, setSalary]);
  
  useEffect(() => {
    if (parseFloat(localSalary.replace(/[^0-9]/g, '')) !== salary) {
      setLocalSalary(salary.toString());
    }
  }, [salary]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    const numericValue = value.replace(/[^0-9]/g, '');
    setLocalSalary(numericValue);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Banknote className="h-5 w-5 text-primary" />
          Gaji Bersih Bulanan
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative">
          <Label htmlFor="salary" className="sr-only">
            Gaji Bersih Bulanan
          </Label>
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
            Rp
          </span>
          <Input
            id="salary"
            type="text"
            inputMode="numeric"
            placeholder="0"
            value={localSalary === '0' ? '' : new Intl.NumberFormat('id-ID').format(Number(localSalary))}
            onChange={handleInputChange}
            className="pl-9 text-base font-semibold"
          />
        </div>
      </CardContent>
    </Card>
  );
}
