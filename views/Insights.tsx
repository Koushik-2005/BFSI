
import React from 'react';
import { User, Lightbulb } from 'lucide-react';
import { Card } from '../components/ui';
import { INSIGHTS_JSON } from '../data';

export const InsightsView = () => (
    <div className="space-y-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Financial Insights</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Persona Card */}
            <div className="lg:col-span-1 relative bg-gradient-to-b from-gray-900 to-black rounded-2xl p-8 text-white overflow-hidden shadow-2xl dark:shadow-[0_0_40px_rgba(255,255,255,0.1)]">
                <div className="absolute top-0 right-0 w-64 h-64 bg-brand-600 rounded-full blur-[100px] opacity-30 -mr-20 -mt-20"></div>
                <div className="relative z-10">
                    <div className="w-20 h-20 bg-gray-800 rounded-full flex items-center justify-center mb-6 border-2 border-brand-600 shadow-lg">
                        <User className="w-10 h-10 text-white" />
                    </div>
                    <h2 className="text-2xl font-bold mb-2">{INSIGHTS_JSON.persona}</h2>
                    <p className="text-gray-400 text-sm mb-8">Analysis based on your spending habits.</p>
                    
                    <div className="space-y-4">
                        <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">Top Categories</p>
                        <div className="flex flex-wrap gap-2">
                            {INSIGHTS_JSON.top_categories.map(cat => (
                                <span key={cat} className="bg-white/10 backdrop-blur px-3 py-1.5 rounded-md text-sm text-white border border-white/20 hover:bg-brand-600 hover:border-brand-600 transition-colors cursor-default">{cat}</span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            
            {/* Tips Section */}
            <div className="lg:col-span-2 space-y-6">
                <h3 className="font-bold text-gray-900 dark:text-white flex items-center gap-2 uppercase tracking-widest text-sm">
                    <Lightbulb className="w-5 h-5 text-brand-600" /> Recommended Actions
                </h3>
                <div className="grid gap-4">
                    {INSIGHTS_JSON.tips.map((tip, i) => (
                        <Card key={i} className="border-l-4 border-brand-500 hover:translate-x-2">
                            <p className="text-lg text-gray-800 dark:text-gray-200 font-medium">{tip}</p>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    </div>
);
