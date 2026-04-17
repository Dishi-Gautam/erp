import React from 'react';

const SupervisorsSidebar = () => {
    return (
        <div className="w-full lg:w-80 bg-light-surface dark:bg-dark-surface border border-light-bg dark:border-dark-bg rounded-2xl p-6 space-y-8">
            <section className="space-y-4">
                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-red-500">
                    Site Incharge-1
                </h4>
                <div className="group cursor-pointer">
                    <span className="font-bold text-light-primary-text dark:text-dark-primary-text group-hover:text-light-primary transition-colors uppercase tracking-tight">
                        Arindom Roy
                    </span>
                </div>
            </section>

            <section className="space-y-4">
                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-red-500">
                    Site Engineer-3
                </h4>
                <div className="space-y-3">
                    {['Pritam', 'Amit', 'Sudip'].map((name) => (
                        <div key={name} className="group cursor-pointer">
                            <span className="font-bold text-light-primary-text dark:text-dark-secondary-text group-hover:text-light-secondary transition-colors uppercase tracking-tight">
                                {name}
                            </span>
                        </div>
                    ))}
                </div>
            </section>

            <section className="space-y-4">
                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-red-500">
                    Site Supervisor-1
                </h4>
                <div className="group cursor-pointer">
                    <span className="font-bold text-light-primary-text dark:text-dark-secondary-text group-hover:text-orange-500 transition-colors uppercase tracking-tight">
                        Subhas Pal
                    </span>
                </div>
            </section>

            <section className="space-y-4">
                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-red-500">
                    Site Electrician-3
                </h4>
                <div className="space-y-3">
                    {['Pathik', 'Akhsay', 'Toton'].map((name) => (
                        <div key={name} className="group cursor-pointer">
                            <span className="font-bold text-light-primary-text dark:text-dark-secondary-text group-hover:text-cyan-500 transition-colors uppercase tracking-tight">
                                {name}
                            </span>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default SupervisorsSidebar;
