
import React, { useState, useMemo } from 'react';
import { Search, Calendar, X, Filter } from 'lucide-react';
import { StatusBadge, Button } from '../components/ui';
import { TRANSACTIONS_JSON } from '../data';

export const TransactionsView = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [dateRange, setDateRange] = useState('all'); // 'all', '7d', '14d', '30d'

    // Use a fixed date for demo purposes to match the dummy data (Jan 2025)
    // In a real app, this would be new Date()
    const CURRENT_DATE = new Date("2025-01-15");

    const filteredTransactions = useMemo(() => {
        return TRANSACTIONS_JSON.filter(tx => {
            // 1. Search Filter
            const matchesSearch = 
                tx.merchant.toLowerCase().includes(searchTerm.toLowerCase()) ||
                tx.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
                tx.amount.toString().includes(searchTerm);
            
            // 2. Date Filter
            let matchesDate = true;
            if (dateRange !== 'all') {
                const txDate = new Date(tx.date);
                // Reset time to ensure strictly date based comparison
                txDate.setHours(0,0,0,0);
                const compareDate = new Date(CURRENT_DATE);
                compareDate.setHours(0,0,0,0);
                
                const diffTime = compareDate.getTime() - txDate.getTime();
                const diffDays = diffTime / (1000 * 3600 * 24); 
                
                // Ensure we only show past transactions within range, or future ones if logic demands (here assuming past history)
                if (dateRange === '7d') matchesDate = diffDays >= 0 && diffDays <= 7;
                else if (dateRange === '14d') matchesDate = diffDays >= 0 && diffDays <= 14;
                else if (dateRange === '30d') matchesDate = diffDays >= 0 && diffDays <= 30;
            }
    
            return matchesSearch && matchesDate;
        });
    }, [searchTerm, dateRange]);

    const clearFilters = () => {
        setSearchTerm('');
        setDateRange('all');
    };

    const hasActiveFilters = searchTerm !== '' || dateRange !== 'all';

    return (
        <div className="space-y-6">
            {/* Header & Filters */}
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Transaction History</h1>
                    <p className="text-gray-500 dark:text-gray-400 mt-2 text-sm font-medium">
                        Showing <span className="text-brand-600 font-bold">{filteredTransactions.length}</span> transaction{filteredTransactions.length !== 1 ? 's' : ''}
                    </p>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto bg-white dark:bg-netflix-card p-1.5 rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm">
                    {/* Date Range Filter */}
                    <div className="relative w-full sm:w-48 group">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Calendar className="h-4 w-4 text-gray-400 group-focus-within:text-brand-600 transition-colors" />
                        </div>
                        <select
                            value={dateRange}
                            onChange={(e) => setDateRange(e.target.value)}
                            className="pl-9 pr-8 py-2 w-full bg-transparent hover:bg-gray-50 dark:hover:bg-white/5 border-none rounded-lg text-sm text-gray-700 dark:text-gray-200 focus:ring-0 cursor-pointer font-medium transition-colors appearance-none"
                        >
                            <option value="all">All Time</option>
                            <option value="7d">Last 7 Days</option>
                            <option value="14d">Last 2 Weeks</option>
                            <option value="30d">Last 1 Month</option>
                        </select>
                        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                            <Filter className="h-3 w-3 text-gray-400" />
                        </div>
                    </div>

                    {/* Divider (Desktop) */}
                    <div className="hidden sm:block w-px bg-gray-200 dark:bg-gray-700 my-1"></div>

                    {/* Search Bar */}
                    <div className="relative w-full sm:w-64 group">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Search className="h-4 w-4 text-gray-400 group-focus-within:text-brand-600 transition-colors" />
                        </div>
                        <input
                            type="text"
                            placeholder="Search by merchant, category..."
                            className="pl-9 pr-4 py-2 w-full bg-transparent hover:bg-gray-50 dark:hover:bg-white/5 border-none rounded-lg text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:ring-0 transition-colors"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    {/* Clear Filters Button */}
                    {hasActiveFilters && (
                        <button 
                            onClick={clearFilters}
                            className="px-3 py-2 flex items-center justify-center text-xs font-bold text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all animate-in fade-in zoom-in duration-200 shrink-0"
                            title="Reset all filters"
                        >
                            <X className="w-3.5 h-3.5 mr-1" />
                            Reset
                        </button>
                    )}
                </div>
            </div>

            {/* Transactions Table */}
            <div className="bg-white dark:bg-netflix-card rounded-xl overflow-hidden shadow-lg border border-gray-100 dark:border-transparent dark:shadow-[0_0_30px_rgba(0,0,0,0.5)] transition-all duration-300">
                <div className="overflow-x-auto">
                    <table className="min-w-full">
                        <thead className="bg-gray-50 dark:bg-black/40 border-b border-gray-100 dark:border-gray-800">
                            <tr>
                                <th className="text-left py-5 px-6 text-xs font-extrabold text-gray-400 uppercase tracking-widest">Date</th>
                                <th className="text-left py-5 px-6 text-xs font-extrabold text-gray-400 uppercase tracking-widest">Merchant</th>
                                <th className="text-left py-5 px-6 text-xs font-extrabold text-gray-400 uppercase tracking-widest">Category</th>
                                <th className="text-right py-5 px-6 text-xs font-extrabold text-gray-400 uppercase tracking-widest">Amount</th>
                                <th className="text-center py-5 px-6 text-xs font-extrabold text-gray-400 uppercase tracking-widest">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 dark:divide-gray-800/50">
                            {filteredTransactions.length > 0 ? (
                                filteredTransactions.map((tx) => (
                                    <tr key={tx.id} className="hover:bg-gray-50 dark:hover:bg-white/5 transition-colors cursor-pointer group">
                                        <td className="py-4 px-6 text-sm text-gray-500 font-medium whitespace-nowrap">{tx.date}</td>
                                        <td className="py-4 px-6 text-sm font-bold text-gray-900 dark:text-white group-hover:text-brand-600 transition-colors">
                                            {tx.merchant}
                                        </td>
                                        <td className="py-4 px-6 text-sm text-gray-500">
                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300">
                                                {tx.category}
                                            </span>
                                        </td>
                                        <td className={`py-4 px-6 text-sm font-bold text-right font-mono tracking-tight ${
                                            tx.type === 'credit' ? 'text-green-600 dark:text-green-500' : 'text-gray-900 dark:text-white'
                                        }`}>
                                            {tx.type === 'credit' ? '+' : '-'}${tx.amount.toFixed(2)}
                                        </td>
                                        <td className="py-4 px-6 text-center">
                                            <StatusBadge status={tx.status} />
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={5} className="py-16 text-center">
                                        <div className="flex flex-col items-center justify-center text-gray-400">
                                            <Search className="w-12 h-12 mb-4 opacity-20" />
                                            <p className="text-lg font-medium text-gray-500 dark:text-gray-400">No transactions found</p>
                                            <p className="text-sm mt-1 opacity-60">Try adjusting your filters to see more results.</p>
                                            <button 
                                                onClick={clearFilters}
                                                className="mt-6 text-brand-600 hover:text-brand-700 font-bold text-sm flex items-center"
                                            >
                                                <X className="w-4 h-4 mr-1" /> Clear all filters
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};
