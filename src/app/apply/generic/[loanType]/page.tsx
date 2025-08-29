'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { AppLayout } from '@/components/app-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowLeft, ArrowRight, Loader2, Upload } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const steps = [
  { id: 1, title: 'Personal Details' },
  { id: 2, title: 'Employment Details' },
  { id: 3, title: 'Bank Details' },
  { id: 4, title: 'KYC Documents' },
];

export default function ApplyGenericLoanPage() {
  const router = useRouter();
  const params = useParams();
  const loanType = (params.loanType as string)?.replace(/-/g, ' ') || 'Loan';
  const { toast } = useToast();

  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    } else {
        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            toast({
                title: 'Application Submitted',
                description: 'We have received your loan application.',
            });
            router.push('/eligibility');
        }, 1500);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    } else {
        router.push('/dashboard');
    }
  };
  
  const progress = (currentStep / steps.length) * 100;

  return (
    <AppLayout title="Loan Application">
      <Card className="w-full max-w-md mx-auto">
        <CardHeader>
          <CardTitle className="capitalize text-xl">{loanType} Application</CardTitle>
          <CardDescription>Step {currentStep} of {steps.length}: {steps[currentStep - 1].title}</CardDescription>
          <Progress value={progress} className="mt-2" />
        </CardHeader>
        <CardContent>
          <form onSubmit={(e) => { e.preventDefault(); handleNext(); }} className="space-y-6">
            {currentStep === 1 && (
              <div className="space-y-4">
                <div><Label htmlFor="fullName">Full Name</Label><Input id="fullName" placeholder="Enter your full name" required /></div>
                <div><Label htmlFor="dob">Date of Birth</Label><Input id="dob" type="date" required /></div>
                <div><Label htmlFor="pan">PAN Card Number</Label><Input id="pan" placeholder="ABCDE1234F" required /></div>
              </div>
            )}
            {currentStep === 2 && (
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
                <div><Label htmlFor="monthlyIncome">Monthly Income</Label><Input id="monthlyIncome" type="number" placeholder="e.g., 50000" required /></div>
              </div>
            )}
            {currentStep === 3 && (
              <div className="space-y-4">
                <div><Label htmlFor="bankName">Bank Name</Label><Input id="bankName" placeholder="Your bank name" required /></div>
                <div><Label htmlFor="accountNumber">Account Number</Label><Input id="accountNumber" placeholder="Enter account number" required /></div>
                <div><Label htmlFor="ifsc">IFSC Code</Label><Input id="ifsc" placeholder="Enter IFSC code" required /></div>
              </div>
            )}
            {currentStep === 4 && (
              <div className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="aadhaar">Upload Aadhaar Card</Label>
                    <Button variant="outline" className="w-full flex items-center justify-center gap-2"><Upload className="w-4 h-4" /> Click to Upload</Button>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="pan-upload">Upload PAN Card</Label>
                    <Button variant="outline" className="w-full flex items-center justify-center gap-2"><Upload className="w-4 h-4" /> Click to Upload</Button>
                </div>
              </div>
            )}

            <div className="flex justify-between items-center pt-4">
              <Button type="button" variant="outline" onClick={handleBack} disabled={isLoading}>
                <ArrowLeft className="mr-2 h-4 w-4" /> Back
              </Button>
              <Button type="submit" disabled={isLoading}>
                {isLoading && <Loader2 className="animate-spin mr-2" />}
                {isLoading ? 'Submitting...' : (currentStep === steps.length ? 'Submit' : 'Next')}
                {!isLoading && currentStep < steps.length && <ArrowRight className="ml-2 h-4 w-4" />}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </AppLayout>
  );
}
