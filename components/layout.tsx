
import React from 'react';
import { 
    Activity, 
    LayoutDashboard, 
    FileText, 
    TrendingUp, 
    ShieldAlert, 
    Lightbulb, 
    UploadCloud, 
    User, 
    LogOut,
    Menu,
    Sun,
    Moon
} from 'lucide-react';
import { USER_PROFILE } from '../data';

export const Sidebar = ({ currentView, setCurrentView, isMobileMenuOpen, handleLogout }: any) => {
    const NavItem = ({ id, icon: Icon, label }: any) => (
        <button
            onClick={() => { setCurrentView(id); }}
            className={`w-full flex items-center px-6 py-4 text-sm font-bold transition-all duration-200 ${
                currentView === id 
                ? 'text-brand-600 border-r-4 border-brand-600 bg-gray-50 dark:bg-white/5' 
                : 'text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-white/5'
            }`}
        >
            <Icon className={`w-5 h-5 mr-4 ${currentView === id ? 'text-brand-600 scale-110' : ''} transition-transform`} />
            {label}
        </button>
    );

    return (
        <aside className={`fixed inset-y-0 left-0 z-50 w-72 bg-white dark:bg-netflix-black border-r border-gray-100 dark:border-gray-800 shadow-2xl transform ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 transition-transform duration-300`}>
            <div className="h-24 flex items-center px-8">
                <Activity className="w-8 h-8 text-brand-600 mr-3" />
                <div className="flex flex-col justify-center">
                    <span className="text-2xl font-extrabold text-gray-900 dark:text-white tracking-tighter leading-none">BFSI</span>
                    <span className="text-[0.65rem] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-[0.15em] leading-tight mt-0.5 whitespace-nowrap">In Your Hand</span>
                </div>
            </div>
            
            <nav className="space-y-1">
                <div className="px-8 mb-4 text-xs font-extrabold text-gray-400 uppercase tracking-widest">Menu</div>
                <NavItem id="dashboard" icon={LayoutDashboard} label="Dashboard" />
                <NavItem id="transactions" icon={FileText} label="Transactions" />
                
                <div className="px-8 mt-10 mb-4 text-xs font-extrabold text-gray-400 uppercase tracking-widest">AI Intelligence</div>
                <NavItem id="predictive" icon={TrendingUp} label="Predictive Analytics" />
                <NavItem id="fraud-alerts" icon={ShieldAlert} label="Fraud Detection" />
                <NavItem id="customer-insights" icon={Lightbulb} label="Insights" />
                
                <div className="px-8 mt-10 mb-4 text-xs font-extrabold text-gray-400 uppercase tracking-widest">Settings</div>
                <NavItem id="upload" icon={UploadCloud} label="Upload Data" />
                <NavItem id="user" icon={User} label="Profile" />
            </nav>

            <div className="absolute bottom-0 w-full p-6">
                    <button onClick={handleLogout} className="flex items-center w-full px-4 py-3 text-sm font-bold text-gray-500 hover:text-red-600 transition-colors group">
                    <LogOut className="w-4 h-4 mr-3 group-hover:-translate-x-1 transition-transform" /> Sign Out
                    </button>
            </div>
        </aside>
    );
};

export const Header = ({ currentView, isMobileMenuOpen, setIsMobileMenuOpen, isDarkMode, setIsDarkMode }: any) => {
    return (
        <header className="h-24 flex items-center justify-between px-8 sticky top-0 z-40 bg-white/80 dark:bg-netflix-black/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800">
            <div className="flex items-center">
                <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="md:hidden text-gray-500 mr-4">
                    <Menu />
                </button>
                <h2 className="text-lg font-bold text-gray-500 dark:text-gray-400 hidden sm:block uppercase tracking-widest">
                    {currentView.replace('-', ' ')}
                </h2>
            </div>
            
            <div className="flex items-center space-x-6">
                    <div className="hidden md:block bg-gray-100 dark:bg-netflix-card px-4 py-2 rounded-full border border-gray-200 dark:border-gray-700">
                    <span className="text-xs font-bold text-gray-500">Account Status: <span className="text-green-500">Active</span></span>
                </div>

                <button 
                    onClick={() => setIsDarkMode(!isDarkMode)} 
                    className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 transition-colors"
                >
                    {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
                </button>
                
                <div className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity">
                    <div className="w-10 h-10 rounded bg-brand-600 text-white flex items-center justify-center font-bold text-lg shadow-md">
                        {USER_PROFILE.name.charAt(0)}
                    </div>
                </div>
            </div>
        </header>
    );
};
