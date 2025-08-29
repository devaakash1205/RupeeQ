'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function VerifyOtpPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const { toast } = useToast();

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
        setIsLoading(false);
        router.push('/dashboard');
    }, 1500);
  };

  const handleResendOtp = () => {
    setIsResending(true);
    setTimeout(() => {
        setIsResending(false);
        toast({
            title: 'OTP Resent',
            description: 'A new OTP has been sent to your mobile number.',
        })
    }, 1000);
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#6745bb] to-[#4ba37b] p-4">
       <div className="w-full max-w-sm">
        <div className="flex justify-center mb-6">
            <Image
                src="https://rupeeq.com/public/web/images/global/icons/logo.png"
                alt="Rupeeq Logo"
                width={150}
                height={40}
                data-ai-hint="logo"
            />
        </div>
        <Card className="shadow-2xl">
          <CardHeader>
            <CardTitle className="text-2xl">Enter Verification Code</CardTitle>
            <CardDescription>We've sent an OTP to your mobile number. Any OTP will work for now.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleVerify} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="otp">One-Time Password</Label>
                <Input 
                  id="otp" 
                  type="text" 
                  inputMode="numeric"
                  placeholder="Enter 6-digit OTP" 
                  required 
                  maxLength={6}
                  pattern="\d{6}"
                  title="Please enter a valid 6-digit OTP"
                  suppressHydrationWarning
                />
              </div>
              <Button type="submit" className="w-full" disabled={isLoading} suppressHydrationWarning>
                {isLoading && <Loader2 className="animate-spin" />}
                {isLoading ? 'Verifying...' : 'Verify & Continue'}
              </Button>
              <div className="text-center text-sm">
                <p className="text-muted-foreground">Didn't receive the code?</p>
                <Button variant="link" className="text-primary p-0 h-auto" type="button" onClick={handleResendOtp} disabled={isResending} suppressHydrationWarning>
                    {isResending && <Loader2 className="animate-spin mr-2" />}
                    {isResending ? 'Resending...' : 'Resend OTP'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
