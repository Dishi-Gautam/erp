import { useParams, useNavigate } from 'react-router-dom';
import SupervisorsSidebar from './SupervisorsSidebar';
import { ArrowLeft, Calendar, User } from 'lucide-react';
import LogisticsLayout from './LogisticsLayout';

const LogisticsTasks = () => {
    const { regionId, optionId, zoneId } = useParams();
    const navigate = useNavigate();

    return (
        <LogisticsLayout activeTab="logistics">
            <div className="flex flex-col h-full gap-6">
                <div className="flex items-center gap-4">
                    <button 
                        onClick={() => navigate(`/logistics/${regionId}/${optionId}`)}
                        className="p-2 hover:bg-light-bg dark:hover:bg-dark-bg rounded-full text-light-secondary-text transition-colors"
                    >
                        <ArrowLeft size={24} />
                    </button>
                    <div className="flex flex-col">
                        <span className="text-xs font-bold text-light-primary uppercase tracking-widest">{optionId.replace('-', ' ')}</span>
                        <h1 className="text-2xl font-bold text-light-primary-text dark:text-dark-primary-text uppercase tracking-tight">
                            {zoneId.toUpperCase()}
                        </h1>
                    </div>
                </div>

                <div className="flex flex-col lg:flex-row gap-6 flex-1">
                    {/* Main Content Area */}
                    <div className="flex-1 bg-light-surface dark:bg-dark-surface border border-light-bg dark:border-dark-bg rounded-2xl p-6 lg:p-10 relative overflow-hidden shadow-sm">
                        <div className="max-w-4xl border-2 border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-8 bg-white/5">
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-light-bg dark:border-dark-bg pb-4">
                                <h2 className="text-2xl font-black text-light-primary-text dark:text-dark-primary-text uppercase tracking-widest">
                                    STOCK REPLENISHMENT
                                </h2>
                                <div className="flex items-center gap-6 text-sm font-bold text-light-secondary-text">
                                    <span className="flex items-center gap-2">
                                        <Calendar size={16} /> 14/04/2026
                                    </span>
                                    <span className="flex items-center gap-2">
                                        <User size={16} /> @Arindom Roy
                                    </span>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                <button className="py-3 px-4 border-2 border-slate-200 dark:border-slate-800 hover:border-light-primary hover:bg-light-primary/5 rounded-lg text-sm font-bold text-light-primary-text dark:text-dark-primary-text transition-all">
                                    Inventory List
                                </button>
                                <button className="py-3 px-4 border-2 border-slate-200 dark:border-slate-800 hover:border-light-primary hover:bg-light-primary/5 rounded-lg text-sm font-bold text-light-primary-text dark:text-dark-primary-text transition-all">
                                    Equipment Needed
                                </button>
                                <button className="py-3 px-4 border-2 border-slate-200 dark:border-slate-800 hover:border-light-primary hover:bg-light-primary/5 rounded-lg text-sm font-bold text-light-primary-text dark:text-dark-primary-text transition-all">
                                    Personnel Engaged
                                </button>
                            </div>
                        </div>

                        {/* Decorative Background Element */}
                        <div className="absolute right-0 bottom-0 p-8 opacity-5 select-none pointer-events-none">
                            <span className="text-[12rem] font-black leading-none">{zoneId.toUpperCase()}</span>
                        </div>
                    </div>

                    {/* Right Pane */}
                    <SupervisorsSidebar />
                </div>
            </div>
        </LogisticsLayout>
    );
};

export default LogisticsTasks;
