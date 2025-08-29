'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { AppLayout } from '@/components/app-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { CheckCircle2 } from 'lucide-react';

export default function EligibilityPage() {
  const router = useRouter();
  const [loanAmount, setLoanAmount] = useState(75000);
  const [tenure, setTenure] = useState(12);
  const [emi, setEmi] = useState(0);

  const ELIGIBLE_AMOUNT = 100000;
  const INTEREST_RATE = 0.12; // 12% annual interest

  useEffect(() => {
    // EMI Calculation: P x R x (1+R)^N / [(1+R)^N-1]
    const calculateEmi = () => {
      if (loanAmount > 0 && tenure > 0) {
        const monthlyRate = INTEREST_RATE / 12;
        const principal = loanAmount;
        const numberOfMonths = tenure;
        const emiValue =
          (principal * monthlyRate * Math.pow(1 + monthlyRate, numberOfMonths)) /
          (Math.pow(1 + monthlyRate, numberOfMonths) - 1);
        setEmi(Math.round(emiValue));
      } else {
        setEmi(0);
      }
    };
    calculateEmi();
  }, [loanAmount, tenure]);


  return (
    <AppLayout title="Loan Eligibility">
      <div className="space-y-6">
        <Card className="text-center bg-primary text-primary-foreground shadow-xl">
          <CardHeader>
            <div className="flex justify-center items-center gap-2">
                <CheckCircle2 className="w-8 h-8"/>
                <CardTitle className="text-2xl">Congratulations!</CardTitle>
            </div>
            <CardDescription className="text-primary-foreground/80 pt-2">
              You are eligible for a loan up to
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-bold">₹{ELIGIBLE_AMOUNT.toLocaleString('en-IN')}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Adjust Your Loan</CardTitle>
            <CardDescription>Use the sliders to customize your loan amount and tenure.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-8">
            <div className="space-y-2">
              <div className="flex justify-between font-medium">
                <label>Loan Amount</label>
                <span>₹{loanAmount.toLocaleString('en-IN')}</span>
              </div>
              <Slider
                defaultValue={[75000]}
                max={ELIGIBLE_AMOUNT}
                min={10000}
                step={1000}
                onValueChange={(value) => setLoanAmount(value[0])}
              />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between font-medium">
                <label>Tenure</label>
                <span>{tenure} months</span>
              </div>
              <Slider
                defaultValue={[12]}
                max={36}
                min={3}
                step={1}
                onValueChange={(value) => setTenure(value[0])}
              />
            </div>
            <div className="p-4 bg-violet-50 rounded-lg text-center">
                <p className="text-sm text-muted-foreground">Your Monthly EMI</p>
                <p className="text-3xl font-bold text-primary">₹{emi.toLocaleString('en-IN')}</p>
            </div>
          </CardContent>
        </Card>

        <Button className="w-full" onClick={() => router.push('/dashboard')}>
            Accept & Proceed
        </Button>
      </div>
    </AppLayout>
  );
}
