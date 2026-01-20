
import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';

import { LoginView, RegisterView, ForgotPasswordView } from './views/Auth';
import { DashboardView } from './views/Dashboard';
import { TransactionsView } from './views/Transactions';
import { PredictiveView } from './views/Predictive';
import { FraudAlertsView } from './views/FraudAlerts';
import { InsightsView } from './views/Insights';
import { UploadView } from './views/Upload';
import { UserProfileView } from './views/Profile';
import { Sidebar, Header } from './components/layout';

const App = () => {
    const [currentView, setCurrentView] = useState('login');
    const [isDarkMode, setIsDarkMode] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const token = localStorage.getItem('authToken');
        if (token && ['login', 'register', 'forgot-password'].includes(currentView)) {
            setCurrentView('dashboard');
        }
        if (isDarkMode) document.documentElement.classList.add('dark');
        else document.documentElement.classList.remove('dark');
    }, [currentView, isDarkMode]);

    const handleLogout = () => {
        localStorage.removeItem('authToken');
        setCurrentView('login');
    };

    // Auth Layout
    if (['login', 'register', 'forgot-password'].includes(currentView)) {
        if (currentView === 'login') return <LoginView onNavigate={setCurrentView} onLogin={() => setCurrentView('dashboard')} />;
        if (currentView === 'register') return <RegisterView onNavigate={setCurrentView} />;
        if (currentView === 'forgot-password') return <ForgotPasswordView onNavigate={setCurrentView} />;
    }

    const renderContent = () => {
        switch(currentView) {
            case 'dashboard': return <DashboardView />;
            case 'transactions': return <TransactionsView />;
            case 'predictive': return <PredictiveView />;
            case 'fraud-alerts': return <FraudAlertsView />;
            case 'customer-insights': return <InsightsView />;
            case 'upload': return <UploadView />;
            case 'user': return <UserProfileView />;
            default: return <DashboardView />;
        }
    };

    return (
        <div className="min-h-screen flex bg-white dark:bg-netflix-black transition-colors duration-300">
            <Sidebar 
                currentView={currentView} 
                setCurrentView={setCurrentView} 
                isMobileMenuOpen={isMobileMenuOpen}
                handleLogout={handleLogout} 
            />

            <div className="flex-1 md:ml-72 flex flex-col min-w-0">
                <Header 
                    currentView={currentView}
                    isMobileMenuOpen={isMobileMenuOpen}
                    setIsMobileMenuOpen={setIsMobileMenuOpen}
                    isDarkMode={isDarkMode}
                    setIsDarkMode={setIsDarkMode}
                />

                <main className="flex-1 p-4 md:p-10 overflow-y-auto scroll-smooth">
                    <div className="max-w-7xl mx-auto animate-in fade-in duration-500">
                        {renderContent()}
                    </div>
                </main>
            </div>
        </div>
    );
};

const root = createRoot(document.getElementById('root')!);
root.render(<App />);
