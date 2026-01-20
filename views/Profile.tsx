
import React from 'react';
import { Lock } from 'lucide-react';
import { Button, Card, InputField } from '../components/ui';
import { USER_PROFILE } from '../data';

export const UserProfileView = () => (
    <div className="space-y-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">My Profile</h1>
        <Card className="max-w-3xl">
            <div className="flex flex-col md:flex-row items-center gap-8 mb-10">
                <div className="w-32 h-32 rounded-full bg-brand-600 text-white flex items-center justify-center text-5xl font-bold shadow-2xl dark:shadow-[0_0_30px_rgba(220,38,38,0.5)]">
                    {USER_PROFILE.name.charAt(0)}
                </div>
                <div className="text-center md:text-left">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-1">{USER_PROFILE.name}</h2>
                    <p className="text-brand-600 font-medium uppercase tracking-wide">{USER_PROFILE.accountType}</p>
                    <div className="flex gap-3 mt-4 justify-center md:justify-start">
                        <span className="px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded text-xs font-mono text-gray-500">ID: 84923048</span>
                        <span className="px-3 py-1 bg-green-100 text-green-700 rounded text-xs font-bold uppercase">Verified</span>
                    </div>
                </div>
            </div>
            <div className="grid gap-8">
                <InputField label="Email Address" value={USER_PROFILE.email} onChange={() => {}} />
                <InputField label="Phone Number" value="+1 (555) 012-3456" onChange={() => {}} />
                <div className="pt-8 border-t border-gray-200 dark:border-gray-800 flex justify-between items-center">
                    <span className="text-gray-500 text-sm">Last login: Today at 10:42 AM</span>
                    <Button variant="secondary" icon={Lock}>Change Password</Button>
                </div>
            </div>
        </Card>
    </div>
);
