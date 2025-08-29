'use client';
import { useRouter } from 'next/navigation';
import { ArrowRight, Briefcase, CreditCard, Landmark, ShoppingBag, LineChart } from 'lucide-react';
import { AppLayout } from '@/components/app-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const loanProducts = [
  {
    title: 'Personal Loan',
    icon: Landmark,
    slug: '/apply/personal',
    description: 'Get instant funds for any personal need.',
    bg: 'bg-violet-100',
    iconColor: 'text-violet-600',
  },
  {
    title: 'Short-Term Loan',
    icon: LineChart,
    slug: '/apply/short-term-loan',
    description: 'Quick cash for your immediate requirements.',
    bg: 'bg-emerald-100',
    iconColor: 'text-emerald-600',
  },
  {
    title: 'Business Loan',
    icon: Briefcase,
    slug: '/apply/business-loan',
    description: 'Fuel your business growth with our loans.',
    bg: 'bg-sky-100',
    iconColor: 'text-sky-600',
  },
  {
    title: 'Credit Line',
    icon: CreditCard,
    slug: '/apply/credit-line',
    description: 'Flexible credit for your ongoing needs.',
    bg: 'bg-rose-100',
    iconColor: 'text-rose-600',
  },
  {
    title: 'Buy Now Pay Later',
    icon: ShoppingBag,
    slug: '/apply/bnpl',
    description: 'Shop now and pay for it in easy installments.',
    bg: 'bg-amber-100',
    iconColor: 'text-amber-600',
  },
];

export default function DashboardPage() {
  const router = useRouter();

  const handleApplyClick = (slug: string) => {
    if (slug === '/apply/personal') {
      router.push('/apply/personal');
    } else {
      router.push(`/apply/generic/${slug.split('/').pop()}`);
    }
  };


  return (
    <AppLayout title="Dashboard">
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Hello, User!</h2>
          <p className="text-muted-foreground">Welcome to Rupeeq. Let&apos;s get you started.</p>
        </div>

        <div className="space-y-4">
            <h3 className="font-semibold text-lg text-gray-700">Our Products</h3>
            <div className="grid grid-cols-1 gap-4">
            {loanProducts.map((product) => (
                <Card key={product.slug} className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                    <CardHeader className="flex flex-row items-center gap-4 pb-2">
                        <div className={`p-3 rounded-full ${product.bg}`}>
                            <product.icon className={`w-6 h-6 ${product.iconColor}`} />
                        </div>
                        <div>
                            <CardTitle className="text-lg">{product.title}</CardTitle>
                            <p className="text-sm text-muted-foreground">{product.description}</p>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <Button 
                          onClick={() => handleApplyClick(product.slug)}
                          className="w-full"
                        >
                            Apply Now <ArrowRight className="ml-2" />
                        </Button>
                    </CardContent>
                </Card>
            ))}
            </div>
        </div>
      </div>
    </AppLayout>
  );
}
