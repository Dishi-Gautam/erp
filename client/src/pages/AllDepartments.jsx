import {
    Users,
    Wallet,
    Laptop,
    TrendingUp,
    Megaphone,
    Cpu,
    Truck,
    Headset,
    Plus,
    Search,
    MoreHorizontal,
    ArrowUpRight
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const DEPARTMENTS = [
    {
        id: 'hr',
        name: 'Human Resources',
        icon: Users,
        description: 'Managing employee relations, recruitment, and payroll services.',
        head: 'Sarah Johnson',
        members: 24,
        color: 'text-blue-500',
        bg: 'bg-blue-500/10'
    },
    {
        id: 'finance',
        name: 'Finance & Accounting',
        icon: Wallet,
        description: 'Tracking company capital, processing payments, and financial auditing.',
        head: 'Robert Chen',
        members: 12,
        color: 'text-emerald-500',
        bg: 'bg-emerald-500/10'
    },
    {
        id: 'it',
        name: 'IT & Infrastructure',
        icon: Laptop,
        description: 'Maintaining network security, hardware, and internal software tools.',
        head: 'David Miller',
        members: 18,
        color: 'text-purple-500',
        bg: 'bg-purple-500/10'
    },
    {
        id: 'sales',
        name: 'Sales',
        icon: TrendingUp,
        description: 'Driving revenue growth and managing client acquisition pipelines.',
        head: 'Emma Wilson',
        members: 45,
        color: 'text-orange-500',
        bg: 'bg-orange-500/10'
    },
    {
        id: 'marketing',
        name: 'Marketing',
        icon: Megaphone,
        description: 'Developing brand strategy, digital campaigns, and market analysis.',
        head: 'James Taylor',
        members: 15,
        color: 'text-pink-500',
        bg: 'bg-pink-500/10'
    },
    {
        id: 'ops',
        name: 'Operations',
        icon: Cpu,
        description: 'Optimizing internal workflows and production efficiency.',
        head: 'Michael Brown',
        members: 32,
        color: 'text-cyan-500',
        bg: 'bg-cyan-500/10'
    },
    {
        id: 'logistics',
        name: 'Logistics',
        icon: Truck,
        description: 'Handling supply chain, distribution, and warehouse management.',
        head: 'Linda Garcia',
        members: 28,
        color: 'text-indigo-500',
        bg: 'bg-indigo-500/10'
    },
    {
        id: 'support',
        name: 'Customer Support',
        icon: Headset,
        description: 'Providing technical assistance and ensuring customer satisfaction.',
        head: 'Ashley Davis',
        members: 50,
        color: 'text-rose-500',
        bg: 'bg-rose-500/10'
    }
];

const AllDepartments = () => {
    const navigate = useNavigate();
    return (
        <div className="space-y-6 my-4">
            {/* Page Header */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div>
                    <h1 className="text-4xl font-bold text-light-primary-text dark:text-dark-primary-text">
                        Departments
                    </h1>
                    <p className="text-light-secondary-text dark:text-dark-secondary-text">
                        Manage your organization's specialized units and teams.
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    <div className="relative group">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-light-secondary-text group-focus-within:text-light-primary transition-colors" size={18} />
                        <input
                            type="text"
                            placeholder="Search departments..."
                            className="pl-10 pr-4 py-2 bg-light-surface dark:bg-dark-surface border border-light-bg dark:border-dark-bg rounded-xl outline-none focus:ring-2 focus:ring-light-primary/20 transition-all w-full lg:w-64 text-sm"
                        />
                    </div>
                    <button className="flex items-center gap-2 px-4 py-2 bg-light-primary text-white rounded-xl hover:bg-light-primary-hover shadow-lg shadow-light-primary/20 transition-all text-sm font-semibold whitespace-nowrap">
                        <Plus size={18} />
                        Add New
                    </button>
                </div>
            </div>

            {/* Departments Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4">
                {DEPARTMENTS.map((dept) => {
                    const Icon = dept.icon;
                    return (
                        <div
                            key={dept.id}
                            className="group bg-light-surface dark:bg-dark-surface border border-light-bg dark:border-dark-bg rounded-2xl p-5 hover:shadow-xl hover:shadow-light-primary/5 transition-all flex flex-col h-full"
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div className={`p-3 rounded-xl ${dept.bg} ${dept.color} transition-transform group-hover:scale-110 duration-300`}>
                                    <Icon size={24} />
                                </div>
                                <button className="text-light-secondary-text hover:text-light-primary p-1 rounded-lg hover:bg-light-bg dark:hover:bg-dark-bg transition-colors">
                                    <MoreHorizontal size={20} />
                                </button>
                            </div>

                            <div className="flex-1 space-y-2">
                                <h3 className="font-bold text-lg text-light-primary-text dark:text-dark-primary-text group-hover:text-light-primary transition-colors">
                                    {dept.name}
                                </h3>
                                <p className="text-sm text-light-secondary-text dark:text-dark-secondary-text line-clamp-2 leading-relaxed">
                                    {dept.description}
                                </p>
                            </div>

                            <div className="mt-6 pt-4 border-t border-light-bg dark:border-dark-bg flex items-center justify-between text-xs font-semibold">
                                <div className="flex flex-col">
                                    <span className="text-light-secondary-text dark:text-dark-secondary-text uppercase tracking-wider">Members</span>
                                    <span className="text-light-primary-text dark:text-dark-primary-text">{dept.members} Users</span>
                                </div>
                                <div className="flex flex-col text-right">
                                    <span className="text-light-secondary-text dark:text-dark-secondary-text uppercase tracking-wider">Head</span>
                                    <span className="text-light-primary-text dark:text-dark-primary-text">{dept.head}</span>
                                </div>
                            </div>

                            <button 
                                onClick={() => {
                                    if (dept.id === 'logistics') {
                                        navigate('/logistics');
                                    }
                                }}
                                className="mt-6 flex items-center justify-center gap-2 w-full py-2.5 bg-light-bg dark:bg-dark-bg text-light-primary-text dark:text-dark-primary-text hover:bg-light-primary hover:text-white rounded-xl transition-all font-bold text-sm"
                            >
                                View Details
                                <ArrowUpRight size={16} />
                            </button>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default AllDepartments;