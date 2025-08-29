'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

export default function SplashScreen() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push('/login');
    }, 2500); // Increased delay for animation

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-[#6745bb] to-[#4ba37b] p-4">
      <div className="text-center animate-fade-in-scale">
        <Image
          src="https://rupeeq.com/public/web/images/global/icons/logo.png"
          alt="Rupeeq Logo"
          width={200}
          height={50}
          priority
          data-ai-hint="logo"
        />
      </div>
    </main>
  );
}
