'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { AppLayout } from '@/components/app-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowLeft, ArrowRight, Loader2, User, Briefcase, Banknote } from 'lucide-react';

const steps = [
  { id: 'personal', title: 'Personal Details', icon: User },
  { id: 'professional', title: 'Professional Details', icon: Briefcase },
  { id: 'offers', title: 'Loan Offers', icon: Banknote },
];

export default function PersonalLoanPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [direction, setDirection] = useState(1);

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setDirection(1);
      setCurrentStep(currentStep + 1);
    } else {
        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            router.push('/dashboard');
        }, 1500);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setDirection(-1);
      setCurrentStep(currentStep - 1);
    } else {
      router.push('/dashboard');
    }
  };
  
  const progress = ((currentStep + 1) / steps.length) * 100;
  const CurrentIcon = steps[currentStep].icon;

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? '100%' : '-100%',
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? '100%' : '-100%',
      opacity: 0,
    }),
  };

  return (
    <AppLayout title="Personal Loan">
      <Card className="w-full max-w-md mx-auto overflow-hidden">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="capitalize text-xl">Personal Loan</CardTitle>
              <CardDescription>Step {currentStep + 1} of {steps.length}: {steps[currentStep].title}</CardDescription>
            </div>
            <div className="p-3 bg-primary/10 rounded-full text-primary">
              <CurrentIcon className="w-6 h-6" />
            </div>
          </div>
          <Progress value={progress} className="mt-2" />
        </CardHeader>
        <CardContent>
          <AnimatePresence initial={false} custom={direction}>
            <motion.form
              key={currentStep}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              onSubmit={(e) => { e.preventDefault(); handleNext(); }} className="space-y-6"
            >
              {steps[currentStep].id === 'personal' && (
                <div className="space-y-4">
                  <div><Label htmlFor="fullName">Full Name</Label><Input id="fullName" placeholder="Enter your full name" required /></div>
                  <div><Label htmlFor="dob">Date of Birth</Label><Input id="dob" type="date" required /></div>
                  <div><Label htmlFor="pan">PAN Card Number</Label><Input id="pan" placeholder="ABCDE1234F" required /></div>
                </div>
              )}
              {steps[currentStep].id === 'professional' && (
                <div className="space-y-4">
                  <div>
                      <Label htmlFor="employmentType">Employment Type</Label>
                      <Select required>
                        <SelectTrigger><SelectValue placeholder="Select employment type" /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="salaried">Salaried</SelectItem>
                          <SelectItem value="self-employed">Self-Employed</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  <div><Label htmlFor="companyName">Company Name</Label><Input id="companyName" placeholder="Your company name" required /></div>
                  <div><Label htmlFor="monthlyIncome">Monthly Income (&#8377;)</Label><Input id="monthlyIncome" type="number" placeholder="e.g., 50000" required /></div>
                </div>
              )}
              {steps[currentStep].id === 'offers' && (
                <div className="text-center space-y-4 p-4 bg-green-50 border border-green-200 rounded-lg">
                    <h3 className="text-xl font-bold text-green-800">Congratulations!</h3>
                    <p className="text-muted-foreground">You have unlocked exclusive loan offers.</p>
                    <div className="p-4 bg-white rounded-lg shadow-inner">
                        <p className="text-sm text-gray-500">Eligible Loan Amount</p>
                        <p className="text-4xl font-bold text-primary">₹5,00,000</p>
                    </div>
                    <p className="text-xs text-gray-500">You can now proceed to complete your KYC and get the amount disbursed to your account.</p>
                </div>
              )}
            </motion.form>
          </AnimatePresence>
        </CardContent>
         <div className="p-6 pt-0">
            <div className="flex justify-between items-center pt-4">
                <Button type="button" variant="outline" onClick={handleBack} disabled={isLoading}>
                    <ArrowLeft className="mr-2 h-4 w-4" /> Back
                </Button>
                <Button onClick={handleNext} disabled={isLoading}>
                    {isLoading ? <Loader2 className="animate-spin mr-2" /> : null}
                    {isLoading ? 'Processing...' : (currentStep === steps.length - 1 ? 'Accept & Continue' : 'Next')}
                    {!isLoading && currentStep < steps.length - 1 ? <ArrowRight className="ml-2 h-4 w-4" /> : null}
                </Button>
            </div>
        </div>
      </Card>
    </AppLayout>
  );
}
