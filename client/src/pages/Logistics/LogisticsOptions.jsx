import { useParams, useNavigate } from 'react-router-dom';
import SupervisorsSidebar from './SupervisorsSidebar';
import { ArrowLeft } from 'lucide-react';
import LogisticsLayout from './LogisticsLayout';

const LOGISTICS_OPTIONS = [
    { id: 'planning', name: 'LOGISTICS PLANNING' },
    { id: 'inventory', name: 'INVENTORY TRACKING' },
    { id: 'fleet', name: 'FLEET MONITORING' },
    { id: 'warehouse', name: 'WAREHOUSE LOGS' }
];

const LogisticsOptions = () => {
    const { regionId } = useParams();
    const navigate = useNavigate();

    return (
        <LogisticsLayout activeTab="logistics">
            <div className="flex flex-col h-full gap-6">
                <div className="flex items-center gap-4">
                    <button 
                        onClick={() => navigate('/logistics')}
                        className="p-2 hover:bg-light-bg dark:hover:bg-dark-bg rounded-full text-light-secondary-text transition-colors"
                    >
                        <ArrowLeft size={24} />
                    </button>
                    <h1 className="text-3xl font-bold text-light-primary-text dark:text-dark-primary-text uppercase tracking-tight">
                        {regionId.replace('-', ' ')} Operations
                    </h1>
                </div>

                <div className="flex flex-col lg:flex-row gap-6 flex-1">
                    {/* Main Content Area */}
                    <div className="flex-1 bg-light-surface dark:bg-dark-surface border border-light-bg dark:border-dark-bg rounded-2xl p-8 flex flex-col items-center justify-center space-y-4">
                        {LOGISTICS_OPTIONS.map((option) => (
                            <button
                                key={option.id}
                                onClick={() => navigate(`/logistics/${regionId}/${option.id}`)}
                                className="group flex items-center justify-between w-full max-w-md p-6 border-2 border-slate-200 dark:border-slate-800 hover:border-light-primary rounded-xl transition-all hover:bg-light-primary/5 shadow-sm"
                            >
                                <span className="text-xl font-bold text-light-primary-text dark:text-dark-primary-text group-hover:text-light-primary transition-colors tracking-widest uppercase">
                                    {option.name}
                                </span>
                            </button>
                        ))}
                    </div>

                    {/* Right Pane */}
                    <SupervisorsSidebar />
                </div>
            </div>
        </LogisticsLayout>
    );
};

export default LogisticsOptions;
