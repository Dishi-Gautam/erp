import { useParams, useNavigate } from 'react-router-dom';
import SupervisorsSidebar from './SupervisorsSidebar';
import { ArrowLeft } from 'lucide-react';
import LogisticsLayout from './LogisticsLayout';

const LOGISTICS_ZONES = [
    { id: 'lz-1', name: 'LZ-1', description: 'Central Warehouse Main-1' },
    { id: 'lz-2', name: 'LZ-2', description: 'Cold Storage Wing-A' },
    { id: 'lz-3', name: 'LZ-3', description: 'Hazardous Materials Area' },
    { id: 'lz-4', name: 'LZ-4', description: 'Dispatch Loading Dock' },
    { id: 'lz-5', name: 'LZ-5', description: 'Quality Inspection Zone' },
    { id: 'lz-6', name: 'LZ-6', description: 'Bulk Storage Bay-2' },
];

const LogisticsBlocks = () => {
    const { regionId, optionId } = useParams();
    const navigate = useNavigate();

    return (
        <LogisticsLayout activeTab="logistics">
            <div className="flex flex-col h-full gap-6">
                <div className="flex items-center gap-4">
                    <button 
                        onClick={() => navigate(`/logistics/${regionId}`)}
                        className="p-2 hover:bg-light-bg dark:hover:bg-dark-bg rounded-full text-light-secondary-text transition-colors"
                    >
                        <ArrowLeft size={24} />
                    </button>
                    <div className="flex flex-col">
                        <span className="text-xs font-bold text-light-primary uppercase tracking-widest">{optionId.replace('-', ' ')}</span>
                        <h1 className="text-2xl font-bold text-light-primary-text dark:text-dark-primary-text uppercase tracking-tight">
                            ALL LOGISTICS ZONES
                        </h1>
                    </div>
                </div>

                <div className="flex flex-col lg:flex-row gap-6 flex-1">
                    {/* Main Content Area */}
                    <div className="flex-1 bg-light-surface dark:bg-dark-surface border border-light-bg dark:border-dark-bg rounded-2xl p-8 overflow-y-auto">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6 max-w-2xl mx-auto">
                            {LOGISTICS_ZONES.map((zone) => (
                                <div 
                                    key={zone.id}
                                    onClick={() => navigate(`/logistics/${regionId}/${optionId}/${zone.id}`)}
                                    className="flex items-baseline justify-between group cursor-pointer border-b border-light-bg dark:border-dark-bg pb-4 hover:border-light-primary transition-colors"
                                >
                                    <span className="text-2xl font-bold text-light-primary-text dark:text-dark-primary-text group-hover:text-light-primary transition-colors">
                                        {zone.name}
                                    </span>
                                    <span className="text-sm font-medium text-light-secondary-text dark:text-dark-secondary-text group-hover:text-light-primary-text transition-colors text-right">
                                        {zone.description}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Pane */}
                    <SupervisorsSidebar />
                </div>
            </div>
        </LogisticsLayout>
    );
};

export default LogisticsBlocks;
