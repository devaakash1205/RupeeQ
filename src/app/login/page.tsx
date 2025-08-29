'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import { useLocalStorage } from '@/hooks/use-local-storage';

export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [, setPhone] = useLocalStorage('userPhone', '');


  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    
    const phoneInput = e.currentTarget.elements.namedItem('phone') as HTMLInputElement;
    const phoneValue = `+91 ${phoneInput.value}`;
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setPhone(phoneValue); // Save phone to local storage
      toast({
        title: 'OTP Sent!',
        description: 'An OTP has been sent to your mobile number.',
      });
      router.push('/verify-otp');
    }, 1500);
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
            <CardTitle className="text-2xl">Welcome Back!</CardTitle>
            <CardDescription>Enter your mobile number to continue.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="phone">Mobile Number</Label>
                <div className="flex items-center">
                  <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-gray-300 bg-gray-50 text-gray-500 text-sm h-10">
                    +91
                  </span>
                  <Input 
                    id="phone"
                    name="phone"
                    type="tel" 
                    placeholder="9876543210" 
                    required 
                    className="rounded-l-none"
                    pattern="\d{10}"
                    title="Please enter a valid 10-digit mobile number"
                    suppressHydrationWarning
                    />
                </div>
              </div>
              <Button type="submit" className="w-full" disabled={isLoading} suppressHydrationWarning>
                {isLoading && <Loader2 className="animate-spin" />}
                {isLoading ? 'Please wait...' : 'Send OTP'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
