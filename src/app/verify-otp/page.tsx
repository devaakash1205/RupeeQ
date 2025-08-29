'use client';

import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function VerifyOtpPage() {
  const router = useRouter();

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/dashboard');
  };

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
            <CardDescription>We've sent an OTP to your mobile number.</CardDescription>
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
                />
              </div>
              <Button type="submit" className="w-full">
                Verify & Continue
              </Button>
              <div className="text-center text-sm">
                <p className="text-muted-foreground">Didn't receive the code?</p>
                <Button variant="link" className="text-primary p-0 h-auto">Resend OTP</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
