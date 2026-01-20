
import React from 'react';
import { Activity, ArrowUpRight, Plus, FileText, TrendingUp, ShieldAlert, Lock } from 'lucide-react';
import { Button, Card, StatusBadge } from '../components/ui';
import { USER_PROFILE, ALERTS_JSON, TRANSACTIONS_JSON } from '../data';

export const DashboardView = () => (
    <div className="space-y-8 pb-10">
        {/* Hero Section */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-brand-900 to-brand-600 text-white shadow-2xl dark:shadow-[0_0_50px_rgba(220,38,38,0.4)]">
            <div className="absolute top-0 right-0 p-8 opacity-20">
                <Activity size={200} />
            </div>
            <div className="p-8 md:p-12 relative z-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div>
                        <h2 className="text-lg font-medium text-brand-100 uppercase tracking-widest mb-2">Total Balance</h2>
                        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight drop-shadow-lg">
                            ${USER_PROFILE.balance.toLocaleString()}
                        </h1>
                        <div className="flex items-center mt-4 space-x-4">
                            <span className="flex items-center text-green-300 font-bold bg-green-900/30 px-3 py-1 rounded-full">
                                <ArrowUpRight className="w-4 h-4 mr-1" /> +2.5%
                            </span>
                            <span className="text-brand-100 text-sm">Last 30 days</span>
                        </div>
                    </div>
                    <div className="flex gap-3">
                         <Button className="bg-white text-brand-600 hover:bg-gray-100 hover:text-brand-700" icon={Plus}>Add Funds</Button>
                         <Button variant="secondary" className="bg-brand-700/50 text-white border border-brand-500 hover:bg-brand-700" icon={FileText}>Report</Button>
                    </div>
                </div>
            </div>
        </div>

        <h3 className="text-xl font-bold text-gray-900 dark:text-white uppercase tracking-widest pl-1 border-l-4 border-brand-600">Overview</h3>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
                <div className="flex items-start justify-between">
                    <div>
                        <p className="text-xs text-gray-500 dark:text-gray-400 font-bold uppercase tracking-wider">Monthly Spending</p>
                        <h3 className="text-3xl font-bold text-gray-900 dark:text-white mt-2">$2,450.00</h3>
                    </div>
                    <TrendingUp className="text-brand-600 w-8 h-8" />
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 h-1 mt-4 rounded-full overflow-hidden">
                    <div className="bg-brand-600 h-full w-[65%]"></div>
                </div>
                <p className="text-xs text-gray-400 mt-2">65% of budget used</p>
            </Card>
            
            <Card className="dark:border-brand-600/20">
                <div className="flex items-start justify-between">
                    <div>
                        <p className="text-xs text-gray-500 dark:text-gray-400 font-bold uppercase tracking-wider">Fraud Alerts</p>
                        <h3 className="text-3xl font-bold text-brand-600 mt-2">{ALERTS_JSON.length}</h3>
                    </div>
                    <ShieldAlert className="text-red-500 w-8 h-8 animate-pulse" />
                </div>
                <p className="text-xs text-red-500 mt-4 font-bold uppercase">Action Required</p>
            </Card>

            <Card>
                 <div className="flex items-start justify-between">
                    <div>
                        <p className="text-xs text-gray-500 dark:text-gray-400 font-bold uppercase tracking-wider">Credit Score</p>
                        <h3 className="text-3xl font-bold text-green-500 mt-2">785</h3>
                    </div>
                    <Lock className="text-gray-400 w-8 h-8" />
                </div>
                <p className="text-xs text-green-500 mt-4 font-bold">Excellent</p>
            </Card>
        </div>

        <h3 className="text-xl font-bold text-gray-900 dark:text-white uppercase tracking-widest pl-1 border-l-4 border-brand-600">Recent Activity</h3>

        {/* Recent Transactions - Styled as Cards for impact */}
        <div className="grid grid-cols-1 gap-4">
            {TRANSACTIONS_JSON.slice(0, 4).map((tx) => (
                <Card key={tx.id} className="flex items-center justify-between py-4 px-6 hover:scale-[1.01]">
                    <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold ${
                            tx.type === 'credit' ? 'bg-green-100 text-green-700' : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
                        }`}>
                            {tx.merchant.charAt(0)}
                        </div>
                        <div>
                            <h4 className="font-bold text-gray-900 dark:text-white text-lg">{tx.merchant}</h4>
                            <p className="text-sm text-gray-500">{tx.date} • {tx.category}</p>
                        </div>
                    </div>
                    <div className="text-right">
                        <div className={`text-lg font-bold ${tx.type === 'credit' ? 'text-green-500' : 'text-gray-900 dark:text-white'}`}>
                            {tx.type === 'credit' ? '+' : '-'}${tx.amount.toFixed(2)}
                        </div>
                        <StatusBadge status={tx.status} />
                    </div>
                </Card>
            ))}
        </div>
    </div>
);
