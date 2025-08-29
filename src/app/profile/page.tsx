import { AppLayout } from '@/components/app-layout';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { ChevronRight, Edit } from 'lucide-react';

const profileItems = [
    { label: 'Edit Profile', icon: ChevronRight },
    { label: 'Bank Accounts', icon: ChevronRight },
    { label: 'Help & Support', icon: ChevronRight },
    { label: 'Privacy Policy', icon: ChevronRight },
];

export default function ProfilePage() {
  return (
    <AppLayout title="Profile">
      <div className="space-y-8">
        <div className="flex flex-col items-center space-y-2">
          <Avatar className="w-24 h-24">
            <AvatarImage src="https://picsum.photos/200" alt="User" data-ai-hint="person" />
            <AvatarFallback>U</AvatarFallback>
          </Avatar>
          <h2 className="text-2xl font-bold">User Name</h2>
          <p className="text-muted-foreground">+91 98765 43210</p>
          <Button variant="outline" size="sm">
            <Edit className="mr-2 h-4 w-4" /> Edit Profile
          </Button>
        </div>

        <Card>
            <CardHeader>
                <CardTitle>Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                 <div className="flex items-center justify-between">
                    <label htmlFor="push-notifications" className="font-medium">Push Notifications</label>
                    <Switch id="push-notifications" defaultChecked />
                 </div>
                 <div className="flex items-center justify-between">
                    <label htmlFor="email-notifications" className="font-medium">Email Notifications</label>
                    <Switch id="email-notifications" />
                 </div>
                 <div className="flex items-center justify-between">
                    <label htmlFor="face-id" className="font-medium">Enable Face ID</label>
                    <Switch id="face-id" defaultChecked />
                 </div>
            </CardContent>
        </Card>

        <Card>
            <CardContent className="p-2">
                <ul className="divide-y">
                    {profileItems.map(item => (
                        <li key={item.label} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg cursor-pointer">
                            <span className="font-medium">{item.label}</span>
                            <item.icon className="w-5 h-5 text-muted-foreground" />
                        </li>
                    ))}
                </ul>
            </CardContent>
        </Card>

        <Button variant="destructive" className="w-full">
          Logout
        </Button>
      </div>
    </AppLayout>
  );
}
