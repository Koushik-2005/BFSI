
import React, { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { Button, Card, InputField } from '../components/ui';

export const LoginView = ({ onNavigate, onLogin }: any) => {
    const [loading, setLoading] = useState(false);
    
    const handleSubmit = (e: any) => {
        e.preventDefault();
        setLoading(true);
        setTimeout(() => {
            localStorage.setItem('authToken', 'dummy-token');
            setLoading(false);
            onLogin();
        }, 800);
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-white dark:bg-netflix-black relative overflow-hidden">
            {/* Cinematic Background Effect */}
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-5 dark:opacity-20"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-netflix-black via-transparent to-transparent"></div>
            
            <div className="z-10 w-full max-w-md p-8">
                <div className="text-center mb-10">
                    <h1 className="text-5xl font-extrabold text-brand-600 tracking-tighter mb-2 drop-shadow-md">BFSI</h1>
                    <p className="text-gray-500 dark:text-gray-400 font-medium tracking-wide uppercase text-sm">(in your hand)</p>
                </div>
                
                <div className="bg-white/80 dark:bg-black/70 backdrop-blur-lg rounded-xl p-8 shadow-2xl dark:shadow-[0_0_40px_rgba(229,9,20,0.3)] border border-gray-100 dark:border-red-900/30">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Sign In</h2>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <InputField label="Email or Phone" type="email" placeholder="" />
                        <div>
                             <InputField label="Password" type="password" placeholder="" />
                        </div>
                        
                        <Button type="submit" className="w-full py-4 text-lg" disabled={loading}>
                            {loading ? <Loader2 className="animate-spin" /> : 'Sign In'}
                        </Button>

                        <div className="flex justify-between items-center text-sm text-gray-500">
                            <div className="flex items-center">
                                <input type="checkbox" className="rounded border-gray-300 text-brand-600 focus:ring-brand-600 mr-2" />
                                <span>Remember me</span>
                            </div>
                            <button type="button" onClick={() => onNavigate('forgot-password')} className="hover:text-white transition-colors">Need help?</button>
                        </div>
                    </form>
                    
                    <div className="mt-8 text-center">
                        <span className="text-gray-500">New to BFSI? </span>
                        <button onClick={() => onNavigate('register')} className="text-brand-600 dark:text-white font-bold hover:underline ml-1">
                            Sign up now.
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export const RegisterView = ({ onNavigate }: any) => (
    <div className="min-h-screen flex items-center justify-center bg-white dark:bg-netflix-black relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gray-100 via-white to-white dark:from-red-900/10 dark:via-netflix-black dark:to-netflix-black"></div>
        <div className="w-full max-w-md z-10 p-6">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-8 text-center">Join BFSI</h2>
            <Card className="dark:bg-black/80 backdrop-blur">
                <form onSubmit={(e) => { e.preventDefault(); onNavigate('login'); }}>
                    <InputField label="Full Name" placeholder="" />
                    <InputField label="Email" type="email" placeholder="" />
                    <InputField label="Password" type="password" placeholder="" />
                    <Button type="submit" className="w-full py-3 mt-6">Create Account</Button>
                </form>
                <div className="mt-6 text-center">
                    <button onClick={() => onNavigate('login')} className="text-brand-600 font-bold hover:underline text-sm uppercase tracking-wide">
                        Cancel
                    </button>
                </div>
            </Card>
        </div>
    </div>
);

export const ForgotPasswordView = ({ onNavigate }: any) => (
    <div className="min-h-screen flex items-center justify-center bg-white dark:bg-netflix-black">
        <div className="w-full max-w-md p-6">
            <Card className="dark:bg-black/80">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Reset Password</h3>
                <p className="text-gray-500 mb-6">We will send you an email to reset your password.</p>
                <form onSubmit={(e) => { e.preventDefault(); alert('Reset link sent!'); onNavigate('login'); }}>
                    <InputField label="Email Address" type="email" />
                    <Button type="submit" className="w-full py-3">Email Me</Button>
                </form>
                <button onClick={() => onNavigate('login')} className="w-full mt-4 text-sm text-gray-500 hover:text-brand-600">
                    Back
                </button>
            </Card>
        </div>
    </div>
);
