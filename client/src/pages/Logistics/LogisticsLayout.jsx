import { useNavigate, useLocation } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';


const LogisticsLayout = ({ children }) => {
    const navigate = useNavigate();
    const location = useLocation();

    return (
        <div className="flex flex-col h-full space-y-6">
            <div className="space-y-4">
                <div className="flex items-center gap-4 border-b-2 border-slate-200 dark:border-slate-800 pb-2">
                    <button 
                        onClick={() => navigate('/all-departments')}
                        className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md text-slate-500 transition-colors"
                    >
                        <ChevronLeft size={20} />
                    </button>
                    <h2 className="text-xl font-black text-light-primary-text dark:text-dark-primary-text uppercase tracking-tight">
                        LOGISTICS
                    </h2>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-1">
                {children}
            </div>
        </div>
    );
};

export default LogisticsLayout;
