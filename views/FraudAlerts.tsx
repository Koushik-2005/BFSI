
import React from 'react';
import { ShieldAlert } from 'lucide-react';
import { Button } from '../components/ui';
import { ALERTS_JSON } from '../data';

export const FraudAlertsView = () => (
    <div className="space-y-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Security Alerts</h1>
        
        <div className="grid gap-6">
            {ALERTS_JSON.map((alert) => (
                <div key={alert.id} className="group relative bg-white dark:bg-netflix-card rounded-xl overflow-hidden shadow-lg hover:scale-[1.01] transition-all duration-300 border-l-8 border-brand-600 dark:hover:shadow-[0_0_30px_rgba(220,38,38,0.4)]">
                    <div className="p-6 flex flex-col md:flex-row justify-between items-center gap-6">
                        <div className="flex items-center gap-6">
                            <div className="bg-red-100 dark:bg-red-900/30 p-4 rounded-full text-brand-600 shrink-0 shadow-[0_0_15px_rgba(220,38,38,0.3)]">
                                <ShieldAlert className="w-8 h-8" />
                            </div>
                            <div>
                                <div className="flex items-center gap-3 mb-2">
                                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">Security Warning</h3>
                                    <span className="text-xs font-bold uppercase bg-brand-600 text-white px-2 py-1 rounded shadow-sm">{alert.risk} Risk</span>
                                </div>
                                <p className="text-gray-600 dark:text-gray-300 font-medium">{alert.message}</p>
                                <p className="text-sm text-gray-400 mt-1">{alert.date}</p>
                            </div>
                        </div>
                        <div className="flex gap-4 w-full md:w-auto">
                            <Button variant="secondary" className="flex-1 md:flex-none">Ignore</Button>
                            <Button variant="primary" className="flex-1 md:flex-none">Block</Button>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    </div>
);
