import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight, Search, Plus, MapPin } from 'lucide-react';
import LogisticsLayout from './LogisticsLayout';

const REGIONS = [
    {
        id: 'bolpur',
        name: 'Bolpur',
        description: 'Primary logistics hub for the eastern region with automated sorting.',
        head: 'Arindom Roy',
        capacity: '85%',
        color: 'text-lime-500',
        bg: 'bg-lime-500/10'
    },
    {
        id: 'jhargram',
        name: 'Jhargram',
        description: 'Secondary distribution center focused on last-mile delivery.',
        head: 'Subhas Pal',
        capacity: '62%',
        color: 'text-orange-500',
        bg: 'bg-orange-500/10'
    },
    {
        id: 'gorpanchakot',
        name: 'Gorpanchakot',
        description: 'Newest regional facility with advanced cold storage capabilities.',
        head: 'Pritam Ghosh',
        capacity: '40%',
        color: 'text-blue-500',
        bg: 'bg-blue-500/10'
    }
];

const LogisticsRegions = () => {
    const navigate = useNavigate();

    return (
        <LogisticsLayout activeTab="logistics">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6 py-4">
                {REGIONS.map((region) => (
                    <div
                        key={region.id}
                        className={`group border-2 rounded-xl p-8 hover:shadow-lg transition-all cursor-pointer flex flex-col h-full
                            ${region.id === 'bolpur' ? 'border-orange-400 bg-orange-50/5' : 'border-slate-200 dark:border-slate-800'}
                        `}
                        onClick={() => navigate(`/logistics/${region.id}`)}
                    >
                        <div className="flex-1 space-y-4">
                            <h3 className="font-black text-2xl text-light-primary-text dark:text-dark-primary-text uppercase tracking-tight">
                                {region.name}
                            </h3>
                            
                            <ul className="space-y-4">
                                {[1, 2, 3, 4].map((i) => (
                                    <li key={i} className="flex items-center gap-3 text-sm font-bold text-slate-400 group-hover:text-slate-500 transition-colors">
                                        <div className="w-2.5 h-2.5 rounded-full border-2 border-slate-300"></div>
                                        <span>OPERATION STATUS {i}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                ))}
            </div>
        </LogisticsLayout>
    );
};

export default LogisticsRegions;
