'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { AppLayout } from '@/components/app-layout';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { ChevronRight, Edit, LogOut, Save, User, Phone } from 'lucide-react';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

const profileItems = [
    { label: 'Bank Accounts', icon: ChevronRight },
    { label: 'Help & Support', icon: ChevronRight },
    { label: 'Privacy Policy', icon: ChevronRight },
];

export default function ProfilePage() {
    const router = useRouter();
    const { toast } = useToast();
    const [name, setName] = useLocalStorage('userName', 'User Name');
    const [phone, setPhone] = useLocalStorage('userPhone', '+91 98765 43210');
    const [isEditing, setIsEditing] = useState(false);
    
    const [editName, setEditName] = useState(name);
    const [editPhone, setEditPhone] = useState(phone);

    const handleSave = () => {
        setName(editName);
        setPhone(editPhone);
        setIsEditing(false);
        toast({
            title: 'Profile Updated',
            description: 'Your profile details have been saved.',
        });
    };

    const handleLogout = () => {
        // Clear local storage on logout
        localStorage.removeItem('userName');
        localStorage.removeItem('userPhone');
        localStorage.removeItem('storagePermission');
        router.push('/login');
    };


  return (
    <AppLayout title="Profile">
      <div className="space-y-6">
        {!isEditing ? (
            <div className="flex flex-col items-center space-y-2">
                <Avatar className="w-24 h-24">
                    <AvatarImage src="https://picsum.photos/200" alt="User" data-ai-hint="person" />
                    <AvatarFallback>{name.charAt(0).toUpperCase()}</AvatarFallback>
                </Avatar>
                <h2 className="text-2xl font-bold">{name}</h2>
                <p className="text-muted-foreground">{phone}</p>
                <Button variant="outline" size="sm" onClick={() => setIsEditing(true)}>
                    <Edit className="mr-2 h-4 w-4" /> Edit Profile
                </Button>
            </div>
        ) : (
            <Card>
                <CardHeader>
                    <CardTitle>Edit Profile</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="name">Name</Label>
                         <div className="relative">
                            <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input id="name" value={editName} onChange={(e) => setEditName(e.target.value)} className="pl-8" />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="phone">Phone</Label>
                         <div className="relative">
                            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input id="phone" value={editPhone} onChange={(e) => setEditPhone(e.target.value)} className="pl-8" />
                        </div>
                    </div>
                    <div className="flex justify-end gap-2">
                        <Button variant="ghost" onClick={() => setIsEditing(false)}>Cancel</Button>
                        <Button onClick={handleSave}><Save className="mr-2 h-4 w-4"/>Save</Button>
                    </div>
                </CardContent>
            </Card>
        )}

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

        <Button variant="destructive" className="w-full" onClick={handleLogout}>
          <LogOut className="mr-2 h-4 w-4"/> Logout
        </Button>
      </div>
    </AppLayout>
  );
}
