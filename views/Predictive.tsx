
import React, { useState } from 'react';
import { TrendingUp } from 'lucide-react';
import { Button, Card } from '../components/ui';
import { PREDICTIONS_JSON, TRANSACTIONS_JSON } from '../data';
import { getAIClient } from '../utils';

export const PredictiveView = () => {
    const [data, setData] = useState<any>(PREDICTIONS_JSON);
    const [loading, setLoading] = useState(false);

    const runAIPrediction = async () => {
        setLoading(true);
        try {
            const ai = getAIClient();
            if (!ai) {
                alert("API Key not configured. Using dummy data.");
                setLoading(false);
                return;
            }
            const prompt = `Analyze these transactions: ${JSON.stringify(TRANSACTIONS_JSON)}. Predict next month spending and list 3 rising categories. Return JSON.`;
            const result = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: prompt,
                config: { responseMimeType: 'application/json' }
            });
            const parsed = JSON.parse(result.text);
            setData({
                ...data,
                next_month_forecast: parsed.predictedTotal || parsed.forecast || 4500,
                rising_categories: parsed.categories || ["Utilities", "Dining"]
            });
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center border-b border-gray-200 dark:border-gray-800 pb-6">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">AI Predictive Analytics</h1>
                    <p className="text-gray-500 mt-1">Powered by Gemini 2.5</p>
                </div>
                <Button onClick={runAIPrediction} icon={TrendingUp} disabled={loading} className="animate-pulse">
                    {loading ? 'Thinking...' : 'Run Prediction'}
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Card className="bg-brand-600 border-none text-white overflow-hidden group">
                    <div className="absolute -right-10 -top-10 w-40 h-40 bg-white opacity-10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
                    <h3 className="text-lg font-medium opacity-90 uppercase tracking-widest">Forecasted Spending</h3>
                    <div className="mt-6 flex items-baseline">
                        <span className="text-6xl font-extrabold tracking-tighter">${data.next_month_forecast}</span>
                    </div>
                    <p className="mt-2 text-brand-200">Next Month Projection</p>
                    <div className="mt-8 flex items-center gap-2">
                        <span className="bg-black/20 px-3 py-1 rounded text-sm font-bold">92% Confidence</span>
                    </div>
                </Card>

                <div className="space-y-6">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">Rising Trends</h3>
                    {data.rising_categories?.map((cat: string, idx: number) => (
                        <Card key={idx} className="flex items-center justify-between !p-4 border-l-4 border-brand-600">
                            <span className="font-bold text-lg text-gray-800 dark:text-gray-200">{cat}</span>
                            <TrendingUp className="w-5 h-5 text-brand-600" />
                        </Card>
                    ))}
                     <Card>
                        <h3 className="font-bold text-gray-900 dark:text-white mb-2 uppercase text-xs tracking-wider">Risk Assessment</h3>
                        <div className="flex items-center gap-4">
                            <div className="h-3 flex-1 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                                <div className="h-full bg-brand-500 shadow-[0_0_10px_red]" style={{ width: data.fraud_risk }}></div>
                            </div>
                            <span className="font-bold text-brand-500">{data.fraud_risk}</span>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};
