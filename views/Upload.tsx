
import React from 'react';
import { UploadCloud } from 'lucide-react';
import { Card } from '../components/ui';

export const UploadView = () => (
    <div className="space-y-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Upload Data</h1>
        <Card className="border-2 border-dashed border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-black/40 min-h-[400px] flex flex-col items-center justify-center group">
            <div className="w-24 h-24 rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <UploadCloud className="w-12 h-12 text-brand-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Upload CSV</h3>
            <p className="text-gray-500 mt-2 mb-8">Drag and drop your bank statement here</p>
            
            <label className="cursor-pointer bg-brand-600 hover:bg-brand-700 text-white font-bold py-3 px-8 rounded shadow-lg hover:shadow-brand-600/50 transition-all">
                Browse Files
                <input type="file" className="hidden" />
            </label>
        </Card>
    </div>
);
