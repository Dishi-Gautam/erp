import { 
    LayoutDashboard, 
    Moon, 
    Sun, 
    PieChart, 
    Target, 
    Package, 
    ShoppingCart, 
    Users, 
    Settings,
    ChevronRight,
    ChevronLeft
} from "lucide-react";
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useTheme } from "../../context/ThemeProvider";

const NAV_ITEMS = [
    { label: "Dashboard", path: "/", icon: LayoutDashboard },
    { label: "All Departments", path: "/all-departments", icon: Package },
    { label: "Orders", path: "/orders", icon: ShoppingCart },
    { label: "Customers", path: "/customers", icon: Users },
    { label: "Insights", path: "/insights", icon: PieChart },
    { label: "Forecast", path: "/forecast", icon: Target },
    { label: "Settings", path: "/settings", icon: Settings },
];

const Sidebar = () => {
    const { theme, setTheme } = useTheme();
    const [isExpanded, setIsExpanded] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    return (
        <aside 
            className={`sidebar-nav h-16 m-2 rounded-xl flex flex-row z-50 transition-all duration-300 border border-light-bg dark:border-dark-bg shadow-sm sticky top-2 self-start
                lg:h-[calc(100vh-1rem)] lg:flex-col lg:rounded-2xl bg-light-surface/80 dark:bg-dark-surface/80 backdrop-blur-xl
                ${isExpanded ? 'lg:w-64 w-[calc(100%-1rem)]' : 'lg:w-20 w-[calc(100%-1rem)]'}
            `}
        >
            {/* Logo Section & Toggle */}
            <div className={`flex items-center px-4 lg:px-0 lg:h-20 ${isExpanded ? 'lg:px-6 justify-between' : 'justify-center'}`}>
                <div className="flex items-center gap-3 overflow-hidden cursor-pointer" onClick={() => navigate("/")}>
                    <img
                        src={!theme ? "/logo-dark-bnw.png" : "/logo-light-bnw.png"}
                        alt="Logo"
                        height={40}
                        width={40}
                    />
                </div>
                
                {/* Desktop Toggle Button */}
                <button 
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="hidden lg:flex absolute -right-3 top-18 w-6 h-6 bg-light-primary text-white rounded-full items-center justify-center shadow-md scale-100 hover:scale-110 transition-transform cursor-pointer"
                >
                    {isExpanded ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
                </button>
            </div>

            <hr className={`hidden lg:block mx-auto border-dark-bg/10 dark:border-light-bg/10 mb-4 transition-all duration-300 ${isExpanded ? 'w-52' : 'w-10'}`} />

            {/* Nav Icons */}
            <nav className="flex-1 flex flex-row lg:flex-col items-center justify-center lg:justify-start gap-3 lg:gap-2 px-3 overflow-hidden">
                {NAV_ITEMS.map((item) => {
                    const isActive = location.pathname === item.path;
                    const Icon = item.icon;

                    return (
                        <div
                            key={item.label}
                            title={!isExpanded ? item.label : ""}
                            onClick={() => navigate(item.path)}
                            className={`cursor-pointer h-10 lg:h-12 flex items-center rounded-xl transition-all duration-300 relative group overflow-hidden
                                ${isExpanded ? 'w-full px-4 gap-3' : 'w-10 lg:w-12 justify-center'}
                                ${isActive
                                    ? 'bg-light-primary/20 text-light-primary dark:text-dark-primary dark:bg-dark-primary/20'
                                    : 'text-light-secondary-text hover:bg-light-bg dark:text-dark-secondary-text dark:hover:bg-dark-bg shadow-none'
                                }`}
                        >
                            <div className="flex-shrink-0">
                                <Icon size={24} className="transition-colors duration-300" />
                            </div>
                            <span className={`text-sm font-medium transition-all duration-300 whitespace-nowrap ${isExpanded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4 w-0'}`}>
                                {item.label}
                            </span>
                        </div>
                    );
                })}

                {/* Bottom icons (Push to bottom on desktop) */}
                <div className="lg:mt-auto flex flex-row lg:flex-col items-center gap-4 w-full px-0 lg:px-0">
                    {/* Theme Toggle Button */}
                    <div
                        title={`Switch to ${theme ? 'Light' : 'Dark'} Mode`}
                        onClick={() => setTheme(!theme)}
                        className={`cursor-pointer h-10 lg:h-12 flex items-center rounded-xl text-light-secondary-text hover:bg-light-bg dark:text-dark-secondary-text dark:hover:bg-dark-bg transition-all duration-300 group overflow-hidden
                            ${isExpanded ? 'w-full px-4 gap-3' : 'w-10 lg:w-12 justify-center'}
                        `}
                    >
                        {theme ? (
                            <Sun className="group-hover:text-orange-400 transition-colors flex-shrink-0" size={24} />
                        ) : (
                            <Moon className="group-hover:text-light-primary transition-colors flex-shrink-0" size={24} />
                        )}
                        <span className={`text-sm font-medium transition-all duration-300 whitespace-nowrap ${isExpanded ? 'opacity-100' : 'opacity-0 w-0'}`}>
                            {theme ? 'Light Mode' : 'Dark Mode'}
                        </span>
                    </div>
                </div>
            </nav>

            <hr className={`hidden lg:block mx-auto border-dark-bg/10 dark:border-light-bg/10 mt-4 mb-4 transition-all duration-300 ${isExpanded ? 'w-52' : 'w-10'}`} />

            {/* Profile Section */}
            <div className={`flex items-center px-4 lg:pb-6 transition-all duration-300 ${isExpanded ? 'lg:px-6 gap-3' : 'lg:px-0 justify-center'}`}>
                <div className="w-10 h-10 flex-shrink-0 rounded-full bg-light-primary/10 dark:bg-dark-primary/10 border-2 border-white dark:border-zinc-800 flex items-center justify-center font-bold text-light-primary dark:text-dark-primary shadow-sm cursor-pointer hover:scale-105 transition-all">
                    K
                </div>
                <div className={`flex flex-col overflow-hidden transition-all duration-300 ${isExpanded ? 'opacity-100' : 'opacity-0 w-0'}`}>
                    <span className="text-sm font-bold text-light-primary-text dark:text-dark-primary-text whitespace-nowrap">Kiran Kumar</span>
                    <span className="text-xs text-light-secondary-text dark:text-dark-secondary-text whitespace-nowrap">Administrator</span>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
